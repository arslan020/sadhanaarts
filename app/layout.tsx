import type { Metadata } from "next";
import { Cormorant_Garamond, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-source",
});

const SITE_TITLE = "Sadhana Arts | Preserving a Living Tradition";
const SITE_DESCRIPTION =
  "Sadhana Arts is a UK-based cultural organisation dedicated to preserving, developing and promoting Indian classical music through education, live performance and Parampara.";

export const metadata: Metadata = {
  metadataBase: new URL("https://sadhana-arts.org"),
  title: {
    default: SITE_TITLE,
    template: "%s | Sadhana Arts",
  },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://sadhana-arts.org",
    siteName: "Sadhana Arts",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export const dynamic = "force-dynamic";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${cormorant.variable} ${sourceSans.variable} font-sans bg-warm-white text-ink`}
      >
        {children}
      </body>
    </html>
  );
}
