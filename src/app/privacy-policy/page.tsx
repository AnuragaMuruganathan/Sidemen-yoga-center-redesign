import type { Metadata } from "next";
import { contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy – Sidemen Yoga Center",
  description: "How Sidemen Yoga Center collects, uses and protects your personal information.",
};

const sections: [string, string[]][] = [
  [
    "Introduction",
    [
      "This policy covers information collected through the Sidemen Yoga Center website (www.sidemenyogacenter.com) only, not offline or other channels. By using the site you accept this policy.",
    ],
  ],
  [
    "Information we collect",
    [
      "Identification details such as your name, email, phone or WhatsApp number and nationality, when you submit them voluntarily.",
      "Booking details, including your preferred class or retreat, dates, group size and the payment information needed to process a reservation.",
      "The content of messages you send us via WhatsApp, email or the contact form.",
      "Automatically logged data such as IP address, browser and device type, referring pages and timestamps, gathered through log files and cookies.",
      "We don't knowingly collect sensitive data such as government ID numbers, except where a service requires it and you give explicit consent.",
    ],
  ],
  [
    "How we use your information",
    [
      "To process bookings, answer enquiries, send confirmations and reminders, improve the website and guest experience, meet legal and tax obligations and, with your consent, send updates or promotions. We don't sell or rent personal data to third parties for marketing.",
    ],
  ],
  [
    "How we share your information",
    [
      "Data may be shared with service providers (such as payment processors) who must keep it confidential, when required by law, or as part of a merger, acquisition or asset sale. It isn't shared with third parties for their own marketing.",
    ],
  ],
  [
    "Cookies",
    [
      "The site uses cookies to understand visitor preferences and tailor content. You can disable them in your browser, though some features may stop working. Third-party services such as Google Analytics or Google Maps may set their own cookies.",
    ],
  ],
  [
    "Third-party sites",
    [
      "This policy doesn't cover linked sites, advertisers or services such as WhatsApp, Instagram, Facebook or Tripadvisor. Please review their own privacy policies.",
    ],
  ],
  [
    "Data security and retention",
    [
      "We use reasonable administrative and technical safeguards, but no internet transmission or storage method is completely secure.",
      "Personal data is kept only as long as needed for the purposes above, including legal, accounting or reporting requirements, and is then deleted or anonymised.",
    ],
  ],
  [
    "Your rights",
    [
      "Depending on where you live, you may be able to access, correct, delete or restrict your data, object to its processing, or request its transfer. We generally answer requests within one month.",
    ],
  ],
  [
    "Children's privacy",
    [
      "The site isn't directed at children under 13 and we don't knowingly collect their data. Parents or guardians can contact us to have any such data removed.",
    ],
  ],
  [
    "Changes to this policy",
    ["We may update this policy. Changes are posted on this page with a revised “last updated” date."],
  ],
];

export default function PrivacyPolicy() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 md:py-16">
      <h1 className="text-4xl font-bold text-olive md:text-5xl">Privacy Policy</h1>
      <p className="mt-2 text-sm text-ink/70">Last updated 4 July 2026</p>
      {sections.map(([title, paras]) => (
        <section key={title} className="mt-8">
          <h2 className="text-2xl font-bold text-olive">{title}</h2>
          {paras.map((p) => (
            <p key={p} className="mt-3 leading-relaxed">
              {p}
            </p>
          ))}
        </section>
      ))}
      <section className="mt-8">
        <h2 className="text-2xl font-bold text-olive">Contact us</h2>
        <p className="mt-3 leading-relaxed">
          Questions or data requests:{" "}
          <a href={`mailto:${contact.email}`} className="font-semibold text-olive underline underline-offset-4">
            {contact.email}
          </a>{" "}
          or WhatsApp {contact.phone}.
        </p>
      </section>
    </article>
  );
}
