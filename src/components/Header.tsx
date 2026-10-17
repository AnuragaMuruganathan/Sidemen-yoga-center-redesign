"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { contact, nav } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);

  // While the mobile menu is open: Escape closes it and the page behind doesn't scroll.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="relative z-50 bg-white">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/#top" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <Image src="/images/logo.webp" alt="" width={44} height={44} className="size-11 rounded-full" priority />
          <span className="font-heading text-2xl leading-none font-bold text-olive">Sidemen Yoga Center</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="py-2 text-[15px] font-semibold text-olive transition-colors hover:text-sage"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-md bg-olive px-5 text-[15px] font-semibold text-white transition-colors hover:bg-sage"
          >
            Book Now
          </a>
        </nav>

        <button
          type="button"
          className="grid size-11 place-items-center rounded-md text-olive lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <>
          <button
            type="button"
            aria-label="Close menu"
            tabIndex={-1}
            onClick={() => setOpen(false)}
            className="fixed inset-0 top-16 bg-black/40 lg:hidden"
          />
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            className="absolute inset-x-0 top-full border-t border-black/5 bg-white px-4 pb-4 shadow-lg shadow-black/10 lg:hidden"
          >
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block border-b border-black/5 py-3.5 text-base font-semibold text-olive"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex min-h-12 items-center justify-center rounded-md bg-olive text-base font-semibold text-white"
            >
              Book Now
            </a>
          </nav>
        </>
      )}
    </header>
  );
}
