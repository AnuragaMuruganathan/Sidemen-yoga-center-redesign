"use client";

import { useEffect } from "react";

/** Publishes the footer's height as --footer-h so the last section can fill the rest of the screen. */
export default function FooterHeight() {
  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const root = document.documentElement;
    const observer = new ResizeObserver(([entry]) => {
      root.style.setProperty("--footer-h", `${Math.floor(entry.borderBoxSize[0].blockSize)}px`);
    });
    observer.observe(footer);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--footer-h");
    };
  }, []);

  return null;
}
