import Link from "next/link";
import {
  Leaf,
  Shield,
  FileText,
  FileCheck,
  WhatsApp,
  ShieldCheck,
  CheckCircle,
  Package,
  FlaskConical,
  User,
  type IconProps,
} from "@/components/Icons";
import { driedLeaves, powder, teaCut } from "@/lib/products";
import { founder, LAB_REPORT_EVERY_BATCH, MOQ_KG, WHATSAPP_HREF } from "@/lib/site";

const btnOutline =
  "inline-flex items-center gap-2 bg-white text-brand-deep border-[1.5px] border-[#E6E8E0] px-6 py-[0.8rem] rounded-[10px] font-semibold text-[0.95rem] hover:bg-brand-cream transition-colors";

type Feature = { Icon: (p: IconProps) => JSX.Element; label: string };

const heroFeatures: Feature[] = [
  { Icon: ShieldCheck, label: "Verified manufacturers" },
  ...(LAB_REPORT_EVERY_BATCH ? [{ Icon: FlaskConical, label: "Lab report before dispatch" }] : []),
  { Icon: FileText, label: "Export documentation support" },
  { Icon: Package, label: "Bulk and private label" },
];

const badges: Feature[] = [
  { Icon: ShieldCheck, label: "IEC Registered Exporter" },
  { Icon: CheckCircle, label: "GST Registered Company" },
  { Icon: FileText, label: "Export Documentation Support" },
  { Icon: Package, label: "Samples on Request" },
];

const whyCards: { Icon: (p: IconProps) => JSX.Element; title: string; desc: string }[] = [
  { Icon: FileText, title: "Nutrient Data on Request", desc: "Full nutrient values are given in the lab report (COA)." },
  { Icon: Leaf, title: "Used in Food and Beverage", desc: "Moringa leaf powder is used in food, beverage and nutrition products." },
  { Icon: ShieldCheck, title: "Verified Suppliers", desc: "We check each manufacturer's licences and certificates before we buy." },
  { Icon: CheckCircle, title: "Packed to Your Specification", desc: "Packing and labelling are agreed with the buyer before production." },
  { Icon: Package, title: "Bulk Supply", desc: "Standard 25 kg packing. Custom packing on request." },
  { Icon: FileCheck, title: "Export Documentation", desc: "Invoice, packing list, certificate of origin, phytosanitary certificate and lab report arranged for each order." },
  ...(LAB_REPORT_EVERY_BATCH
    ? [{ Icon: FlaskConical, title: "Lab Report", desc: "Lab report from an accredited laboratory provided for each batch." }]
    : []),
];

const productCards = [
  ...[powder, driedLeaves, teaCut].map((p) => ({
    title: p.name,
    desc: p.tagline,
    img: p.image,
    alt: p.imageAlt,
    href: `/products/${p.slug}`,
  })),
  { title: "Custom Packaging", desc: "Private label and custom packing on request.", img: "/images/packaging.jpg", alt: "Bulk bags on warehouse racks", href: "/contact" },
];

const qaItems: Feature[] = [
  { Icon: ShieldCheck, label: "Verified Manufacturers" },
  { Icon: FlaskConical, label: "Lab Report Before Dispatch" },
  { Icon: FileCheck, label: "Specification Agreed With Buyer" },
  { Icon: Package, label: "Custom Packing" },
  { Icon: FileText, label: "Export Documents" },
];

const bulkPoints = [
  "Bulk export orders",
  "Private label and custom packing (on request)",
  ...(MOQ_KG ? [`MOQ: ${MOQ_KG} kg`] : []),
  "Shipping through our freight partners",
  "Documentation support",
];

function SectionHeading({ title, light = false }: { title: string; light?: boolean }) {
  return (
    <div className="text-center mb-12">
      <h2 className={`text-[2.3rem] font-bold ${light ? "text-white" : "text-brand-deep"}`}>{title}</h2>
      <div className={`w-[60px] h-[3px] rounded-full mx-auto mt-3 ${light ? "bg-white" : "bg-brand-light"}`} />
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section id="top" className="bg-white pt-16 pb-14">
        <div className="mx-auto max-w-[1200px] px-5 grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h1 className="text-[2.5rem] sm:text-[3rem] lg:text-[3.4rem] font-extrabold leading-[1.1] tracking-[-0.02em] text-brand-deep">
              Moringa Sourcing and Export from India
            </h1>
            <p className="mt-[18px] text-gray-500 text-lg max-w-[30rem]">
              Quality-checked sourcing, export documentation and shipping support for global buyers.
            </p>
            <div className="w-[56px] h-[3px] bg-brand-light rounded-full my-[22px]" />

            <div className="flex flex-wrap gap-[26px] mb-8">
              {heroFeatures.map(({ Icon, label }) => (
                <div key={label} className="w-[110px] flex flex-col items-center text-center gap-[10px]">
                  <div className="w-16 h-16 rounded-full border-[1.5px] border-brand-deep/30 flex items-center justify-center text-brand-deep">
                    <Icon size={30} />
                  </div>
                  <span className="text-sm text-gray-500 leading-tight">{label}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-[14px]">
              <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className={btnOutline}>
                WhatsApp Us <WhatsApp size={18} />
              </a>
            </div>
          </div>

          <div className="order-1 lg:order-2 rounded-[18px] overflow-hidden aspect-[4/3] shadow-[0_10px_25px_-12px_rgba(20,83,45,0.25)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/moringa-powder.jpg"
              alt="Moringa leaf powder in a bowl"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* ============ BADGE STRIP ============ */}
      <div className="bg-brand-band text-white">
        <div className="mx-auto max-w-[1200px] px-5 py-5 flex flex-wrap justify-between gap-[18px]">
          {badges.map(({ Icon, label }) => (
            <div key={label} className="flex items-center gap-3 text-[0.95rem] font-medium">
              <Icon size={26} /> {label}
            </div>
          ))}
        </div>
      </div>

      {/* ============ ABOUT + FOR BULK BUYERS ============ */}
      <section id="about" className="bg-white py-[70px]">
        <div className="mx-auto max-w-[1200px] px-5 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr_1fr] gap-10 items-stretch">
          {/* About */}
          <div>
            <h2 className="text-[1.8rem] font-bold text-brand-deep mb-[18px]">About Viraj Agro Naturals</h2>
            <p className="text-gray-500 text-base mb-[14px]">
              Viraj Agro Naturals Pvt. Ltd. is an Indian export trading company for moringa products. We source from
              manufacturers whose licences and certificates we verify, agree the specification with the buyer, arrange
              testing, and handle export documentation and shipping.
            </p>
            <div className="bg-brand-cream border border-brand-deep/[0.08] rounded-xl p-[18px] mt-1.5 flex gap-[14px]">
              <div className="w-[38px] h-[38px] rounded-full bg-brand-light text-white flex items-center justify-center shrink-0">
                <User size={20} />
              </div>
              <div>
                <h4 className="text-base font-bold text-brand-deep mb-1.5">
                  About the Founder
                </h4>
                <p className="text-sm text-gray-500">
                  {founder.name} leads Viraj Agro Naturals. A career in the Merchant Navy gave hands-on experience of
                  international shipping and logistics.{founder.experience && ` ${founder.experience}`}
                </p>
              </div>
            </div>
          </div>

          {/* Product image */}
          <div className="relative rounded-[14px] overflow-hidden shadow-[0_10px_25px_-12px_rgba(20,83,45,0.25)] lg:h-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/moringa-powder.png"
              alt="Moringa leaves and moringa leaf powder in a bowl"
              className="w-full aspect-[4/3] object-cover object-right lg:aspect-auto lg:h-full"
            />
            <div className="absolute bottom-0 left-0 right-0 h-14 bg-gradient-to-t from-white to-transparent pointer-events-none" />
          </div>

          {/* For Bulk Buyers */}
          <div id="bulk" className="lg:flex lg:flex-col lg:justify-center">
            <h2 className="text-[1.8rem] font-bold text-brand-deep mb-5">For Bulk Buyers</h2>
            <ul className="flex flex-col gap-[14px] mb-[26px]">
              {bulkPoints.map((t) => (
                <li key={t} className="flex items-center gap-3 text-base text-[#27313B]">
                  <CheckCircle size={20} className="text-brand-accent shrink-0" /> {t}
                </li>
              ))}
            </ul>
            <p className="text-sm text-gray-500 mt-[14px]">Samples available on request.</p>
          </div>
        </div>
      </section>

      {/* ============ WHY US ============ */}
      <section className="bg-white py-[70px]">
        <div className="mx-auto max-w-[1360px] px-5">
          <SectionHeading title="Why Us?" />
          <div className="flex flex-wrap justify-center gap-[18px]">
            {whyCards.map(({ Icon, title, desc }) => (
              <div
                key={title}
                className="bg-brand-cream border border-brand-deep/[0.06] rounded-[14px] p-[44px_18px] text-center transition hover:-translate-y-1 hover:shadow-md flex flex-col w-full sm:w-[calc(50%-9px)] lg:w-[calc(33.333%-12px)] xl:w-[calc(25%-14px)]"
              >
                <div className="text-brand-deep flex justify-center mb-[22px]">
                  <Icon size={52} />
                </div>
                <h3 className="text-base font-semibold text-brand-deep mb-[12px] leading-tight">{title}</h3>
                <p className="text-sm text-gray-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ QUALITY ASSURANCE ============ */}
      <section id="quality" className="py-16 text-white bg-gradient-to-br from-brand-band to-[#0f3d20]">
        <div className="mx-auto max-w-[1200px] px-5 grid grid-cols-1 lg:grid-cols-[0.9fr_1.4fr] gap-12 items-center">
          <div>
            <h2 className="text-white text-[2.1rem] font-bold inline-block">Quality Assurance</h2>
            <div className="w-[60px] h-[3px] bg-white rounded-full mt-3 mb-5" />
            <p className="text-white/85 max-w-[24rem]">
              We buy only from manufacturers whose licences we verify, and we check the lab report before every
              dispatch.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-[18px]">
            {qaItems.map(({ Icon, label }) => (
              <div key={label} className="text-center">
                <div className="w-16 h-16 rounded-full border-[1.5px] border-white/35 flex items-center justify-center mx-auto mb-3 text-white">
                  <Icon size={30} />
                </div>
                <span className="block text-sm font-medium text-white leading-snug">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ OUR MORINGA PRODUCTS ============ */}
      <section id="products" className="bg-white pt-10 pb-[70px]">
        <div className="mx-auto max-w-[1200px] px-5">
          <div className="text-center mb-10">
            <h2 className="text-[2.3rem] font-bold text-brand-deep">Our Moringa Products</h2>
            <div className="w-[60px] h-[3px] rounded-full mx-auto mt-3 bg-brand-light" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[28px]">
            {productCards.map((p) => (
              <Link
                key={p.title}
                href={p.href}
                className="group block bg-white border border-[#E6E8E0] rounded-[18px] overflow-hidden shadow-sm transition hover:-translate-y-[6px] hover:shadow-2xl"
              >
                <div className="aspect-square overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.img}
                    alt={p.alt}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-semibold text-brand-deep mb-2">{p.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{p.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
