import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, Playfair_Display } from "next/font/google";
import { Providers } from "@/app/providers";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Shaadi Moments | Your Wedding. Your Story. Your Moments.",
    template: "%s | Shaadi Moments",
  },
  description:
    "Create a beautiful digital wedding experience that tells your story, celebrates your traditions, and brings your loved ones together.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Shaadi Moments",
    title: "Shaadi Moments — Premium Digital Wedding Invitations",
    description:
      "Luxury digital wedding invitations with RSVP, events, and AI-assisted design for Indian and international celebrations.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${cormorant.variable} ${dmSans.variable} antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}