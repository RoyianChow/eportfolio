import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { profile } from "@/data/portfolio";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? profile.website;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Royian H. Chowdhury | Frontend Developer",
    template: "%s | Royian H. Chowdhury",
  },
  description:
    "Toronto frontend developer building accessible, responsive web applications, dashboards, learning platforms, and product interfaces with React, Next.js, and Angular.",
  keywords: [
    "Royian H. Chowdhury",
    "frontend developer Toronto",
    "React developer",
    "Next.js developer",
    "Angular developer",
    "TypeScript developer",
    "accessible web development",
    "responsive web design",
    "frontend portfolio",
  ],
  authors: [{ name: profile.name, url: profile.website }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: `${profile.name} — Frontend Developer`,
    title: "Royian H. Chowdhury | Frontend Developer",
    description:
      "Accessible, responsive, thoughtfully engineered web experiences — with selected work and 13 verified five-star client reviews.",
    locale: "en_CA",
    images: [
      {
        url: "/og.png",
        width: 1731,
        height: 909,
        alt: "Royian H. Chowdhury — Frontend Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Royian H. Chowdhury | Frontend Developer",
    description:
      "Accessible, responsive, thoughtfully engineered web experiences.",
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1020",
  colorScheme: "light",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  email: `mailto:${profile.email}`,
  url: siteUrl,
  sameAs: [profile.github],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Toronto",
    addressRegion: "ON",
    addressCountry: "CA",
  },
  knowsAbout: [
    "Frontend development",
    "React",
    "Next.js",
    "Angular",
    "TypeScript",
    "Web accessibility",
    "Responsive design",
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
