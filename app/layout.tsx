import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { OFFER_SCRIPT } from "./offerScript";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.zeyviondigital.com"),
  title: {
    default: "Zeyvion Digital | Websites, Branding & Intelligent Business Solutions",
    template: "%s | Zeyvion Digital",
  },
  description:
    "Zeyvion Digital creates considered websites, e-commerce experiences, distinctive brand identities and intelligent business automation for ambitious businesses worldwide.",
  applicationName: "Zeyvion Digital",
  keywords: [
    "web design and development",
    "website development company",
    "e-commerce development",
    "AI business automation",
    "brand identity design",
    "UI UX design",
    "digital agency",
    "Zeyvion Digital",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://www.zeyviondigital.com/",
    siteName: "Zeyvion Digital",
    title: "Zeyvion Digital | Websites, Branding & Intelligent Business Solutions",
    description:
      "Considered digital experiences, distinctive brand identities and intelligent business solutions for ambitious businesses worldwide.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zeyvion Digital | Digital Experiences, Built with Intent",
    description:
      "Websites, e-commerce, branding and intelligent business automation.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${jakarta.className} bg-[#08090b] text-slate-100 antialiased selection:bg-[#d9c39a]/30 selection:text-white`}>
        <script dangerouslySetInnerHTML={{ __html: OFFER_SCRIPT }} />
        {children}
      </body>
    </html>
  );
}
