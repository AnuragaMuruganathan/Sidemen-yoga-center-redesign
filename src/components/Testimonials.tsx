"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/lib/site";

const roundBtn =
  "grid size-11 place-items-center rounded-full border border-white/40 text-white transition-colors hover:bg-white/15";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  // Announce changes only when the visitor moves the carousel, not on autoplay.
  const [manual, setManual] = useState(false);
  const count = testimonials.length;

  useEffect(() => {
    if (hovered || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), 7000);
    return () => clearInterval(id);
  }, [hovered, count]);

  const show = (i: number) => {
    setManual(true);
    setIndex((i + count) % count);
  };

  return (
    <div
      className="mt-6"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      aria-roledescription="carousel"
    >
      <Quote className="mx-auto size-9 text-gold" aria-hidden="true" />
      {/* All reviews share one cell sized to the longest; shorter ones sit centred in it. */}
      <div className="mt-3 grid" aria-live={manual ? "polite" : "off"}>
        {testimonials.map((t, i) => (
          <figure
            key={t.name}
            aria-hidden={i !== index}
            className={`col-start-1 row-start-1 self-center transition-opacity duration-500 ${
              i === index ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <blockquote className="text-lg leading-relaxed text-white sm:text-xl">{t.text}</blockquote>
            <figcaption className="mt-4 font-heading text-2xl text-gold">
              {t.name}
              <span className="sr-only">
                {" "}
                (review {i + 1} of {count})
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-center gap-2">
        <button type="button" onClick={() => show(index - 1)} aria-label="Previous review" className={roundBtn}>
          <ChevronLeft className="size-5" />
        </button>
        <div className="flex">
          {testimonials.map((r, i) => (
            <button
              key={r.name}
              type="button"
              onClick={() => show(i)}
              aria-label={`Show review by ${r.name}`}
              aria-current={i === index}
              className="grid size-11 place-items-center"
            >
              <span className={`block h-1.5 rounded-full transition-all duration-300 ${i === index ? "w-6 bg-gold" : "w-1.5 bg-white/50"}`} />
            </button>
          ))}
        </div>
        <button type="button" onClick={() => show(index + 1)} aria-label="Next review" className={roundBtn}>
          <ChevronRight className="size-5" />
        </button>
      </div>
    </div>
  );
}
