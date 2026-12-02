/**
 * Open positions (owner, 2026-12-02, by WhatsApp: "We need to put job vacancy
 * in sahihi web site - looking for sales engineers based in Tanzania. 5 yrs
 * experience in Building materials"). The two requirements are the owner's
 * words; everything under "helps" is a trade norm the owner may strike
 * (docs/OPEN-QUESTIONS.md Q25). No salary is stated anywhere.
 *
 * To close a vacancy, remove it from `vacancies`; the page and its
 * JobPosting schema follow. `closes` is null while the owner has not set a
 * date: the page says "open until filled". Google wants one JobPosting per
 * URL (docs/research/recruiting-channels-tanzania.md): a second open
 * vacancy needs its own page before it is added here.
 */

export type Vacancy = {
  slug: string;
  title: string;
  /** Where the person sits. */
  location: string;
  type: "Full time";
  /** schema.org employmentType. */
  employmentType: "FULL_TIME";
  /** ISO date the vacancy went up. */
  posted: string;
  /** ISO closing date, or null for "open until filled". */
  closes: string | null;
  /** Months of experience asked for (schema.org experienceRequirements). */
  experienceMonths: number;
  /** One sentence for the card and the meta description. */
  summary: string;
  /** The role, as paragraphs. */
  role: string[];
  /** What the person does. */
  duties: string[];
  /** The owner's requirements. */
  must: string[];
  /** Trade norms, not conditions. */
  helps: string[];
};

export const CAREERS_PATH = "/careers";

export const vacancies: Vacancy[] = [
  {
    slug: "sales-engineer",
    title: "Sales Engineer",
    location: "Tanzania, from the Dar es Salaam office",
    type: "Full time",
    employmentType: "FULL_TIME",
    posted: "2026-12-02",
    closes: null,
    experienceMonths: 60,
    summary:
      "A sales engineer based in Tanzania, with five years of selling building materials, to take Sahihi's Mapei, Oriental Yuhong and X-Calibur systems to the people who specify and buy them.",
    role: [
      "Sahihi supplies construction chemicals from Mikocheni, Dar es Salaam: tile adhesives and grouts, waterproofing, resin floors, concrete repair, fireproofing and tiling tools, as the authorized distributor of Mapei, Oriental Yuhong and X-Calibur.",
      "The sales engineer takes these systems to contractors, applicators, consultants, developers and resellers, from the first site visit to the delivered order, and stays with the job when a question comes up on site.",
    ],
    duties: [
      "Find and visit contractors, applicators, consultants, developers and hardware resellers across Tanzania.",
      "Read the job, the drawings, the BOQ and the site, and propose the right product or system from the range.",
      "Prepare quotations and follow them through to the order.",
      "Support the applicator on site at the start of a job and whenever a problem comes up.",
      "Keep the pipeline, visit reports and customer records up to date.",
      "Work with the Dar es Salaam office on stock, deliveries and payments.",
    ],
    must: [
      "Based in Tanzania, or ready to be.",
      "Five years of experience selling building materials.",
    ],
    helps: [
      "Experience with tile adhesives, waterproofing, flooring or concrete repair products.",
      "An engineering, building or related technical qualification.",
      "English and Swahili, spoken and written.",
      "A driving licence and the habit of being on site.",
    ],
  },
];

export const vacancyBySlug = (slug: string) =>
  vacancies.find((v) => v.slug === slug);

/** What the form's "Position" select offers: every open role, then open applications. */
export const OPEN_APPLICATION = "Open application";

export const positionOptions = () => [
  ...vacancies.map((v) => v.title),
  OPEN_APPLICATION,
];

/** Plain date for the page: "2 December 2026". */
export const longDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
