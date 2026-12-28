import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import StatsBand from "@/components/StatsBand";
import PackagingGrid from "@/components/PackagingGrid";
import {
  ArrowRight,
  ShieldCheck,
  Package,
  FileText,
  Truck,
  Phone,
  WhatsApp,
} from "@/components/Icons";
import { pageMetadata } from "@/lib/metadata";
import { products } from "@/lib/products";
import { LAB_REPORT_EVERY_BATCH, MOQ_KG, PHONE_HREF, SHIPPING_PORT, WHATSAPP_HREF } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Moringa Products",
  description:
    "Moringa leaf powder, dried leaves and tea cut from India, supplied in bulk with private label and custom packing on request.",
  path: "/products",
});

const cards = [
  ...products.map((p) => ({
    title: p.name,
    desc: p.tagline,
    img: p.image,
    alt: p.imageAlt,
    tags: p.tags,
    href: `/products/${p.slug}`,
    cta: "View Details",
  })),
  {
    title: "Custom Packaging",
    desc: "Private label and custom packing on request.",
    img: "/images/packaging.jpg",
    alt: "Bulk bags on warehouse racks",
    tags: ["Private Label"],
    href: "/contact",
    cta: "Request Quotation",
  },
];

const stats = [
  { value: String(products.length), label: "Product forms" },
  ...(MOQ_KG ? [{ value: `${MOQ_KG} kg`, label: "MOQ" }] : []),
  { value: "24 hours", label: "Reply within" },
  ...(SHIPPING_PORT ? [{ value: `${SHIPPING_PORT} port`, label: "Ships from" }] : []),
];

const features = [
  { Icon: ShieldCheck, label: "Verified Manufacturers" },
  { Icon: Package, label: "Custom Packing" },
  { Icon: FileText, label: "Export Documents" },
  { Icon: Truck, label: "Shipping by Sea or Air" },
];

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Products"
        title="Moringa"
        highlight="Products"
        subtitle="Moringa leaf powder, dried leaves and tea cut from India, supplied in bulk."
      >
        <Link href="/contact" className="btn-white">Request a Quote <ArrowRight size={18} /></Link>
        <a href={WHATSAPP_HREF} className="btn-ghost-light"><WhatsApp size={18} /> WhatsApp Us</a>
      </PageHero>

      <StatsBand stats={stats} />

      {/* Product grid */}
      <section className="bg-white py-[70px]">
        <div className="mx-auto max-w-[1200px] px-5">
          <div className="text-center mb-12">
            <Reveal><span className="inline-block px-4 py-1.5 rounded-full bg-brand-accent/10 text-brand-deep text-sm font-medium">What We Export</span></Reveal>
            <Reveal delay={80}><h2 className="mt-4 text-4xl md:text-5xl font-bold text-brand-deep">Our Moringa Products</h2></Reveal>
            <Reveal delay={140}><p className="mt-3 text-gray-500 max-w-2xl mx-auto">Every product is sourced from a manufacturer we have verified.{LAB_REPORT_EVERY_BATCH && " Lab report available for each batch."}</p></Reveal>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {cards.map((p, i) => (
              <Reveal key={p.title} delay={(i % 4) * 90}>
                <div className="group h-full flex flex-col bg-white rounded-2xl overflow-hidden border border-[#E6E8E0] shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.img} alt={p.alt} className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      {p.tags.map((t) => (
                        <span key={t} className="bg-white/90 text-brand-deep text-xs font-semibold px-2.5 py-1 rounded-full">{t}</span>
                      ))}
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-xl font-bold text-brand-deep">{p.title}</h3>
                    <p className="mt-2 text-base text-gray-500 leading-relaxed flex-1">{p.desc}</p>
                    <Link href={p.href} className="mt-5 inline-flex items-center gap-2 font-semibold text-brand-accent group-hover:text-brand-deep transition-colors">
                      {p.cta}
                      <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <PackagingGrid />

      {/* Feature band */}
      <section className="bg-gradient-to-br from-brand-band to-[#0f3d20] text-white py-14">
        <div className="mx-auto max-w-[1200px] px-5 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map(({ Icon, label }, i) => (
            <Reveal key={label} delay={i * 90} className="text-center">
              <div className="w-16 h-16 rounded-full border-[1.5px] border-white/35 flex items-center justify-center mx-auto mb-3">
                <Icon size={28} />
              </div>
              <span className="text-sm font-medium block">{label}</span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-[70px]">
        <div className="mx-auto max-w-[1200px] px-5">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-accent to-brand-deep text-white text-center px-6 py-14 md:py-16">
              <div className="pointer-events-none absolute -top-16 -right-10 w-72 h-72 rounded-full bg-white/10 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-16 -left-10 w-72 h-72 rounded-full bg-white/10 blur-3xl" />
              <div className="relative">
                <h2 className="text-3xl md:text-4xl font-bold max-w-3xl mx-auto">Need a Custom Specification?</h2>
                <p className="mt-4 text-white/85 max-w-2xl mx-auto">Tell us your specifications, quantity and packaging needs — our export team will get back to you with pricing and samples.</p>
                <div className="mt-8 flex flex-wrap gap-4 justify-center">
                  <Link href="/contact" className="btn-white">Request a Quote <ArrowRight size={18} /></Link>
                  <a href={PHONE_HREF} className="btn-ghost-light"><Phone size={18} /> Call Us Now</a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
