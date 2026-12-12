import type { Metadata } from "next";
import { Inter, Titillium_Web } from "next/font/google";
import { CookieConsent } from "@/components/CookieConsent";
import "./globals.css";

const titillium = Titillium_Web({
  subsets: ["latin"],
  weight: ["600", "700", "900"],
  variable: "--font-titillium",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://etrackraceway.mjerosa.com"),
  title: "EKartRaceway | Indoor Electric Go-Karting in SM North EDSA & Antipolo",
  description:
    "Book indoor electric go-karting, full-motion racing simulators, birthday parties, and corporate full-track rentals at EKartRaceway SM North EDSA (315m) & EastGate Antipolo (135m).",
  openGraph: {
    url: "https://etrackraceway.mjerosa.com",
    title: "EKartRaceway | Indoor Electric Go-Karting — SM North EDSA & Antipolo",
    description:
      "Multi-level 315m indoor electric go-kart circuit, full-motion sim center, and instant online booking for weekend races and corporate events.",
    type: "website",
    locale: "en_PH",
    siteName: "EKartRaceway",
    images: [
      {
        url: "https://etrackraceway.mjerosa.com/images/karts/kart-3.jpg",
        width: 1024,
        height: 623,
        type: "image/jpeg",
        alt: "EKartRaceway indoor electric go-karts lined up on the starting grid",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "EKartRaceway | Indoor Electric Go-Karting in Metro Manila",
    description:
      "Book 7-minute electric kart heats, full-motion simulators, or private track rentals at SM North EDSA & Antipolo.",
    images: ["https://etrackraceway.mjerosa.com/images/karts/kart-3.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  name: "EKartRaceway",
  url: "https://ekartraceway.com/",
  telephone: "+63-2-8735-1637",
  email: "ekartraceway@gmail.com",
  description:
    "Indoor multi-level electric go-karting and full-motion driving simulator center with branches at SM North EDSA Quezon City and EastGate Antipolo.",
  department: [
    {
      "@type": "SportsActivityLocation",
      name: "EKartRaceway SM North EDSA",
      address: {
        "@type": "PostalAddress",
        streetAddress: "3rd Floor, SM City North EDSA",
        addressLocality: "Quezon City",
        addressRegion: "Metro Manila",
        addressCountry: "PH",
      },
      openingHours: "Mo-Su 10:00-22:00",
    },
    {
      "@type": "SportsActivityLocation",
      name: "EKartRaceway EastGate Antipolo",
      address: {
        "@type": "PostalAddress",
        streetAddress: "LRT2 EastGate Business Center",
        addressLocality: "Antipolo",
        addressRegion: "Rizal",
        addressCountry: "PH",
      },
      openingHours: "Tu-Fr 12:00-21:00, Sa-Su 10:00-21:00",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${titillium.variable} ${inter.variable}`}>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
