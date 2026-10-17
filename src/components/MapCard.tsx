"use client";

import { useState } from "react";
import { ExternalLink, MapPin } from "lucide-react";
import { contact } from "@/lib/site";

/** Google Maps loads only on request, so its ~1 MB of scripts stays off the first visit. */
export default function MapCard() {
  const [show, setShow] = useState(false);

  return (
    <div className="relative min-h-[280px] overflow-hidden rounded-2xl bg-sage-soft ring-1 ring-olive/10 lg:min-h-full">
      {show ? (
        <iframe
          title="Map to Sidemen Yoga Center"
          src={contact.mapEmbed}
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 size-full border-0"
        />
      ) : (
        <div className="absolute inset-0 grid place-content-center gap-4 p-6 text-center">
          <MapPin className="mx-auto size-10 text-olive" strokeWidth={1.5} aria-hidden="true" />
          <p className="font-heading text-2xl font-bold text-olive">Sidemen Valley, Bali</p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setShow(true)}
              className="inline-flex min-h-11 items-center rounded-md bg-olive px-5 text-sm font-semibold text-white transition-colors hover:bg-sage"
            >
              Show Map
            </button>
            <a
              href={contact.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-olive px-5 text-sm font-semibold text-olive transition-colors hover:bg-olive hover:text-white"
            >
              Open in Google Maps <ExternalLink className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
