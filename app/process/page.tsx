import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { ArrowRight, WhatsApp } from "@/components/Icons";
import { pageMetadata } from "@/lib/metadata";
import { WHATSAPP_HREF } from "@/lib/site";

export const metadata = pageMetadata({
  title: "From Order to Export",
  description: "How an order works with Viraj Agro Naturals, from supplier verification to shipping.",
  path: "/process",
});

const steps = [
  {
    n: 1,
    title: "Supplier Verification",
    desc: "We shortlist manufacturers and check their FSSAI licence and certificates before ordering.",
    img: "/images/moringa-powder.png",
    alt: "Moringa leaves and moringa leaf powder in a bowl",
  },
  {
    n: 2,
    title: "Specification and Sample",
    desc: "We agree the specification with you and send a sample before the bulk order.",
    img: "/images/moringa-powder.jpg",
    alt: "Moringa leaf powder in a bowl",
  },
  {
    n: 3,
    title: "Production",
    desc: "The manufacturer processes and packs to the agreed specification.",
    img: "/images/Moringa%20Dried%20Leaves.jpg",
    alt: "Dried moringa leaves in a bowl",
  },
  {
    n: 4,
    title: "Testing and Check",
    desc: "We check the lab report before dispatch. Third-party inspection on request.",
    img: "/images/Moringa%20Tea%20Cut.jpg",
    alt: "Moringa tea cut with a cup of tea",
  },
  {
    n: 5,
    title: "Documents and Shipping",
    desc: "We prepare invoice, packing list, certificate of origin, phytosanitary certificate and lab report, and arrange shipping with freight partners.",
    img: "/images/global-shipping.jpg",
    alt: "Shipping containers at a port",
  },
];

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Process"
        title="From Order to"
        highlight="Export"
        subtitle="How an order works with Viraj Agro Naturals, from supplier verification to shipping."
      >
        <Link href="/contact" className="btn-white">Request a Quote <ArrowRight size={18} /></Link>
        <a href={WHATSAPP_HREF} className="btn-ghost-light"><WhatsApp size={18} /> WhatsApp Us</a>
      </PageHero>

      {/* Steps — alternating left/right */}
      <section className="bg-white py-[80px]">
        <div className="mx-auto max-w-[1100px] px-5 flex flex-col gap-[80px]">
          {steps.map((step, i) => {
            const isEven = i % 2 === 1;
            return (
              <Reveal key={step.n} delay={60}>
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-center ${isEven ? "lg:[direction:rtl]" : ""}`}>
                  {/* Image */}
                  <div className={isEven ? "[direction:ltr]" : ""}>
                    <div className="relative rounded-2xl overflow-hidden shadow-[0_20px_50px_-12px_rgba(20,83,45,0.2)] aspect-[4/3]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={step.img} alt={step.alt} className="w-full h-full object-cover" />
                      <div className="absolute top-4 left-4 w-12 h-12 rounded-full bg-brand-deep text-white flex items-center justify-center text-xl font-extrabold shadow-lg">
                        {step.n}
                      </div>
                    </div>
                  </div>

                  {/* Text */}
                  <div className={isEven ? "[direction:ltr]" : ""}>
                    <span className="inline-block px-3 py-1 rounded-full bg-brand-accent/10 text-brand-deep text-xs font-semibold mb-4">
                      Step {step.n} of {steps.length}
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-brand-deep mb-5">{step.title}</h2>
                    <p className="text-gray-500 leading-relaxed text-[1.05rem]">{step.desc}</p>

                    {/* Connector line (not on last step) */}
                    {i < steps.length - 1 && (
                      <div className="hidden lg:flex items-center gap-3 mt-8 text-brand-accent">
                        <div className="h-[2px] w-10 bg-brand-accent/40 rounded-full" />
                        <span className="text-sm font-medium text-gray-400">Next: {steps[i + 1].title}</span>
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-cream py-[70px]">
        <div className="mx-auto max-w-[1100px] px-5">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-accent to-brand-deep text-white text-center px-6 py-14 md:py-16">
              <div className="pointer-events-none absolute -top-16 -right-10 w-72 h-72 rounded-full bg-white/10 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-16 -left-10 w-72 h-72 rounded-full bg-white/10 blur-3xl" />
              <div className="relative">
                <h2 className="text-3xl md:text-4xl font-bold max-w-3xl mx-auto">Ready to Source Moringa?</h2>
                <p className="mt-4 text-white/85 max-w-2xl mx-auto">Send us your specification and quantity. Samples are available on request.</p>
                <div className="mt-8 flex flex-wrap gap-4 justify-center">
                  <Link href="/contact" className="btn-white">Get in Touch <ArrowRight size={18} /></Link>
                  <Link href="/products" className="btn-ghost-light">View Products <ArrowRight size={18} /></Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
