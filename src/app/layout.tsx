import type { Metadata, Viewport } from "next";
import { League_Spartan, Open_Sans } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import "./globals.css";

// Matches the lettering in the logo.
const spartan = League_Spartan({
  subsets: ["latin"],
  variable: "--font-spartan",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
});

const title = "Sidemen Yoga Center – Yoga & Healing in Sidemen, Bali";
const description =
  "Hatha, Vinyasa, Yin, Therapy and Power yoga, meditation with Balinese monks, healing retreats and Access Bars therapy in the Sidemen Valley, Bali.";

export const metadata: Metadata = {
  metadataBase: new URL("https://sidemenyogacenter.com"),
  title,
  description,
  openGraph: { title, description, siteName: "Sidemen Yoga Center", type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#384327",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${spartan.variable} ${openSans.variable}`}>
      <body>
        <a
          href="#top"
          className="sr-only z-[60] rounded-md bg-gold px-4 py-3 font-semibold text-olive-deep focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <Header />
        <main id="top" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
