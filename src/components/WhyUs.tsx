import { info } from "@/data/info";

export default function WhyUs() {
  return (
    <section className="mx-auto grid max-w-7xl gap-6 px-4 py-20 sm:grid-cols-2 lg:grid-cols-4">
      {info.why.map((w) => (
        <div key={w.title} className="rounded-xl border p-6 shadow-sm transition hover:shadow-md">
          <h3 className="text-lg font-semibold">{w.title}</h3>
          <p className="mt-2 text-slate-600">{w.text}</p>
        </div>
      ))}
    </section>
  );
}