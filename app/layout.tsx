import type { Metadata, Viewport } from "next";
import "./globals.css";
import TopBar from "@/components/layout/TopBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileActionBar from "@/components/layout/MobileActionBar";
import ScrollFx from "@/components/motion/ScrollFx";
import { practice } from "@/lib/data/practice";

export const metadata: Metadata = {
  title: {
    default: `${practice.name} — Bulk Billing Medical Centre in ${practice.suburb}`,
    template: `%s | ${practice.name}`,
  },
  description:
    "Bulk billing GPs and allied health professionals under one roof in Kings Langley NSW. Open seven days, onsite Laverty pathology, AGPAL accredited. Call (02) 9624 4449.",
  keywords: [
    "bulk billing doctor Kings Langley",
    "medical centre Kings Langley",
    "GP Blacktown",
    "allied health Kings Langley",
  ],
  openGraph: {
    title: `${practice.name} — ${practice.suburb}, NSW`,
    description:
      "Bulk billing GPs and allied health under one roof. Open seven days.",
    type: "website",
    locale: "en_AU",
  },
};

export const viewport: Viewport = {
  themeColor: "#02B3FF",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-AU" data-scroll-behavior="smooth">
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <TopBar />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileActionBar />
        <ScrollFx />
      </body>
    </html>
  );
}
