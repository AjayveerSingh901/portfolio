import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { PROFILE } from "@/data/profile";
import { MotionProvider } from "@/components/MotionProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.siteUrl),
  title: `${PROFILE.name} — ${PROFILE.tagline} Developer`,
  description: PROFILE.heroIntro,
  keywords: [
    "Ajayveer Singh",
    "Full-Stack Developer",
    "Mobile Developer",
    "React Native",
    "Next.js",
    "TypeScript",
    "AI & Machine Learning",
    "GenAI",
    "RAG",
    "Kotlin",
    "Kotlin Multiplatform",
    "PulseBalance",
    "TeachScene AI",
    "Marry Mint",
    "Orvio Player",
    "Noida",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.socials[0].href }],
  openGraph: {
    type: "website",
    title: `${PROFILE.name} — ${PROFILE.tagline}`,
    description: PROFILE.heroIntro,
    url: PROFILE.siteUrl,
    siteName: `${PROFILE.name} Portfolio`,
    images: [
      {
        url: `${PROFILE.siteUrl}og-image.png`,
        width: 1200,
        height: 630,
        alt: `${PROFILE.name} — ${PROFILE.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.tagline}`,
    description: PROFILE.heroIntro,
    creator: "@darkspecterK",
    images: [`${PROFILE.siteUrl}og-image.png`],
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1220",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#0b1220] font-sans text-[#e2e8f0] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[#60a5fa] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0b1220]"
        >
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
