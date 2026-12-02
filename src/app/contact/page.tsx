import type { Metadata } from "next";
import { ogBase, resolveOg } from "@/lib/seo";

import { RelatedLinks } from "@/components/sections/related-links";
import { ContactForm } from "@/components/sections/contact-form";
import { Moonrise } from "@/components/sections/moonrise";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumb, breadcrumbJsonLd } from "@/components/ui/breadcrumb";
import { Container } from "@/components/ui/container";
import { FlowButton } from "@/components/ui/flow-button";
import { coreRow } from "@/config/seo/core";
import { siteConfig, whatsappLink } from "@/config/site";

// Owns "Mapei dealer Dar es Salaam" (src/config/seo/core.ts).
const ROW = coreRow("/contact");
const TITLE = ROW.titleOverride;
const DESCRIPTION = ROW.description;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/contact" },
  openGraph: {
    ...ogBase,
    title: TITLE,
    description: DESCRIPTION,
    url: "/contact",
    images: resolveOg("/contact") ?? ogBase.images,
  },
};

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Contact", href: "/contact" },
];

const { contact, address } = siteConfig;

// Each channel is a real link with its value as visible text.
const channels = [
  {
    label: "WhatsApp",
    value: contact.phone,
    href: whatsappLink(),
    external: true,
    note: "The fastest route to a quotation",
  },
  {
    label: "Telephone",
    value: contact.phone,
    href: `tel:${contact.phone.replace(/\s+/g, "")}`,
    note: "Sales and technical enquiries",
  },
  {
    label: "Email",
    value: contact.email,
    href: `mailto:${contact.email}`,
    note: "Send drawings, BOQs and specifications",
  },
  {
    label: "Visit",
    value: `${address.street}, ${address.city}`,
    href: siteConfig.mapsUrl,
    external: true,
    note: "Directions in Google Maps",
  },
];

export default function ContactPage() {
  return (
    <main className="theme-light bg-background text-foreground flex-1">
      <JsonLd
        graph={[
          breadcrumbJsonLd(crumbs),
          {
            "@type": "ContactPage",
            name: TITLE,
            description: DESCRIPTION,
            url: `${siteConfig.url}/contact`,
            about: { "@id": `${siteConfig.url}/#organization` },
          },
        ]}
      />

      <section className="pt-32 pb-14 sm:pt-40">
        <Container>
          <Breadcrumb items={crumbs} />
          <p className="label-sh text-muted mt-10">
            Mapei dealer · Dar es Salaam
          </p>
          <h1 className="font-display text-phi-4 mt-5 max-w-4xl tracking-tight text-balance">
            Send the job. Get the system.
          </h1>
          <p className="text-phi-1 mt-8 max-w-3xl leading-relaxed font-light">
            Product names and quantities are enough for a quotation. If you only
            know the problem, describe it: the surface, the area and where the
            water or the load comes from.
          </p>
        </Container>
      </section>

      <section className="pb-8">
        <Container>
          <ul className="border-deep grid border-t sm:grid-cols-2 lg:grid-cols-4">
            {channels.map((channel) => (
              <li
                key={channel.label}
                className="border-deep/15 border-b sm:odd:border-r lg:border-r lg:last:border-r-0"
              >
                <a
                  href={channel.href}
                  {...(channel.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="hover:bg-surface/50 block h-full py-7 transition-colors sm:px-6 lg:first:pl-0"
                >
                  <span className="label-sh text-muted">{channel.label}</span>
                  <span className="font-display mt-4 block text-xl leading-snug break-words">
                    {channel.value}
                  </span>
                  <span className="text-muted mt-3 block text-sm leading-relaxed">
                    {channel.note}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[1fr_1.618fr]">
            <div>
              <p className="label-sh text-muted">Enquiry form</p>
              <h2 className="font-display text-phi-3 mt-5 tracking-tight">
                Write to us.
              </h2>
              <p className="text-muted mt-6 max-w-md leading-relaxed">
                Contractors, applicators, consultants, developers and resellers:
                tell us who you are and what the project needs.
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
            <ContactForm />
          </div>
        </Container>
      </section>
      {/* Owner, 2026-12-02: the vacancy page sits under Contact. */}
      <section className="border-deep/15 border-t py-16 sm:py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1fr_1.618fr] lg:items-end">
            <div>
              <p className="label-sh text-muted">Careers</p>
              <h2 className="font-display text-phi-3 mt-5 tracking-tight">
                We are hiring.
              </h2>
            </div>
            <div>
              <p className="text-muted max-w-xl leading-relaxed">
                Sales engineers based in Tanzania, with five years of selling
                building materials. The role, what we need and the application
                form are on one page.
              </p>
              <div className="mt-6">
                <FlowButton href="/careers">Open positions</FlowButton>
              </div>
            </div>
          </div>
        </Container>
      </section>
      <RelatedLinks
        label="Before you write"
        heading="Find the product first."
        className="bg-surface"
        links={[
          {
            label: "All products",
            href: "/products",
            sub: "Sorted by the job",
          },
          { label: "Mapei", href: "/mapei", sub: "Authorized distributor" },
          {
            label: "Oriental Yuhong",
            href: "/oriental-yuhong",
            sub: "Waterproofing and sports flooring",
          },
          {
            label: "X-Calibur",
            href: "/x-calibur",
            sub: "Bonding, sealants, floors",
          },
          { label: "BIHUI tools", href: "/bihui", sub: "Tools for the trade" },
          {
            label: "CMCI fireproofing",
            href: "/cmci",
            sub: "Fire rated cement",
          },
          {
            label: "Vasa flooring",
            href: "/vasa",
            sub: "SPC, LVT, wall panels",
          },
          {
            label: "Projects",
            href: "/projects",
            sub: "Where our products went",
          },
          { label: "About Sahihi", href: "/about", sub: "Who we are" },
        ]}
      />
      <Moonrise />
    </main>
  );
}
