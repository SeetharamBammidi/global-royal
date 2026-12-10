import Image from "next/image";
import { info } from "@/data/info";

export default function Faq() {
  const intro = info.faqsIntro;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: info.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section className="bg-soft py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 lg:grid-cols-2">
        {/* LEFT: image */}
        <Image
          src={intro.image}
          alt={intro.title}
          width={640}
          height={640}
          className="h-72 w-full rounded-2xl object-cover md:h-[480px]"
        />

        {/* RIGHT: heading + accordion */}
        <div>
          
          <h2 className="mt-2 text-3xl font-bold md:text-4xl">{intro.title}</h2>
          <p className="mt-3 text-slate-600">{intro.subtitle}</p>

          <div className="mt-8 space-y-3">
            {info.faqs.map((f, i) => (
              // same "name" = only one item open at a time; first one open by default
              <details
                key={f.q}
                name="faq"
                open={i === 0}
                className="group rounded-lg bg-white shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold text-slate-900 group-open:text-blue-600 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  {/* plus turns into minus when open */}
                  <span className="relative h-4 w-4 shrink-0">
                    <span className="absolute left-0 top-1/2 h-0.5 w-4 -translate-y-1/2 bg-current" />
                    <span className="absolute left-1/2 top-0 h-4 w-0.5 -translate-x-1/2 bg-current transition-opacity group-open:opacity-0" />
                  </span>
                </summary>
                <p className="px-5 pb-5 text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}