"use client";

import { useEffect, useState } from "react";
import { getImageProps } from "next/image";
import { Pause, Play } from "lucide-react";
import { heroSlides } from "@/lib/site";

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  // Only mount slides up to the next one, so later photos download when they're about to show.
  const [mounted, setMounted] = useState(Math.min(2, heroSlides.length));
  const [paused, setPaused] = useState(false);
  const count = heroSlides.length;

  useEffect(() => {
    if (paused || count < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), 6000);
    return () => clearInterval(id);
  }, [paused, count]);

  useEffect(() => {
    setMounted((m) => Math.max(m, Math.min(count, index + 2)));
  }, [index, count]);

  return (
    <>
      <div className="absolute inset-0" aria-hidden="true">
        {heroSlides.slice(0, mounted).map((slide, i) => {
          // Phones get a smaller crop; the first slide loads eagerly as the likely LCP image.
          const { props } = getImageProps({
            src: slide.src,
            alt: "",
            fill: true,
            sizes: "100vw",
            loading: i === 0 ? "eager" : "lazy",
            fetchPriority: i === 0 ? "high" : "auto",
            className: `object-cover ${slide.position} transition-opacity duration-[1500ms] ease-in-out ${
              i === index ? "opacity-100" : "opacity-0"
            }`,
          });
          return (
            <picture key={slide.src}>
              <source media="(max-width: 640px)" srcSet={slide.small} />
              <img {...props} alt="" />
            </picture>
          );
        })}
      </div>
      {count > 1 && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play background slideshow" : "Pause background slideshow"}
          className="absolute top-4 right-4 z-10 grid size-11 place-items-center rounded-full bg-black/30 text-white backdrop-blur transition-colors hover:bg-black/50"
        >
          {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
        </button>
      )}
    </>
  );
}
