import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { contact, nav } from "@/lib/site";
import FooterHeight from "./FooterHeight";
import { FacebookIcon, InstagramIcon, TripadvisorIcon, WhatsAppIcon } from "./icons";

const socials = [
  { label: "Instagram", href: contact.instagram, Icon: InstagramIcon },
  { label: "Facebook", href: contact.facebook, Icon: FacebookIcon },
  { label: "Tripadvisor", href: contact.tripadvisor, Icon: TripadvisorIcon },
];

const link = "inline-flex min-h-11 items-center gap-3 transition-colors hover:text-gold lg:min-h-9";

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-olive text-white">
      <FooterHeight />
      {/* Cream edge from the contact section with a sage band and gold line. */}
      <svg viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-x-0 top-0 h-14 w-full sm:h-20">
        <path d="M0 0V46C200 6 420 14 640 62 860 106 1100 96 1440 34V0Z" className="fill-sage" />
        <path d="M0 0V38C200-2 420 6 640 52 860 94 1100 86 1440 24V0Z" className="fill-cream" />
        <path d="M0 46C200 6 420 14 640 62 860 106 1100 96 1440 34" fill="none" className="stroke-gold" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </svg>

      <div className="relative mx-auto max-w-[1440px] px-4 pt-20 sm:px-6 sm:pt-24">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] lg:gap-12">
          <div className="md:col-span-2 lg:col-span-1">
            <Link href="/#top" className="inline-flex items-center gap-3">
              <Image src="/images/logo-mark.webp" alt="" width={260} height={232} className="h-14 w-auto shrink-0 sm:h-16" />
              <span className="font-heading text-2xl leading-tight font-bold sm:text-[28px]">Sidemen Yoga Center</span>
            </Link>
            <p className="mt-3 max-w-md leading-relaxed text-white/90">
              A peaceful yoga retreat in the Sidemen Valley, among rice terraces, forest and mountain views.
            </p>
            <div className="mt-4 flex gap-3">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-11 place-items-center rounded-full border border-white/35 transition-colors hover:border-gold hover:text-gold"
                >
                  <Icon className="size-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-bold text-gold">Explore</h2>
            <ul className="mt-2 grid grid-cols-2 gap-x-6">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={link}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:max-w-sm 2xl:max-w-none">
            <h2 className="font-heading text-2xl font-bold text-gold">Get in Touch</h2>
            <ul className="mt-2">
              <li>
                <a href={contact.maps} target="_blank" rel="noopener noreferrer" className={`${link} items-start py-2 lg:py-1.5`}>
                  <MapPin className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden="true" />
                  {contact.address}
                </a>
              </li>
              <li>
                <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className={link}>
                  <WhatsAppIcon className="size-5 shrink-0 text-gold" /> WhatsApp {contact.phone}
                </a>
              </li>
              <li>
                <a href={contact.phoneHref} className={link}>
                  <Phone className="size-5 shrink-0 text-gold" aria-hidden="true" /> Call {contact.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className={`${link} break-all`}>
                  <Mail className="size-5 shrink-0 text-gold" aria-hidden="true" /> {contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom/right padding keeps the floating WhatsApp button off the links until the viewport is wide enough to clear it. */}
        <div className="mt-8 flex flex-col gap-2 border-t border-gold/40 pt-3 pb-24 text-sm text-white/85 md:flex-row md:items-center md:justify-between md:pr-20 md:pb-3 2xl:pr-0">
          <p>©{new Date().getFullYear()} Sidemenyogacenter.com · Managed by Agata Hospitality Management</p>
          <ul className="flex flex-wrap gap-x-6">
            <li>
              <Link href="/privacy-policy" className="inline-flex min-h-11 items-center hover:text-gold">Privacy Policy</Link>
            </li>
            <li>
              <a href="https://baliwebs.com" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-gold">
                Website by Baliwebs.com
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
