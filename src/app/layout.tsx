import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const displayFont = localFont({
  src: [
    {
      path: "../../public/fonts/space-grotesk-latin.woff2",
      style: "normal",
      weight: "400 700",
    },
  ],
  variable: "--font-display",
  display: "swap",
});

const bodyFont = localFont({
  src: [
    {
      path: "../../public/fonts/inter-300-latin.woff2",
      style: "normal",
      weight: "300 700",
    },
  ],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://anirach.com"),
  title: {
    default: "Anirach Mingkhwan — Researcher & Educator",
    template: "%s | Anirach Mingkhwan",
  },
  description:
    "Associate Professor driving innovation in AI, computer networks, and modern data systems at FITM-KMUTNB.",
  openGraph: {
    title: "Anirach Mingkhwan — Researcher & Educator",
    description:
      "Associate Professor driving innovation in AI, computer networks, and modern data systems at FITM-KMUTNB.",
    url: "https://anirach.com",
    siteName: "Anirach Mingkhwan",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anirach Mingkhwan",
    description:
      "Associate Professor driving innovation in AI, computer networks, and modern data systems at FITM-KMUTNB.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-surface text-foreground">
      <body
        className={`${displayFont.variable} ${bodyFont.variable} antialiased selection:bg-accent/40 selection:text-accent-foreground`}
      >
        <div className="relative min-h-screen bg-grid">
          <div className="pointer-events-none fixed inset-0 bg-radial"></div>
          <div className="relative flex min-h-screen flex-col">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
