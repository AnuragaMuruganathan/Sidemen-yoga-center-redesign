const waNumber = "6282237731818";

/** WhatsApp chat link with a message prefilled for the thing being booked. */
export function wa(topic?: string) {
  const text = topic
    ? `Hi Sidemen Yoga Center, I'd like to book ${topic}.`
    : "Hi Sidemen Yoga Center, I found your website and would like to know more about your classes and packages.";
  return `https://api.whatsapp.com/send?phone=${waNumber}&text=${encodeURIComponent(text)}`;
}

export const contact = {
  phone: "+62 822 3773 1818",
  phoneHref: "tel:+6282237731818",
  whatsapp: wa(),
  email: "hello@sidemenyogacenter.com",
  address: "End of Jl. Raya Tebola, Sidemen Village, Karangasem, Bali 80864",
  maps: "https://maps.app.goo.gl/jyNCRQuxftXenmwe6",
  mapEmbed: "https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1sSidemen+Yoga+Center+Bali!6i14",
  instagram: "https://www.instagram.com/sidemenyogacenter/",
  facebook: "https://www.facebook.com/sidemenyogacenter/",
  tripadvisor:
    "https://www.tripadvisor.com/Attraction_Review-g608495-d10045006-Reviews-Sidemen_Yoga_Center-Sidemen_Karangasem_Bali.html",
};

// Same order as the sections on the page; the logo links home.
export const nav = [
  { label: "Classes", href: "/#classes" },
  { label: "Healing Retreat", href: "/#retreat" },
  { label: "Access Bars", href: "/#access-bars" },
  { label: "Teachers", href: "/#teachers" },
  { label: "Contact", href: "/#contact" },
];

// Each photo is used once on the page; these two are not reused below.
// `small` is a full-height crop around the same focal point for phones.
export const heroSlides = [
  { src: "/images/slide6.webp", small: "/images/slide6-sm.webp", position: "object-[50%_40%]" },
  { src: "/images/slide5.webp", small: "/images/slide5-sm.webp", position: "object-[62%_center]" },
];

export const classes = [
  { name: "Classical Hatha", note: "Steady postures and breath", img: "/images/slide4.webp", position: "object-[45%_center]" },
  { name: "Vinyasa Flow", note: "Movement linked to breath", img: "/images/slide8.webp", position: "object-[30%_center]" },
  { name: "Relaxing Yin", note: "Long, deep, quiet holds", img: "/images/yoga.webp", position: "object-center" },
  { name: "Therapy Yoga", note: "Gentle, adjusted to your body", img: "/images/class.webp", position: "object-[60%_center]" },
  { name: "Power Yoga", note: "Strength and stamina", img: "/images/slide7.webp", position: "object-[78%_center]" },
  { name: "Deep Meditation", note: "Guided stillness and breath", img: "/images/img_0944-1.webp", position: "object-[40%_center]" },
];

export const retreatSchedule = [
  ["10.00", "Qigong / Hatha / Yin Yoga"],
  ["11.15", "Sound Healing"],
  ["12.30", "Lunch"],
  ["14.00", "Balinese Massage"],
  ["15.30", "Energy Healing"],
  ["17.00", "Closing & Tea"],
];

export const accessBarsBenefits = [
  "Relax deeply & reduce stress",
  "Calm the mind & gain clarity",
  "Release tension & overwhelm",
  "Feel balanced and at ease",
];

// object-position keeps each face near the same height in the card.
export const teachers = [
  { name: "Anandinii Ayu", cred: "E-RYT 250", styles: ["Vinyasa", "Tantra", "Yin", "Therapy"], img: "/images/ayu2.webp", position: "object-[50%_30%]" },
  { name: "Komang Sudana", cred: "E-RYT 200", styles: ["Vinyasa", "Power", "Tantra", "Yin"], img: "/images/komang_sudana.webp", position: "object-[42%_15%]" },
  { name: "Putu Sudiada", cred: "5+ years teaching", styles: ["Hatha"], img: "/images/putu_sudiada.webp", position: "object-[50%_25%]" },
];

export const testimonials = [
  {
    name: "Katherine Jeanclaude",
    text: "We had a great Yin private Yoga class. Komang adjusted the practice for a 4 months pregnant woman, and still made it enjoyable for both of us. Thank you!",
  },
  {
    name: "Rani Huttener",
    text: "Had a very nice Yin Yoga class at a beautiful location. Reservation via WhatsApp and payment went smoothly and the lesson with Ayu was also very nice. We would definitely like to come back here!",
  },
  {
    name: "Thorsten Hoppe",
    text: "The healing session with Ayu was a special experience, not only because of her strong personality, but also because of the fantastic setting within her organic garden and restaurant.",
  },
  {
    name: "Pei Lin Chen",
    text: "The setting is so beautiful that my eyes started to tear when I was in deep meditation before my yoga. I felt the incredible energy of the jungle.",
  },
];

export const distances = [
  ["Ngurah Rai Airport", "1h 15m"],
  ["Ubud", "1h"],
  ["Besakih Temple", "30m"],
  ["Candidasa Beach", "1h"],
];
