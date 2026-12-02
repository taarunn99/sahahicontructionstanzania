import type { Metadata } from "next";
import Link from "next/link";

import { ogBase, resolveOg } from "@/lib/seo";
import { ApplicationForm } from "@/components/sections/careers/application-form";
import { RelatedLinks } from "@/components/sections/related-links";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumb, breadcrumbJsonLd } from "@/components/ui/breadcrumb";
import { Container } from "@/components/ui/container";
import { FlowButton } from "@/components/ui/flow-button";
import {
  CAREERS_PATH,
  longDate,
  positionOptions,
  vacancies,
} from "@/config/careers";
import { coreRow } from "@/config/seo/core";
import { siteConfig } from "@/config/site";

// Owns "sales engineer jobs Tanzania" (src/config/seo/core.ts).
const ROW = coreRow(CAREERS_PATH);
const TITLE = ROW.titleOverride;
const DESCRIPTION = ROW.description;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: CAREERS_PATH },
  openGraph: {
    ...ogBase,
    title: TITLE,
    description: DESCRIPTION,
    url: CAREERS_PATH,
    images: resolveOg(CAREERS_PATH) ?? ogBase.images,
  },
};

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Contact", href: "/contact" },
  { label: "Careers", href: CAREERS_PATH },
];

const { address } = siteConfig;

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const list = (items: string[]) =>
  `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;

/** JobPosting per Google's job posting guidelines: no salary (none is stated). */
const jobPostingJsonLd = (v: (typeof vacancies)[number]) => ({
  "@type": "JobPosting",
  "@id": `${siteConfig.url}${CAREERS_PATH}#${v.slug}`,
  title: v.title,
  description:
    v.role.map((p) => `<p>${esc(p)}</p>`).join("") +
    `<p>What you will do:</p>${list(v.duties)}` +
    `<p>What we need:</p>${list(v.must)}` +
    `<p>It helps if you have:</p>${list(v.helps)}`,
  identifier: {
    "@type": "PropertyValue",
    name: siteConfig.legalName,
    value: v.slug,
  },
  datePosted: v.posted,
  ...(v.closes ? { validThrough: `${v.closes}T23:59:59+03:00` } : {}),
  employmentType: v.employmentType,
  hiringOrganization: { "@id": `${siteConfig.url}/#organization` },
  jobLocation: {
    "@type": "Place",
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street,
      addressLocality: address.city,
      addressRegion: address.region,
      addressCountry: address.country,
    },
  },
  experienceRequirements: {
    "@type": "OccupationalExperienceRequirements",
    monthsOfExperience: v.experienceMonths,
  },
  directApply: true,
  url: `${siteConfig.url}${CAREERS_PATH}#${v.slug}`,
});

export default function CareersPage() {
  const positions = positionOptions();
  return (
    <main className="theme-light bg-background text-foreground flex-1">
      <JsonLd
        graph={[
          breadcrumbJsonLd(crumbs),
          {
            "@type": "WebPage",
            name: TITLE,
            description: DESCRIPTION,
            url: `${siteConfig.url}${CAREERS_PATH}`,
            about: { "@id": `${siteConfig.url}/#organization` },
          },
          ...vacancies.map(jobPostingJsonLd),
        ]}
      />

      <section className="pt-32 pb-14 sm:pt-40">
        <Container>
          <Breadcrumb items={crumbs} />
          <p className="label-sh text-muted mt-10">
            Careers · {address.city}
          </p>
          <h1 className="font-display text-phi-4 mt-5 max-w-4xl tracking-tight text-balance">
            Sell the system, not the bag.
          </h1>
          <p className="text-phi-1 mt-8 max-w-3xl leading-relaxed font-light">
            Sahihi is the authorized distributor of Mapei, Oriental Yuhong and
            X-Calibur in Tanzania. We are looking for people who know building
            materials, know the sites, and can explain why one system works
            where another fails.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <FlowButton href="#apply">Apply</FlowButton>
            <FlowButton href="#open" size="md">
              {vacancies.length === 1
                ? "The open position"
                : `${vacancies.length} open positions`}
            </FlowButton>
          </div>
        </Container>
      </section>

      <section id="open" className="scroll-mt-24 py-16 sm:py-24">
        <Container>
          <p className="label-sh text-muted">Open positions</p>
          {vacancies.length === 0 && (
            <p className="text-phi-1 mt-6 max-w-2xl leading-relaxed">
              Nothing is open today. Send an open application below and we
              keep it for the next one.
            </p>
          )}
          {vacancies.map((v) => (
            <article
              key={v.slug}
              id={v.slug}
              className="border-deep mt-6 scroll-mt-24 border-t pt-10"
            >
              <div className="grid gap-10 lg:grid-cols-[1fr_1.618fr]">
                <div>
                  <h2 className="font-display text-phi-3 tracking-tight">
                    {v.title}
                  </h2>
                  <dl className="border-deep/15 mt-8 grid gap-5 border-t pt-6 text-sm sm:grid-cols-2 lg:grid-cols-1">
                    <div>
                      <dt className="label-sh text-muted">Based</dt>
                      <dd className="mt-2 leading-relaxed">{v.location}</dd>
                    </div>
                    <div>
                      <dt className="label-sh text-muted">Type</dt>
                      <dd className="mt-2">{v.type}</dd>
                    </div>
                    <div>
                      <dt className="label-sh text-muted">Experience</dt>
                      <dd className="mt-2">
                        {v.experienceMonths / 12} years in building materials
                      </dd>
                    </div>
                    <div>
                      <dt className="label-sh text-muted">Posted</dt>
                      <dd className="mt-2">{longDate(v.posted)}</dd>
                    </div>
                    <div>
                      <dt className="label-sh text-muted">Closes</dt>
                      <dd className="mt-2">
                        {v.closes ? longDate(v.closes) : "Open until filled"}
                      </dd>
                    </div>
                  </dl>
                  <div className="mt-8">
                    <FlowButton href="#apply" size="sm">
                      Apply for this role
                    </FlowButton>
                  </div>
                </div>

                <div className="max-w-2xl">
                  <p className="text-phi-1 leading-relaxed font-light">
                    {v.summary}
                  </p>
                  {v.role.map((p) => (
                    <p key={p} className="text-muted mt-5 leading-relaxed">
                      {p}
                    </p>
                  ))}

                  <h3 className="label-sh text-muted mt-10">What you will do</h3>
                  <ul className="mt-4 grid gap-3">
                    {v.duties.map((d) => (
                      <li key={d} className="flex gap-3 leading-relaxed">
                        <span
                          aria-hidden="true"
                          className="bg-deep mt-[0.7em] size-1.5 shrink-0 rounded-full"
                        />
                        {d}
                      </li>
                    ))}
                  </ul>

                  <h3 className="label-sh text-muted mt-10">What we need</h3>
                  <ul className="mt-4 grid gap-3">
                    {v.must.map((d) => (
                      <li
                        key={d}
                        className="flex gap-3 leading-relaxed font-medium"
                      >
                        <span
                          aria-hidden="true"
                          className="bg-deep mt-[0.7em] size-1.5 shrink-0 rounded-full"
                        />
                        {d}
                      </li>
                    ))}
                  </ul>

                  <h3 className="label-sh text-muted mt-10">It helps if you have</h3>
                  <ul className="mt-4 grid gap-3">
                    {v.helps.map((d) => (
                      <li key={d} className="text-muted flex gap-3 leading-relaxed">
                        <span
                          aria-hidden="true"
                          className="bg-deep/40 mt-[0.7em] size-1.5 shrink-0 rounded-full"
                        />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </Container>
      </section>

      <section id="apply" className="bg-surface scroll-mt-24 py-16 sm:py-24">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[1fr_1.618fr]">
            <div>
              <p className="label-sh text-muted">Apply</p>
              <h2 className="font-display text-phi-3 mt-5 tracking-tight">
                Send your CV.
              </h2>
              <p className="text-muted mt-6 max-w-md leading-relaxed">
                Choose the position, tell us where you are based and what you
                have sold, and attach your CV. It goes straight to the Dar es
                Salaam office. We read every application and reply to the
                people we would like to meet.
              </p>
              <p className="text-muted mt-6 max-w-md leading-relaxed">
                Prefer email? Send the same to{" "}
                <Link
                  href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent("Application - " + (vacancies[0]?.title ?? "Open application"))}`}
                  className="text-foreground underline underline-offset-4"
                >
                  {siteConfig.contact.email}
                </Link>{" "}
                with the position in the subject line.
              </p>
              <address className="border-deep/15 mt-10 border-t pt-6 leading-relaxed not-italic">
                {siteConfig.legalName}
                <br />
                {address.street}
                <br />
                {address.district}, {address.city}
                <br />
                {address.countryName}
              </address>
            </div>
            <ApplicationForm
              positions={positions}
              defaultPosition={positions[0]}
            />
          </div>
        </Container>
      </section>

      <RelatedLinks
        label="Before you apply"
        heading="Know what we sell."
        links={[
          { label: "About Sahihi", href: "/about", sub: "Who we are" },
          { label: "All products", href: "/products", sub: "Sorted by the job" },
          { label: "Mapei", href: "/mapei", sub: "Authorized distributor" },
          {
            label: "Oriental Yuhong",
            href: "/oriental-yuhong",
            sub: "Waterproofing and sports flooring",
          },
          { label: "X-Calibur", href: "/x-calibur", sub: "Bonding, sealants, floors" },
          { label: "Projects", href: "/projects", sub: "Where our products went" },
          { label: "Contact", href: "/contact", sub: "The office and the channels" },
        ]}
      />
    </main>
  );
}
