"use client";

import { useEffect, useState } from "react";
import { Quote } from "lucide-react";
import { testimonials } from "@/lib/site";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const count = testimonials.length;

  useEffect(() => {
    if (hovered || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), 7000);
    return () => clearInterval(id);
  }, [hovered, count]);

  return (
    <div
      className="mt-6"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-roledescription="carousel"
    >
      <Quote className="mx-auto size-9 text-gold" aria-hidden="true" />
      {/* All reviews share one cell sized to the longest; shorter ones sit centred in it. */}
      <div className="mt-3 grid">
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
    </div>
  );
}
