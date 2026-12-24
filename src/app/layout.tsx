import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/react";
import { BackToTop } from "@/components/back-to-top";
import { SmoothScrollProvider } from "@/components/smooth-scroll-provider";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { profile } from "@/data/profile";
import "./globals.css";

const portfolioTitle = `${profile.name} | ${profile.focus}`;

export const metadata: Metadata = {
  title: portfolioTitle,
  description:
    "David Liu studies engineering at Harvey Mudd College. Explore his Formula SAE chassis jig, custom PCBs, embedded firmware and underwater robotics projects.",
  metadataBase: new URL("https://david-s-portfolio-eta.vercel.app"),
  openGraph: {
    title: portfolioTitle,
    description: profile.headline,
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioTitle,
    description: profile.headline
  },
  robots: {
    index: true,
    follow: true
  }
};

/** Person structured data — lets Google show a rich knowledge panel result for the portfolio. */
const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "David Liu",
  url: "https://david-s-portfolio-eta.vercel.app",
  jobTitle: "Engineering Student",
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Harvey Mudd College"
  },
  knowsAbout: [
    "Mechanical Engineering",
    "PCB Design",
    "Embedded Systems",
    "Robotics",
    "High-Power Rocketry",
    "Autonomous Underwater Vehicles",
    "CAD",
    "Manufacturing"
  ],
  sameAs: ["https://www.linkedin.com/in/david-liu-677113283/", "https://github.com/davidliu06"]
};

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className={`${inter.variable} ${outfit.variable} ${GeistMono.variable}`} lang="en" suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
        <ScrollProgress />
        <SmoothScrollProvider />
        <BackToTop />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
