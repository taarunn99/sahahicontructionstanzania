"use client";

import { useActionState } from "react";

import {
  sendApplication,
  type ApplicationState,
} from "@/app/careers/actions";
import { BrandButton } from "@/components/ui/brand-button";
import { siteConfig } from "@/config/site";

const initialState: ApplicationState = { status: "idle" };

// 16px inputs: anything smaller makes iOS Safari zoom the page on focus.
const fieldClass =
  "w-full rounded-none border-b bg-transparent py-3 text-base outline-none transition-colors placeholder:text-muted/60 focus:border-deep";

/**
 * The application form: details, a CV as PDF or Word (3 MB), consent. A
 * server action with a honeypot and the contact form's delivery chain
 * (src/app/careers/actions.ts); the CV travels as an email attachment.
 */
export function ApplicationForm({
  positions,
  defaultPosition,
}: {
  positions: string[];
  defaultPosition: string;
}) {
  const [state, formAction, pending] = useActionState(
    sendApplication,
    initialState,
  );

  if (state.status === "sent") {
    return (
      <div className="border-deep rounded-lg border p-10" role="status">
        <p className="font-display text-phi-2">Received.</p>
        <p className="text-muted mt-3 leading-relaxed">
          {state.message ??
            "Your application is with our Dar es Salaam office. We read every one and reply to the people we would like to meet."}
        </p>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      encType="multipart/form-data"
      className="grid gap-8"
    >
      {/* Honeypot - hidden from people, attractive to bots. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <label className="block">
        <span className="label-sh text-muted">Position *</span>
        <select
          name="position"
          required
          defaultValue={defaultPosition}
          className={`${fieldClass} cursor-pointer`}
        >
          {positions.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </label>

      <div className="grid gap-8 sm:grid-cols-2">
        <label className="block">
          <span className="label-sh text-muted">Full name *</span>
          <input
            name="name"
            required
            autoComplete="name"
            className={fieldClass}
          />
        </label>
        <label className="block">
          <span className="label-sh text-muted">Based in (town or city)</span>
          <input
            name="city"
            autoComplete="address-level2"
            className={fieldClass}
          />
        </label>
      </div>

      <div className="grid gap-8 sm:grid-cols-2">
        <label className="block">
          <span className="label-sh text-muted">Email *</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            inputMode="email"
            className={fieldClass}
          />
        </label>
        <label className="block">
          <span className="label-sh text-muted">Phone or WhatsApp *</span>
          <input
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            className={fieldClass}
          />
        </label>
      </div>

      <div className="grid gap-8 sm:grid-cols-2">
        <label className="block">
          <span className="label-sh text-muted">Current role and employer</span>
          <input
            name="current"
            autoComplete="organization-title"
            className={fieldClass}
          />
        </label>
        <label className="block">
          <span className="label-sh text-muted">
            Years selling building materials
          </span>
          <input
            name="years"
            type="number"
            min={0}
            max={60}
            step={1}
            inputMode="numeric"
            className={fieldClass}
          />
        </label>
      </div>

      <label className="block">
        <span className="label-sh text-muted leading-relaxed">
          A few lines: the products you have sold and the customers you know
        </span>
        <textarea name="message" rows={4} className={fieldClass} />
      </label>

      <label className="block">
        <span className="label-sh text-muted">CV, PDF or Word, up to 3 MB *</span>
        <input
          name="cv"
          type="file"
          required
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          className="file:bg-deep file:text-chalk mt-3 block w-full cursor-pointer text-base file:mr-4 file:cursor-pointer file:rounded-full file:border-0 file:px-4 file:py-2 file:text-sm"
        />
      </label>

      <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
        <input
          name="consent"
          type="checkbox"
          required
          className="accent-deep mt-1 size-4 shrink-0 cursor-pointer"
        />
        <span>
          Sahihi may keep these details and the CV for this application and
          contact me about it. They go by email to the Dar es Salaam office
          and nowhere else, and are deleted six months after the position
          closes.
        </span>
      </label>

      {state.status === "error" && (
        <p role="alert" className="text-sm leading-relaxed font-medium">
          {state.message}
        </p>
      )}

      <div className="justify-self-start">
        <BrandButton type="submit" size="md" variant="light" disabled={pending}>
          {pending ? "Sending" : "Send application"}
        </BrandButton>
      </div>

      <p className="text-muted text-sm leading-relaxed">
        Sahihi never asks for money at any stage of hiring. If a message in
        our name does, it is not from us: write to {siteConfig.contact.email}.
      </p>
    </form>
  );
}
