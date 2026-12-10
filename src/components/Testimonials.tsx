"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { info } from "@/data/info";

const AUTO_SCROLL_MS = 4000; // time between slides

export default function Testimonials() {
  const intro = info.testimonialsIntro;
  const items = info.testimonials;
  const track = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);
  const [paused, setPaused] = useState(false);

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setPages(Math.max(1, Math.round(el.scrollWidth / el.clientWidth)));
    setPage(Math.round(el.scrollLeft / el.clientWidth));
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const goTo = useCallback(
    (p: number) => {
      const el = track.current;
      if (!el) return;
      const next = ((p % pages) + pages) % pages; // loops back to the start
      el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
    },
    [pages]
  );

  // Auto scroll
  useEffect(() => {
    if (paused || pages <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => goTo(page + 1), AUTO_SCROLL_MS);
    return () => clearInterval(id);
  }, [page, pages, paused, goTo]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-20">
      {/* Heading */}
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-bold md:text-4xl">{intro.title}</h2>
        <p className="mt-3 text-slate-600">{intro.subtitle}</p>
      </div>

      {/* Slider (pauses while hovering, touching or focusing) */}
      <div
        className="relative mt-12"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div
          ref={track}
          onScroll={measure}
          className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((t, i) => (
            <div key={i} className="w-full shrink-0 snap-start p-3 md:w-1/2">
              <figure className="flex h-full flex-col items-center rounded-xl border bg-white p-8 text-center shadow-sm">
                {/* 1. Text */}
                <blockquote className="flex-1 text-slate-600">“{t.text}”</blockquote>

                {/* 2. Client image */}
                {/* <Image
                  src={t.image}
                  alt={t.name}
                  width={80}
                  height={80}
                  className="mt-6 h-20 w-20 rounded-full object-cover"
                /> */}

                {/* 3. Client name (and role) */}
                <figcaption className="mt-3">
                  <strong className="block text-lg text-slate-900">{t.name}</strong>
                  {/* <span className="text-sm text-slate-500">{t.role}</span> */}
                </figcaption>
              </figure>
            </div>
          ))}
        </div>

        {/* Arrows */}
        {pages > 1 && (
          <>
            <button
              aria-label="Previous testimonials"
              onClick={() => goTo(page - 1)}
              className="absolute -left-2 top-1/2 hidden h-10 w-10 -translate-y-1/2 rounded-full bg-white text-xl shadow hover:text-blue-600 lg:block"
            >
              ‹
            </button>
            <button
              aria-label="Next testimonials"
              onClick={() => goTo(page + 1)}
              className="absolute -right-2 top-1/2 hidden h-10 w-10 -translate-y-1/2 rounded-full bg-white text-xl shadow hover:text-blue-600 lg:block"
            >
              ›
            </button>
          </>
        )}
      </div>

      {/* Dots */}
      {pages > 1 && (
        <div className="mt-6 flex justify-center gap-2">
          {Array.from({ length: pages }).map((_, i) => (
            <button
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => goTo(i)}
              className={`h-2.5 rounded-full transition-all ${
                page === i ? "w-6 bg-blue-600" : "w-2.5 bg-slate-300"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}