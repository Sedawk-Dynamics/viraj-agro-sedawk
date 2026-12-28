import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import StatsBand from "@/components/StatsBand";
import { CheckCircle, Target, Eye, Heart, Mail, Phone, ArrowRight, Linkedin } from "@/components/Icons";
import { pageMetadata } from "@/lib/metadata";
import { coFounder, founder, LAB_REPORT_EVERY_BATCH, MOQ_KG, PHONE, PHONE_HREF, registrations } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Viraj Agro Naturals connects global buyers with verified Indian moringa manufacturers and handles specification, testing, documents and shipping.",
  path: "/about",
});

const stats = [
  { value: "2025", label: "Established" },
  { value: "Kanpur, India", label: "Based in" },
  ...(MOQ_KG ? [{ value: `${MOQ_KG} kg`, label: "MOQ" }] : []),
  { value: "24 hours", label: "Reply within" },
];

const mvv = [
  {
    Icon: Target,
    title: "Our Mission",
    desc: "To supply Indian moringa products to global buyers with consistent quality, clear documentation and reliable delivery.",
  },
  {
    Icon: Eye,
    title: "Our Vision",
    desc: "To build long-term supply relationships with importers and brands.",
  },
  {
    Icon: Heart,
    title: "Our Values",
    desc: "Honesty in every transaction. Quality checks before dispatch. Respect for farmers and suppliers.",
  },
];

const quality = [
  { title: "Verified Supplier Sourcing", desc: "We check each manufacturer's licences and certificates." },
  ...(LAB_REPORT_EVERY_BATCH ? [{ title: "Lab Testing", desc: "Lab report from an accredited laboratory for each batch." }] : []),
  { title: "Batch Records", desc: "Batch number and production date recorded for every order." },
  { title: "Documents", desc: "Prepared as per destination country requirements." },
  { title: "Food-Grade Packing", desc: "Packaging suitable for international transit." },
  { title: "Supplier Review", desc: "Suppliers are reviewed after every order." },
];

const team = [founder, coFounder];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Viraj Agro Naturals"
        title="Moringa Sourcing and Export for"
        highlight="Global Markets"
        subtitle="We connect global buyers with verified Indian moringa manufacturers. We handle specification, testing, documents and shipping."
      />

      <StatsBand stats={stats} />

      {/* Company story */}
      <section className="bg-white py-[70px]">
        <div className="mx-auto max-w-[1200px] px-5 grid lg:grid-cols-2 gap-12 items-center">
          <Reveal from="right" className="relative">
            <div className="rounded-2xl overflow-hidden shadow-[0_25px_50px_-12px_rgba(20,83,45,0.25)] aspect-[4/3]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/moringa-powder.jpg" alt="Moringa leaf powder in a bowl" className="w-full h-full object-cover" />
            </div>
            <div className="hidden md:block absolute -bottom-7 -right-5 bg-brand-accent text-white px-6 py-5 rounded-2xl shadow-xl">
              <p className="text-sm text-white/85">Established</p>
              <p className="text-3xl font-extrabold">2025</p>
            </div>
          </Reveal>

          <div>
            <Reveal><span className="inline-block px-4 py-1.5 rounded-full bg-brand-accent/10 text-brand-deep text-sm font-medium">Our Story</span></Reveal>
            <Reveal delay={80}><h2 className="mt-4 text-4xl md:text-5xl font-bold text-brand-deep leading-tight">Who We Are</h2></Reveal>
            <Reveal delay={140}><p className="mt-5 text-gray-500 text-lg leading-relaxed">Viraj Agro Naturals Private Limited is an Indian export trading company for moringa products. We do not manufacture. We source from manufacturers whose licences and certificates we verify.</p></Reveal>
            <Reveal delay={200}><p className="mt-4 text-gray-500 text-lg leading-relaxed">Registered office: Kanpur, Uttar Pradesh. We agree the specification with each buyer, arrange testing, and handle export documentation and shipping.</p></Reveal>
            <Reveal delay={260}><p className="mt-4 text-gray-500 text-lg leading-relaxed">Each order is supported by export documentation{LAB_REPORT_EVERY_BATCH && " and a lab report from an accredited laboratory"}.</p></Reveal>
            {registrations.length > 0 && (
              <Reveal delay={320}>
                <div className="mt-7 rounded-2xl bg-brand-cream p-6">
                  <h3 className="font-bold text-brand-deep mb-3">Company Registrations</h3>
                  <ul className="space-y-1.5 text-gray-500">
                    {registrations.map((r) => (
                      <li key={r.label}>{r.label}: <span className="font-semibold text-brand-deep">{r.value}</span></li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="bg-brand-cream py-[70px]">
        <div className="mx-auto max-w-[1200px] px-5">
          <div className="text-center mb-12">
            <Reveal><span className="inline-block px-4 py-1.5 rounded-full bg-brand-accent/10 text-brand-deep text-sm font-medium">What Drives Us</span></Reveal>
            <Reveal delay={80}><h2 className="mt-4 text-4xl md:text-5xl font-bold text-brand-deep">Mission, Vision &amp; Values</h2></Reveal>
          </div>
          <div className="grid md:grid-cols-3 gap-7">
            {mvv.map(({ Icon, title, desc }, i) => (
              <Reveal key={title} delay={i * 110}>
                <div className="h-full bg-white rounded-2xl p-8 transition hover:-translate-y-1.5 hover:shadow-xl">
                  <div className="w-16 h-16 rounded-2xl bg-brand-deep text-white flex items-center justify-center mb-6">
                    <Icon size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-brand-deep mb-3">{title}</h3>
                  <p className="text-gray-500 text-lg leading-relaxed">{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Quality */}
      <section className="bg-white py-[70px]">
        <div className="mx-auto max-w-[1200px] px-5">
          <div className="text-center mb-12">
            <Reveal><span className="inline-block px-4 py-1.5 rounded-full bg-brand-accent/10 text-brand-deep text-sm font-medium">Quality Assurance</span></Reveal>
            <Reveal delay={80}><h2 className="mt-4 text-4xl md:text-5xl font-bold text-brand-deep">How We Manage Quality</h2></Reveal>
          </div>
          <div className="flex flex-wrap justify-center gap-7">
            {quality.map((q, i) => (
              <Reveal key={q.title} delay={(i % 3) * 110} className="w-full md:w-[calc(33.333%-19px)]">
                <div className="h-full bg-brand-cream rounded-xl p-6">
                  <CheckCircle size={32} className="text-brand-accent mb-4" />
                  <h3 className="font-semibold text-brand-deep mb-2">{q.title}</h3>
                  <p className="text-base text-gray-500">{q.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-gradient-to-br from-brand-band to-[#0f3d20] text-white py-[70px]">
        <div className="mx-auto max-w-[1200px] px-5">
          <div className="text-center mb-12">
            <Reveal><span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white text-sm font-medium">Leadership</span></Reveal>
            <Reveal delay={80}><h2 className="mt-4 text-4xl md:text-5xl font-bold text-white">Meet Our Team</h2></Reveal>
          </div>
          <div className="grid md:grid-cols-2 gap-7 max-w-4xl mx-auto">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={i * 120}>
                <div className="h-full bg-white/10 backdrop-blur rounded-2xl p-8 transition hover:bg-white/[0.16]">
                  {m.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={m.photo} alt={m.name} className="w-20 h-20 rounded-full object-cover mb-6" />
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-brand-accent flex items-center justify-center text-2xl font-extrabold mb-6">{m.name[0]}</div>
                  )}
                  <h3 className="text-xl font-bold">{m.name}</h3>
                  <p className="text-brand-cream font-medium">{m.role}</p>
                  {m.experience && <p className="mt-4 text-sm text-white/75 leading-relaxed">{m.experience}</p>}
                  <a href={`mailto:${m.email}`} className="mt-4 inline-flex items-center gap-2 text-sm text-white/85 hover:text-white">
                    <Mail size={16} /> {m.email}
                  </a>
                  {m.linkedin && (
                    <a href={m.linkedin} target="_blank" rel="noopener noreferrer" className="mt-2 flex items-center gap-2 text-sm text-white/85 hover:text-white">
                      <Linkedin size={16} /> LinkedIn
                    </a>
                  )}
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <div className="mt-12 text-center">
              <p className="text-white/80 text-lg mb-6">Interested in working with us? Get in touch today.</p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link href="/contact" className="btn-white">
                  Contact Us <ArrowRight size={18} />
                </Link>
                <a href={PHONE_HREF} className="btn-ghost-light">
                  <Phone size={18} /> {PHONE}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
