import Link from "next/link";
import PageHero from "./PageHero";
import Reveal from "./Reveal";
import JsonLd from "./JsonLd";
import PackagingGrid from "./PackagingGrid";
import { ArrowRight, Shield, FlaskConical, FileCheck, FileText, Truck, Phone, Mail, WhatsApp } from "./Icons";
import { nutritionRows, specRows, type Product } from "@/lib/products";
import { ENQUIRY_EMAIL, LAB_REPORT_EVERY_BATCH, PHONE, PHONE_HREF, SITE_NAME, SITE_URL, WHATSAPP_HREF } from "@/lib/site";

const quality = [
  { Icon: Shield, title: "Verified Supplier", desc: "We check licences and certificates." },
  ...(LAB_REPORT_EVERY_BATCH ? [{ Icon: FlaskConical, title: "Lab Report", desc: "Provided with each batch." }] : []),
  { Icon: FileCheck, title: "Batch Records", desc: "Batch number and date recorded." },
  { Icon: Truck, title: "Export Documents", desc: "Arranged by us for each order." },
];

function DataTable({ rows }: { rows: { label: string; value: string }[] }) {
  return (
    <table className="w-full text-left bg-white rounded-2xl overflow-hidden shadow-sm">
      <tbody>
        {rows.map((r) => (
          <tr key={r.label} className="border-b border-[#E6E8E0] last:border-0">
            <th scope="row" className="w-1/2 px-5 py-3.5 font-medium text-gray-500 align-top">{r.label}</th>
            <td className="px-5 py-3.5 font-semibold text-brand-deep">{r.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function ProductPage({ product: p }: { product: Product }) {
  const url = `${SITE_URL}/products/${p.slug}`;
  const nutrition = nutritionRows(p);
  const downloads = [
    { label: "Download Specification Sheet", href: p.specSheetPdf },
    { label: "View Sample COA", href: p.sampleCoaPdf },
  ].filter((d) => d.href);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: p.name,
          image: `${SITE_URL}${p.image}`,
          description: p.overview,
          category: "Moringa Products",
          brand: { "@type": "Brand", name: SITE_NAME },
          countryOfOrigin: "IN",
          url,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Products", item: `${SITE_URL}/products` },
            { "@type": "ListItem", position: 3, name: p.name, item: url },
          ],
        }}
      />

      <PageHero
        eyebrow="Bulk Export Product"
        title={p.name}
        subtitle={p.slug === "moringa-powder" ? "Moringa Oleifera leaf powder from India, supplied in bulk." : p.tagline}
        image={p.image}
        align="left"
      >
        <Link href="/contact" className="btn-primary">Send Enquiry <ArrowRight size={18} /></Link>
        <a href="#specification" className="btn-ghost-light">View Specification</a>
      </PageHero>

      {/* Overview */}
      <section id="overview" className="bg-white py-[70px]">
        <div className="mx-auto max-w-[1200px] px-5 grid lg:grid-cols-2 gap-12 items-center">
          <Reveal from="right">
            <div className="rounded-2xl overflow-hidden shadow-[0_25px_50px_-12px_rgba(20,83,45,0.25)] aspect-[4/3]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt={p.imageAlt} className="w-full h-full object-cover" />
            </div>
          </Reveal>
          <div>
            <Reveal><span className="inline-block px-4 py-1.5 rounded-full bg-brand-accent/10 text-brand-deep text-sm font-medium">Product Overview</span></Reveal>
            <Reveal delay={80}><h2 className="mt-4 text-4xl md:text-5xl font-bold text-brand-deep leading-tight">{p.name}</h2></Reveal>
            <Reveal delay={140}><p className="mt-5 text-gray-500 text-lg leading-relaxed">{p.overview}</p></Reveal>
            {downloads.length > 0 && (
              <Reveal delay={200}>
                <div className="mt-7 flex flex-wrap gap-4">
                  {downloads.map((d) => (
                    <a key={d.label} href={d.href} target="_blank" rel="noopener noreferrer" className="btn-primary">
                      <FileText size={18} /> {d.label}
                    </a>
                  ))}
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* Specification */}
      <section id="specification" className="bg-brand-cream py-[70px]">
        <div className="mx-auto max-w-[860px] px-5">
          <Reveal><h2 className="text-center text-4xl md:text-5xl font-bold text-brand-deep mb-10">Specification</h2></Reveal>
          <Reveal delay={80}><DataTable rows={specRows(p)} /></Reveal>
        </div>
      </section>

      {/* Nutritional profile: appears once COA values are filled in lib/products.ts */}
      {nutrition.length > 0 && (
        <section className="bg-brand-cream pb-[70px]">
          <div className="mx-auto max-w-[860px] px-5">
            <Reveal><h2 className="text-center text-4xl md:text-5xl font-bold text-brand-deep">Nutritional Profile (per 100 g)</h2></Reveal>
            <Reveal delay={80}><p className="mt-3 mb-10 text-center text-gray-500">Typical values from the supplier&apos;s lab report. Values vary by batch; the Certificate of Analysis of each batch is the final reference.</p></Reveal>
            <Reveal delay={140}><DataTable rows={nutrition} /></Reveal>
          </div>
        </section>
      )}

      {/* Quality */}
      <section className="bg-gradient-to-br from-brand-band to-[#0f3d20] text-white py-[70px]">
        <div className="mx-auto max-w-[1200px] px-5">
          <Reveal><h2 className="text-center text-4xl md:text-5xl font-bold text-white mb-12">Quality</h2></Reveal>
          <div className="flex flex-wrap justify-center gap-10">
            {quality.map((q, i) => (
              <Reveal key={q.title} delay={i * 100} className="w-[240px]">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <q.Icon size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold">{q.title}</h3>
                    <p className="text-sm text-white/70 mt-0.5">{q.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <PackagingGrid />

      {/* CTA */}
      <section className="bg-white py-[70px]">
        <div className="mx-auto max-w-[1200px] px-5">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-accent to-brand-deep text-white text-center px-6 py-14 md:py-16">
              <h2 className="text-3xl md:text-4xl font-bold max-w-3xl mx-auto">Interested in Bulk {p.name}?</h2>
              <p className="mt-4 text-white/85 max-w-2xl mx-auto">Contact us for pricing, samples and shipping arrangements.</p>
              <div className="mt-8 flex flex-wrap gap-4 justify-center">
                <Link href="/contact" className="btn-white">Send Enquiry <ArrowRight size={18} /></Link>
                <a href={PHONE_HREF} className="btn-ghost-light"><Phone size={18} /> Call Us Now</a>
              </div>
              <div className="mt-8 flex flex-wrap gap-6 justify-center text-white/80 text-sm">
                <a href={PHONE_HREF} className="inline-flex items-center gap-2 hover:text-white"><Phone size={18} /> {PHONE}</a>
                <a href={WHATSAPP_HREF} className="inline-flex items-center gap-2 hover:text-white"><WhatsApp size={18} /> WhatsApp Us</a>
                <a href={`mailto:${ENQUIRY_EMAIL}`} className="inline-flex items-center gap-2 hover:text-white"><Mail size={18} /> {ENQUIRY_EMAIL}</a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
