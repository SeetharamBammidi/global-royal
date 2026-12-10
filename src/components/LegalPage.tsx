import PageBanner from "@/components/PageBanner";

type Section = { heading: string; body: string[] };

export default function LegalPage({ title, updated, intro, sections }: {
  title: string; updated: string; intro: string; sections: Section[];
}) {
  return (
    <>
      <PageBanner title={title} />
      <article className="mx-auto max-w-3xl px-4 py-16">
        <p className="text-sm text-slate-500">Last updated: {updated}</p>
        <p className="mt-4 text-slate-600">{intro}</p>
        {sections.map((s, i) => (
          <section key={s.heading} className="mt-10">
            <h2 className="text-2xl font-semibold text-slate-900">{i + 1}. {s.heading}</h2>
            <div className="mt-3 space-y-3 text-slate-600">
              {s.body.map((p, j) => <p key={j}>{p}</p>)}
            </div>
          </section>
        ))}
      </article>
    </>
  );
}