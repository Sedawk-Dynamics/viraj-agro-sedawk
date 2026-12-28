import Reveal from "./Reveal";

export type Stat = { value: string; label: string };

export default function StatsBand({ stats }: { stats: Stat[] }) {
  return (
    <section className="bg-brand-deep text-white">
      <div className="mx-auto max-w-[1200px] px-5 py-12 flex flex-wrap justify-center gap-x-20 gap-y-8">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 90} className="text-center">
            <div className="text-3xl lg:text-4xl font-extrabold text-brand-cream">{s.value}</div>
            <div className="mt-2 text-sm text-white/75">{s.label}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
