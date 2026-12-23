import type { Metadata } from "next";
import { Overpass } from "next/font/google";
import "./globals.css";
import "./components/shared.css";

const overpass = Overpass({ subsets: ["latin"], variable: "--font-overpass", display: "swap" });

const title = "Cao Minh Nguyen | AI & Backend Engineer";
const description =
  "I'm a Computer Science graduate from TU Delft, with experience building reliable backend systems, full-stack web applications with AI workflows, and cloud-based services.";

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL("https://caominhnguyen.vercel.app"),
  alternates: { canonical: "/" },
  manifest: "/site.webmanifest",
  openGraph: {
    title,
    description,
    url: "/",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Hi, I'm Cao Minh Nguyen, AI Engineer Intern @ Vinsmart Future, next to a photo of me" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${overpass.variable} antialiased`}>{children}</body>
    </html>
  );
}
