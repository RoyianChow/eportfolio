import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Royian Chowdhury | Full-Stack Developer",
  description:
    "Full-stack developer portfolio focused on Next.js, AI applications, cloud systems, and production-ready web apps.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
