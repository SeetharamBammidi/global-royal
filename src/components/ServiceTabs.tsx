"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { info } from "@/data/info";

export default function ServiceTabs() {
  const items = info.serviceDetails;
  const [active, setActive] = useState(items[0].slug);

  // open the tab named in the URL hash, e.g. /services#service-3
  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash.replace("#", "");
      if (items.some((i) => i.slug === h)) setActive(h);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [items]);

  const select = (slug: string) => {
    setActive(slug);
    history.replaceState(null, "", `#${slug}`);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-20">
      {/* Intro */}
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
          {info.serviceIntro.eyebrow}
        </p>
        <h2 className="mt-2 text-3xl font-bold md:text-4xl">{info.serviceIntro.title}</h2>
        <p className="mt-4 text-slate-600">{info.serviceIntro.text}</p>
      </div>

      {/* Desktop: [ content (image | text) ] [ tabs ] */}
      <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_280px]">
        {/* TABS (right on desktop, top on mobile) */}
        <div
          role="tablist"
          aria-orientation="vertical"
          aria-label="Services"
          className="flex gap-2 overflow-x-auto pb-2 lg:order-2 lg:sticky lg:top-24 lg:flex-col lg:self-start lg:overflow-visible lg:pb-0"
        >
          {items.map((s) => (
            <button
              key={s.slug}
              role="tab"
              id={`tab-${s.slug}`}
              aria-selected={active === s.slug}
              aria-controls={`panel-${s.slug}`}
              onClick={() => select(s.slug)}
              className={`shrink-0 whitespace-nowrap rounded-lg border-r-4 px-5 py-4 text-left font-semibold transition lg:whitespace-normal ${
                active === s.slug
                  ? "border-blue-600 bg-blue-600 text-white shadow"
                  : "border-transparent bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-blue-600"
              }`}
            >
              {s.title}
            </button>
          ))}
        </div>

        {/* CONTENT: image on the left, text beside it */}
        <div className="lg:order-1">
          {items.map((s) => (
            <div
              key={s.slug}
              role="tabpanel"
              id={`panel-${s.slug}`}
              aria-labelledby={`tab-${s.slug}`}
              hidden={active !== s.slug}
              className="grid items-start gap-8 md:grid-cols-2"
            >
              {/* 1. Image */}
              <Image
                src={s.image}
                alt={s.title}
                width={640}
                height={260}
                className="h-72 w-full rounded-2xl object-cover md:h-full md:min-h-[420px]"
              />

              {/* 2. Text */}
              <div>
                <h3 className="text-2xl font-bold md:text-3xl">{s.title}</h3>
                <p className="mt-3 text-slate-600">{s.intro}</p>
                {/* <ul className="mt-5 space-y-3">
                  {s.points.map((p) => (
                    <li key={p.title} className="flex gap-3 text-slate-600">
                      <span className="mt-1 text-blue-600">✔</span>
                      <span>
                        <strong className="text-slate-900">{p.title}</strong> – {p.text}
                      </span>
                    </li>
                  ))}
                </ul> */}
                {/* <p className="mt-5 text-slate-600">{s.outro}</p> */}
                <Link
                  href="/contact"
                  className="mt-6 inline-block rounded-full bg-blue-600 px-8 py-3 font-semibold text-white hover:bg-blue-700"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}