"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { info } from "@/data/info";

export default function Services() {
  const items = info.services;
  const [active, setActive] = useState(0);

  return (
    <section className="bg-soft py-20">
      <div className="mx-auto max-w-7xl px-4">
        {/* Heading */}
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">Services</p>
          <h2 className="mt-2 text-3xl font-bold md:text-4xl">Our Core Services</h2>
        </div>

        {/* Tab buttons */}
        <div role="tablist" aria-label="Our core services" className="mt-10 flex flex-wrap justify-center gap-3">
          {items.map((s, i) => (
            <button
              key={s.title}
              role="tab"
              id={`home-tab-${i}`}
              aria-selected={active === i}
              aria-controls={`home-panel-${i}`}
              onClick={() => setActive(i)}
              className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
                active === i
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-slate-300 bg-white text-slate-700 hover:border-blue-600 hover:text-blue-600"
              }`}
            >
              {s.title}
            </button>
          ))}
        </div>

        {/* Panels: all stay in the HTML (good for SEO), only one is visible */}
        <div className="mt-12">
          {items.map((s, i) => (
            <div
              key={s.title}
              role="tabpanel"
              id={`home-panel-${i}`}
              aria-labelledby={`home-tab-${i}`}
              hidden={active !== i}
              className="grid items-center gap-10 md:grid-cols-2"
            >
              <Image
                src={s.image}
                alt={s.title}
                width={640}
                height={440}
                className="w-full rounded-2xl object-cover"
              />
              <div>
                <h3 className="text-2xl font-bold md:text-3xl">{s.title}</h3>
                <p className="mt-4 text-slate-600">{s.text}</p>
                <Link
                  href="/contact"
                  className="mt-6 inline-block rounded-full bg-blue-600 px-8 py-3 font-semibold text-white hover:bg-blue-700"
                >
                  Contact us
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}