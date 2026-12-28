import PageHero from "@/components/PageHero";
import { pageMetadata } from "@/lib/metadata";
import { MOQ_KG, PAYMENT_TERMS, SAMPLE_COST } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Frequently Asked Questions",
  description: "Answers on samples, Incoterms, export documents and private label for moringa orders.",
  path: "/faq",
});

// Questions without an answer yet are hidden until lib/site.ts is filled in.
const faqs = [
  { q: "What is the MOQ?", a: MOQ_KG && `${MOQ_KG} kg.` },
  { q: "Do you give samples?", a: `Yes, on request${SAMPLE_COST && `, ${SAMPLE_COST}`}.` },
  { q: "What are the payment terms?", a: PAYMENT_TERMS },
  { q: "Which Incoterms?", a: "FOB and CIF." },
  { q: "What documents are provided?", a: "Invoice, packing list, certificate of origin, phytosanitary certificate, lab report." },
  { q: "Do you offer private label?", a: "Yes, on request." },
].filter((f) => f.a);

export default function FaqPage() {
  return (
    <>
      <PageHero eyebrow="FAQ" title="Frequently Asked" highlight="Questions" subtitle="Common questions from buyers about orders, samples and documents." />
      <section className="bg-white py-[70px]">
        <dl className="mx-auto max-w-[800px] px-5 space-y-5">
          {faqs.map((f) => (
            <div key={f.q} className="bg-brand-cream rounded-2xl p-6">
              <dt className="text-lg font-bold text-brand-deep">{f.q}</dt>
              <dd className="mt-2 text-gray-500">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
