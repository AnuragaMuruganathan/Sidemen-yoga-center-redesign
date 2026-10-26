import Image from "next/image";
import { ArrowRight, BedDouble, Check, Clock, Flower2, Leaf, Mail, MapPin, Mountain, Phone, Sparkles, Users } from "lucide-react";
import HeroSlider from "@/components/HeroSlider";
import MapCard from "@/components/MapCard";
import Testimonials from "@/components/Testimonials";
import { WhatsAppIcon } from "@/components/icons";
import {
  accessBarsBenefits,
  classes,
  contact,
  distances,
  retreatSchedule,
  teachers,
  wa,
} from "@/lib/site";

const btn =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-6 py-3 text-sm font-semibold transition-colors duration-200";
const btnPrimary = `${btn} bg-olive text-white hover:bg-sage`;
const btnGold = `${btn} bg-gold text-olive-deep hover:bg-white`;
const btnGhost = `${btn} border border-white/70 text-white hover:bg-white hover:text-olive`;
const btnOutline = `${btn} border border-olive text-olive hover:bg-olive hover:text-white`;

const highlights = [
  { icon: Mountain, label: "Facing the Sidemen Caldera" },
  { icon: Users, label: "Private & group classes" },
  { icon: Flower2, label: "Meditation with Balinese monks" },
  { icon: Sparkles, label: "Healing retreats & therapy" },
];

// Split bands: the photo half runs full-bleed, the text half stays on the
// page container's edge (720px = half of the 1440px container).
const splitText = "w-full px-4 py-12 sm:px-6 md:py-16 lg:max-w-[720px]";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex h-[calc(100svh-4rem)] max-h-[640px] min-h-[540px] flex-col justify-end overflow-hidden lg:max-h-[760px]">
        <HeroSlider />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/10" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-[1440px] px-4 pb-8 sm:px-6 md:pb-12">
          <h1 className="max-w-3xl text-[2.6rem] leading-[1.05] font-bold text-white drop-shadow sm:text-5xl lg:text-7xl">
            Yoga is a mirror to look at ourselves from within
          </h1>
          <p className="mt-4 max-w-xl text-lg text-white/90">
            Yoga, meditation and healing among the rice fields of Sidemen, Bali.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={wa("a yoga class")} target="_blank" rel="noopener noreferrer" className={btnGold}>
              <WhatsAppIcon className="size-4" /> Book a Class
            </a>
            <a href="#classes" className={btnGhost}>
              Explore Classes <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
        <ul className="relative grid grid-cols-2 bg-olive/90 text-white backdrop-blur md:grid-cols-4">
          {highlights.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2.5 border-white/10 px-4 py-3 text-sm leading-snug odd:border-r sm:px-6 md:border-r md:last:border-r-0">
              <Icon className="size-5 shrink-0 text-gold" aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
      </section>

      {/* Welcome */}
      <section className="mx-auto grid max-w-[1440px] gap-8 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:gap-12">
        <div className="self-center">
          <h2 className="text-4xl leading-tight font-bold text-olive md:text-5xl">
            Practice above the Sidemen rice fields
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed">
            Balance mind, body and soul at Cepik Villa, among rice paddies, rivers and mountains facing the Sidemen
            Caldera.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              { icon: BedDouble, title: "Stay with us", text: "2 Balinese bungalows & 4 minimalist suites" },
              { icon: Leaf, title: "Organic restaurant", text: "Vegetarian, Balinese & international food" },
            ].map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-3 rounded-xl bg-sage-soft p-4">
                <Icon className="mt-0.5 size-6 shrink-0 text-olive" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-olive">{title}</p>
                  <p className="text-sm leading-snug">{text}</p>
                </div>
              </li>
            ))}
          </ul>
          <a href={wa("a stay with a yoga class")} target="_blank" rel="noopener noreferrer" className={`${btnOutline} mt-6`}>
            <WhatsAppIcon className="size-4" /> Ask About Staying
          </a>
        </div>
        <div className="relative h-[340px] overflow-hidden rounded-2xl sm:h-[420px] lg:h-auto lg:min-h-[320px]">
          <Image
            src="/images/ibu_ayu.webp"
            alt="Teacher greeting guests with Namaskar"
            fill
            sizes="(min-width:1024px) 440px, 100vw"
            className="object-cover object-[50%_55%]"
          />
        </div>
      </section>

      {/* Classes */}
      {/* On desktop the section is one screen tall and the two card rows share what the heading leaves. */}
      <section id="classes" className="bg-cream py-12 md:py-16 lg:flex lg:h-svh lg:min-h-[640px] lg:flex-col">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:flex lg:min-h-0 lg:w-full lg:flex-1 lg:flex-col">
          <h2 className="text-4xl font-bold text-olive md:text-5xl">Classes for Every Level</h2>
          <p className="mt-2 text-lg">Private or group sessions on request. Tap a class to book it.</p>
          <ul className="mt-8 grid grid-cols-2 gap-3 lg:min-h-0 lg:flex-1 lg:grid-cols-3 lg:grid-rows-2">
            {classes.map((c) => (
              <li key={c.name} className="lg:min-h-0">
                <a
                  href={wa(`a ${c.name} class`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block aspect-[4/5] overflow-hidden rounded-2xl sm:aspect-[4/3] lg:aspect-auto lg:h-full"
                >
                  <Image src={c.img} alt="" fill sizes="(min-width:1024px) 33vw, 50vw" className={`object-cover ${c.position} transition-transform duration-500 group-hover:scale-105`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" aria-hidden="true" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 text-white sm:p-5">
                    <div>
                      <h3 className="text-xl leading-tight font-bold sm:text-3xl">{c.name}</h3>
                      <p className="mt-0.5 text-sm text-white/85">{c.note}</p>
                    </div>
                    <span className="hidden size-10 shrink-0 place-items-center rounded-full bg-gold text-olive-deep transition-transform duration-200 group-hover:translate-x-0.5 sm:grid" aria-hidden="true">
                      <ArrowRight className="size-5" />
                    </span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* One Day Healing Retreat */}
      <section id="retreat" className="grid bg-olive text-white lg:min-h-svh lg:grid-cols-2">
        <div className="relative aspect-[16/9] lg:aspect-auto">
          <Image src="/images/about.webp" alt="Teacher leading a singing bowl meditation in the garden shala" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover object-[60%_center]" />
        </div>
        <div className={`${splitText} lg:self-center lg:pl-12`}>
          <h2 className="text-4xl font-bold text-gold md:text-5xl">One Day Healing Retreat</h2>
          <p className="mt-3 text-lg text-white/90">A full day to reconnect body, mind and spirit.</p>
          <ol className="mt-6 grid gap-2 sm:grid-flow-col sm:grid-rows-3">
            {retreatSchedule.map(([time, item]) => (
              <li key={time} className="flex items-center gap-3 rounded-lg bg-white/8 px-4 py-3">
                <span className="w-12 shrink-0 font-semibold text-gold tabular-nums">{time}</span>
                <span className="text-sm">{item}</span>
              </li>
            ))}
          </ol>
          <p className="mt-5 flex items-center gap-2 text-sm text-white/85">
            <Users className="size-4 text-gold" aria-hidden="true" /> Maximum 2 guests per session · limited spaces
          </p>
          <a href={wa("the One Day Healing Retreat")} target="_blank" rel="noopener noreferrer" className={`${btnGold} mt-6`}>
            <WhatsAppIcon className="size-4" /> Reserve Your Spot
          </a>
        </div>
      </section>

      {/* Access Bars */}
      <section id="access-bars" className="grid bg-sage-soft lg:min-h-svh lg:grid-cols-2">
        <div className={`${splitText} order-2 lg:order-1 lg:self-center lg:justify-self-end lg:pr-12`}>
          <h2 className="text-4xl font-bold text-olive md:text-5xl">Private Access Bars Therapy</h2>
          <p className="mt-3 text-lg">
            A gentle touch therapy on 32 points of the head, guiding body and mind into deep relaxation.
          </p>
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {accessBarsBenefits.map((b) => (
              <li key={b} className="flex items-center gap-3 rounded-lg bg-white px-4 py-3 text-sm">
                <Check className="size-4 shrink-0 text-olive" aria-hidden="true" />
                {b}
              </li>
            ))}
          </ul>
          <p className="mt-5 flex items-center gap-2 text-sm">
            <Clock className="size-4 text-olive" aria-hidden="true" /> One guest per session · limited spaces
          </p>
          <a href={wa("a private Access Bars session")} target="_blank" rel="noopener noreferrer" className={`${btnPrimary} mt-6`}>
            <WhatsAppIcon className="size-4" /> Book a Session
          </a>
        </div>
        <div className="relative order-1 aspect-[16/9] lg:order-2 lg:aspect-auto">
          <Image src="/images/access-bars.webp" alt="Access Bars therapist gently touching points on a guest's head" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover object-[50%_40%]" />
        </div>
      </section>

      {/* Teachers */}
      {/* On desktop the section is one screen tall and the cards take what the heading leaves. */}
      <section id="teachers" className="py-12 md:py-16 lg:flex lg:h-svh lg:min-h-[640px] lg:flex-col">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:flex lg:min-h-0 lg:w-full lg:flex-1 lg:flex-col">
          <h2 className="text-4xl font-bold text-olive md:text-5xl">Meet Our Teachers</h2>
          <p className="mt-2 text-lg">Certified local teachers who adapt every class to you.</p>
          <ul className="-mx-4 mt-8 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 sm:pb-0 lg:min-h-0 lg:flex-1">
            {teachers.map((t) => (
              <li key={t.name} className="flex w-[75%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl bg-cream sm:w-auto lg:min-h-0">
                <div className="relative aspect-[4/5] lg:aspect-auto lg:min-h-0 lg:flex-1">
                  <Image src={t.img} alt={`Portrait of ${t.name}`} fill sizes="(min-width:1440px) 456px, (min-width:640px) 33vw, 75vw" className={`object-cover ${t.position}`} />
                  <span className="absolute top-3 left-3 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-olive-deep">{t.cred}</span>
                </div>
                <div className="p-4 sm:p-5">
                  <h3 className="text-2xl font-bold text-olive sm:text-3xl">{t.name}</h3>
                  <ul className="mt-2 flex flex-wrap gap-1.5" aria-label={`${t.name} teaches`}>
                    {t.styles.map((style) => (
                      <li key={style} className="rounded-full bg-sage-soft px-3 py-1 text-xs font-medium text-olive">
                        {style}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-olive-deep text-white">
        <div className="mx-auto max-w-3xl px-4 py-12 text-center sm:px-6 md:py-16">
          <h2 className="text-4xl font-bold md:text-5xl">Hear What Our Guests Say</h2>
          <Testimonials />
          <a href={contact.tripadvisor} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-gold underline-offset-4 hover:underline">
            Read our reviews on Tripadvisor <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Contact */}
      {/* Fills the screen above the footer, so the reviews section never peeks in when scrolled to the bottom. */}
      <section id="contact" className="flex min-h-[calc(100svh-var(--footer-h,100svh))] bg-cream">
        <div className="mx-auto grid w-full max-w-[1440px] gap-6 px-4 pt-10 pb-4 sm:px-6 md:pt-12 md:pb-6 lg:grid-cols-2 lg:gap-12">
          <div className="lg:flex lg:flex-col lg:justify-center">
            <h2 className="text-4xl font-bold text-olive md:text-5xl">Plan Your Visit</h2>
            <p className="mt-2 text-lg">Message us and we&apos;ll set up your class or retreat.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className={btnPrimary}>
                <WhatsAppIcon className="size-4" /> WhatsApp
              </a>
              <a href={contact.phoneHref} className={btnOutline}>
                <Phone className="size-4" aria-hidden="true" /> {contact.phone}
              </a>
              <a href={`mailto:${contact.email}`} className={btnOutline}>
                <Mail className="size-4" aria-hidden="true" /> Email us
              </a>
            </div>
            <dl className="mt-5 grid gap-x-8 sm:grid-cols-2">
              {distances.map(([place, time]) => (
                <div key={place} className="flex items-baseline justify-between gap-4 border-b border-olive/15 py-2">
                  <dt className="text-sm">{place}</dt>
                  <dd className="font-heading text-xl font-bold text-olive tabular-nums">{time}</dd>
                </div>
              ))}
            </dl>
            <a href={contact.maps} target="_blank" rel="noopener noreferrer" className="mt-2 flex min-h-11 items-center gap-2 text-sm hover:text-olive">
              <MapPin className="size-4 shrink-0 text-olive" aria-hidden="true" /> {contact.address}
            </a>
          </div>
          <MapCard />
        </div>
      </section>
    </>
  );
}
