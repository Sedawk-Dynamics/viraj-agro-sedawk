import Reveal from "./Reveal";
import { Package } from "./Icons";
import { packaging } from "@/lib/products";

export default function PackagingGrid() {
  return (
    <section className="bg-brand-cream py-[70px]">
      <div className="mx-auto max-w-[1200px] px-5">
        <div className="text-center mb-12">
          <Reveal><span className="inline-block px-4 py-1.5 rounded-full bg-brand-accent/10 text-brand-deep text-sm font-medium">Packaging</span></Reveal>
          <Reveal delay={80}><h2 className="mt-4 text-4xl md:text-5xl font-bold text-brand-deep">Packing Options</h2></Reveal>
          <Reveal delay={140}><p className="mt-3 text-gray-500 max-w-2xl mx-auto">Packing and labelling are agreed with the buyer before production.</p></Reveal>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {packaging.map((item, i) => (
            <Reveal key={item.title} delay={i * 100}>
              <div className="h-full bg-white rounded-2xl p-6 transition hover:-translate-y-1 hover:shadow-xl">
                <div className="w-12 h-12 rounded-xl bg-brand-accent/10 text-brand-deep flex items-center justify-center mb-4">
                  <Package size={22} />
                </div>
                <h3 className="font-semibold text-brand-deep mb-2">{item.title}</h3>
                <p className="text-base text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
