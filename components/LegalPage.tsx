import PageHero from "./PageHero";

export default function LegalPage({
  title,
  subtitle,
  sections,
}: {
  title: string;
  subtitle: string;
  sections: { heading: string; text: string }[];
}) {
  return (
    <>
      <PageHero eyebrow="Policies" title={title} subtitle={subtitle} />
      <section className="bg-white py-[70px]">
        <div className="mx-auto max-w-[800px] px-5 space-y-8">
          {sections.map((s) => (
            <div key={s.heading}>
              <h2 className="text-2xl font-bold text-brand-deep">{s.heading}</h2>
              <p className="mt-2 text-gray-500 leading-relaxed">{s.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
