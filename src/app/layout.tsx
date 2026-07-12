import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Royian Chowdhury | Full-Stack Developer & AI Builder",
    template: "%s | Royian Chowdhury",
  },
  description:
    "Toronto-based full-stack developer building production web apps, AI systems, automation backends, and enterprise software — solo-led strategy with agency-backed execution.",
  keywords: [
    "Royian Chowdhury",
    "full-stack developer",
    "Toronto developer",
    "Next.js developer",
    "AI automation",
    "enterprise software",
    "web development",
    "SaaS development",
  ],
  authors: [{ name: profile.name, url: profile.github }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Royian Chowdhury",
    title: "Royian Chowdhury | Full-Stack Developer & AI Builder",
    description:
      "Production web apps, AI systems, automation backends, and enterprise software. Solo-led strategy, agency-backed execution.",
    locale: "en_CA",
  },
  twitter: {
    card: "summary_large_image",
    title: "Royian Chowdhury | Full-Stack Developer & AI Builder",
    description:
      "Production web apps, AI systems, automation backends, and enterprise software.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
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
    addressCountry: "CA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
