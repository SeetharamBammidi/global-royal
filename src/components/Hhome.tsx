import Link from "next/link";
import { info } from "@/data/info";

export default function Hero() {
  const h = info.hero;

  return (
    <section className="relative bg-slate-900 text-white">
      <div className="absolute inset-0 bg-[url('/images/image1.jpeg')] bg-cover bg-center opacity-40" />

      <div className="relative mx-auto flex min-h-[560px] max-w-7xl flex-col justify-between gap-16 px-4 pb-10 pt-20 md:min-h-[640px] md:pt-28">
        {/* TOP: main text */}
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-300">{h.eyebrow}</p>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">{h.title}</h1>
          <p className="mt-6 max-w-xl text-lg text-slate-200">{h.text}</p>
          <Link
            href="#about"
            className="mt-8 inline-block rounded-full bg-blue-600 px-8 py-3 font-semibold hover:bg-blue-700"
          >
            {h.cta}
          </Link>
        </div>

        {/* BOTTOM: 3 small cards in one horizontal row */}
        <div className="grid gap-3 md:grid-cols-3">
          {h.features.map((f, i) => (
            <div key={f.title} className="flex items-start gap-3 rounded-lg bg-white/10 p-3 backdrop-blur">
              <span className="text-3xl font-bold leading-none text-blue-300/80">{i + 1}</span>
              <div>
                <h2 className="text-sm font-semibold md:text-base">{f.title}</h2>
                <p className="mt-1 text-xs text-slate-200 md:text-sm">{f.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}