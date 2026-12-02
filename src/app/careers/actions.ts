"use server";

import { positionOptions } from "@/config/careers";
import { siteConfig } from "@/config/site";

export type ApplicationState = {
  status: "idle" | "sent" | "error";
  message?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** CV limits: PDF or Word, 3 MB. Vercel's request body limit is 4.5 MB and
 *  next.config.ts allows 4 MB for server actions. */
const CV_MAX_BYTES = 3 * 1024 * 1024;
const CV_EXT = /\.(pdf|doc|docx)$/i;
const CV_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

const clean = (value: FormDataEntryValue | null) =>
  String(value ?? "")
    .replace(/[\r\n]+/g, " ")
    .trim();

/**
 * Emails an application, CV attached, to siteConfig.contactRecipient (the
 * address the contact form goes to; owner, 2026-12-02). Same delivery chain
 * as the contact form: Resend, then Resend's rescue address, then keyless
 * FormSubmit. FormSubmit's JSON endpoint cannot carry a file, so on that
 * last leg the details go without the CV and the applicant is asked to
 * email it. An application never vanishes silently.
 */
export async function sendApplication(
  _previous: ApplicationState,
  formData: FormData,
): Promise<ApplicationState> {
  // Honeypot: real visitors never see this field, bots fill it.
  if (formData.get("website")) return { status: "sent" };

  const position = clean(formData.get("position"));
  const name = clean(formData.get("name"));
  const email = clean(formData.get("email"));
  const phone = clean(formData.get("phone"));
  const city = clean(formData.get("city"));
  const current = clean(formData.get("current"));
  const years = clean(formData.get("years"));
  const message = String(formData.get("message") ?? "").trim();
  const consent = formData.get("consent") === "on";
  const cv = formData.get("cv");

  if (!positionOptions().includes(position)) {
    return { status: "error", message: "Please choose the position." };
  }
  if (!name || !EMAIL_RE.test(email) || !phone) {
    return {
      status: "error",
      message: "Please fill in your name, a valid email and a phone number.",
    };
  }
  if (!consent) {
    return {
      status: "error",
      message: "Please tick the box so we may keep your CV for this application.",
    };
  }
  if (!(cv instanceof File) || cv.size === 0) {
    return { status: "error", message: "Please attach your CV." };
  }
  if (cv.size > CV_MAX_BYTES) {
    return {
      status: "error",
      message: "The CV is over 3 MB. Please attach a smaller file.",
    };
  }
  if (!CV_EXT.test(cv.name) || (cv.type && !CV_TYPES.has(cv.type))) {
    return {
      status: "error",
      message: "Please attach the CV as a PDF or Word file.",
    };
  }

  const body = [
    `Position: ${position}`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    city ? `Based in: ${city}` : null,
    current ? `Current role: ${current}` : null,
    years ? `Years selling building materials: ${years}` : null,
    "",
    message || "(no message)",
    "",
    `CV: ${cv.name} (${Math.round(cv.size / 1024)} KB), attached.`,
  ]
    .filter((line): line is string => line !== null)
    .join("\n");

  const subject = `Application - ${position} - ${name}`;
  const safeName = cv.name.replace(/[^\w.-]+/g, "_").slice(0, 80);
  const content = Buffer.from(await cv.arrayBuffer()).toString("base64");
  const attachments = [{ filename: safeName, content }];

  const apiKey = process.env.RESEND_API_KEY;

  if (apiKey) {
    const send = (payload: Record<string, unknown>) =>
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

    try {
      const response = await send({
        from:
          process.env.CONTACT_FROM ?? "Sahihi Website <website@sahihicc.com>",
        to: [siteConfig.contactRecipient],
        reply_to: email,
        subject,
        text: body,
        attachments,
      });
      if (response.ok) return { status: "sent" };
      console.error("careers form: resend error, falling back", await response.text());
    } catch (error) {
      console.error("careers form: resend network error, falling back", error);
    }

    const fallbackTo = process.env.RESEND_FALLBACK_TO;
    if (fallbackTo) {
      try {
        const rescue = await send({
          from: "Sahihi Website <onboarding@resend.dev>",
          to: [fallbackTo],
          reply_to: email,
          subject: `[for ${siteConfig.contactRecipient}] ${subject}`,
          text: body,
          attachments,
        });
        if (rescue.ok) return { status: "sent" };
        console.error("careers form: resend fallback-to error", await rescue.text());
      } catch (error) {
        console.error("careers form: resend fallback-to network error", error);
      }
    }
  }

  // Last leg: the details without the file.
  try {
    const response = await fetch(
      `https://formsubmit.co/ajax/${siteConfig.contactRecipient}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: subject,
          _template: "box",
          name,
          email,
          phone,
          position,
          message: `${body}\n\nNOTE: the CV could not be attached on this channel. Ask the applicant to email it.`,
        }),
      },
    );
    if (!response.ok) {
      console.error("careers form: formsubmit error", await response.text());
      return {
        status: "error",
        message: `Something went wrong sending your application - please email it with your CV to ${siteConfig.contact.email}.`,
      };
    }
    return {
      status: "sent",
      message: `Your details were sent, but the CV could not be attached. Please email it to ${siteConfig.contact.email} with "${subject}" as the subject.`,
    };
  } catch (error) {
    console.error("careers form: formsubmit network error", error);
    return {
      status: "error",
      message: `Something went wrong sending your application - please email it with your CV to ${siteConfig.contact.email}.`,
    };
  }
}
