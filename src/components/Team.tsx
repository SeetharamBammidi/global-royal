import Image from "next/image";
import { info } from "@/data/info";

export default function Team() {
  const intro = info.teamIntro;

  return (
    <section className="bg-soft py-20">
      <div className="mx-auto max-w-7xl px-4">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">{intro.eyebrow}</p>
          <h2 className="mt-2 text-3xl font-bold md:text-4xl">{intro.title}</h2>
          <p className="mt-3 text-slate-600">{intro.subtitle}</p>
        </div>

        {/* Cards: role as heading, name below */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {info.team.map((m, i) => (
            <div
              key={i}
              className="rounded-xl border-b-4 border-transparent bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:border-blue-600 hover:shadow-md"
            >
              {m.image && (
                <Image
                  src={m.image}
                  alt={`${m.role} – ${m.name}`}
                  width={160}
                  height={160}
                  className="mx-auto mb-4 h-28 w-28 rounded-full object-cover"
                />
              )}
              <h3 className="text-lg font-semibold text-slate-900">{m.role}</h3>
              <p className="mt-1 text-slate-600">{m.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}