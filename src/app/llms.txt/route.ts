import { brands } from "@/config/brands";
import {
  lineHref,
  lines,
  productHref,
  products,
  productsInLine,
} from "@/config/catalogue";
import { SYSTEMS as SPORTS_SYSTEMS } from "@/config/oyh-sports-systems";
import { siteConfig } from "@/config/site";

/**
 * llms.txt - the curated map answer engines and LLM crawlers read first.
 * Generated from the same registries as the pages and the sitemap so it
 * never drifts. Spec: llmstxt.org.
 */

export const dynamic = "force-static";

export function GET() {
  const base = siteConfig.url;
  const { address, contact } = siteConfig;
  const authorized = brands
    .filter((brand) => brand.authorization === "Authorized distributor")
    .map((brand) => brand.name);

  const out = [
    `# ${siteConfig.brandName}`,
    "",
    `> ${siteConfig.legalName} is a construction chemicals company in ${address.city}, ${address.countryName}, and an authorized distributor of ${authorized.join(", ")}. It supplies tile adhesives, grouts, waterproofing systems, epoxy and polyurethane flooring, and concrete repair products to contractors, applicators, consultants, developers and resellers, and runs applicator training and CPD programmes. Prices are quoted on request and are not published.`,
    "",
    `Company details: ${address.street}, ${address.district}, ${address.city}, ${address.countryName}. Telephone and WhatsApp ${contact.phone}. Email ${contact.email}.`,
    "",
    "## Product lines",
    "",
    ...lines.map((line) => {
      const brand = brands.find((b) => b.slug === line.brand)!;
      const names = productsInLine(line.slug)
        .map((product) => product.name)
        .join(", ");
      return `- [${brand.name} ${line.label}](${base}${lineHref(line)}): ${names}`;
    }),
    "",
    "## Products with their own page (data sheet, technical data, coverage calculator)",
    "",
    ...products
      .filter((product) => !productHref(product).includes("#"))
      .map(
        (product) =>
          `- [${product.name}](${base}${productHref(product)}): ${product.type}. ${product.summary}`,
      ),
    "",
    "## Pages",
    "",
    `- [Mapei in Tanzania](${base}/mapei): the Mapei hub, five product lines`,
    `- [Mapei nchini Tanzania](${base}/sw/mapei): the Mapei hub in Swahili, with a Swahili home page at ${base}/sw`,
    `- [OYH East Africa: Oriental Yuhong in Tanzania](${base}/oriental-yuhong): Sahihi is an authorized distributor of Oriental Yuhong (OYH) in Dar es Salaam; HDPE membrane, sports flooring, waterproofing coatings for wet rooms, roofs and walls, a joint sealant and a waterplug`,
    `- [X-Calibur in Tanzania](${base}/x-calibur): Sahihi is X-Calibur's authorized distributor for Tanzania, certified in writing to 31 December 2026 (the certificate is on the page, with the PDF); epoxy flooring, primers, SBR bond, waterproof coating and joint sealant`,
    `- [Antistatic and conductive floors in Tanzania](${base}/x-calibur/antistatic-conductive-flooring): X-Calibur's X-Tech AntiStatic SLE epoxy flooring system, conductive grade (5 x 10^4 to 1 x 10^6 ohms) or dissipative grade (5 x 10^6 to 1 x 10^9 ohms), with the primer chosen by moisture test, the copper tape grounding, the ASTM F150 test, a material calculator and the data sheet, method statement and brochure as PDFs; supplied to order`,
    `- [X-Tech AntiStatic SLE](${base}/x-calibur/x-tech-antistatic-sle): the product page, data sheet and top coat calculator`,
    `- [CMCI in Tanzania](${base}/cmci): cementitious fireproofing for petrochemical plant, commercial buildings and tunnels`,
    `- [Fire rated cement in Tanzania](${base}/cmci/fire-rated-cement): cementitious fireproofing for structural steel, explained, with the products and data sheets`,
    `- [Vasa in Tanzania](${base}/vasa): authorized Vasa dealer, SPC flooring, LVT flooring and wall panels`,
    `- [SPC flooring in Tanzania](${base}/vasa/spc-flooring): Vasa 5 mm and 8 mm rigid core click flooring`,
    `- [LVT flooring in Tanzania](${base}/vasa/lvt-flooring): Vasa 2 mm luxury vinyl tile`,
    `- [Waterproofing in Tanzania, part by part](${base}/solutions/waterproofing): which Mapei, OYH and X-Calibur product for roofs, wet rooms, balconies, basements, water tanks, pools, walls and leaks, each matched by its own data sheet`,
    `- [Concrete repair in Tanzania](${base}/solutions/concrete-repair): which Mapei and X-Calibur product for spalling, structural repair, cracks, new concrete onto old, floors, anchoring and manholes, each matched by its own data sheet`,
    `- [Tile adhesive in Tanzania](${base}/solutions/tile-installation): which Mapei adhesive, grout, primer and cleaner for ceramic, porcelain, outdoor, tile on tile, pools, kitchens and stone, each matched by its own data sheet`,
    `- [Quote list](${base}/quote): every product on one page with an Add button; the visitor builds a list across brands and sends it on WhatsApp or email; prices are quoted per job, never printed (this answers "Mapei price list Tanzania")`,
    `- [Specifier pack](${base}/specifier-pack): every product's BOQ clause, declared standards and data sheet edition, also as one CSV spreadsheet (${base}/specifier-pack.csv); no prices`,
    `- [HDPE waterproofing in Tanzania](${base}/oriental-yuhong/hdpe-waterproofing): OYH PMH-3080 Plus pre-applied membrane, data sheet and method statement`,
    `- [Below-grade waterproofing in Tanzania](${base}/oriental-yuhong/below-grade-waterproofing): OYH's basement, tunnel and underground maintenance systems from its "Solutions for Below-Grade Structures" manual, layer by layer with the printed typical values; the manual as a PDF (${base}/tds/oriental-yuhong/below-grade-structures.pdf); products supplied to order`,
    `- [Sports flooring in Tanzania](${base}/oriental-yuhong/sports-flooring): OYH running tracks, sports courts and synthetic turf, with a system chooser, construction films and a material calculator`,
    ...SPORTS_SYSTEMS.map(
      (system) =>
        `  - [${system.name}](${base}/oriental-yuhong/sports-flooring/${system.slug}): ${system.buildUp}`,
    ),
    `- [Wall panels in Tanzania](${base}/vasa/wall-panels): Vasa film and digital wall panels`,
    `- [BIHUI in Tanzania](${base}/bihui): tiling tools, levelling systems, trowels, mixers, grinders, laser levels and cutters`,
    `- [Blog](${base}/blog): guides to waterproofing, tiling, flooring and concrete repair in Tanzania`,
    `- [Products](${base}/products): all ${products.length} catalogued products with classification, consumption and pack size`,
    `- [Projects](${base}/projects): sites and contractors in Tanzania supplied by Sahihi, with the products supplied to each`,
    `- [About](${base}/about): the company, its mission and its training initiatives`,
    `- [Contact](${base}/contact): quotation requests by WhatsApp, phone, email or form`,
    `- [Careers](${base}/careers): open positions (sales engineers based in Tanzania) and the application form; Sahihi never charges an applicant a fee`,
    "",
  ];

  return new Response(out.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
