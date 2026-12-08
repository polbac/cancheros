import type { Metadata, Viewport } from "next";
import { Instrument_Sans } from "next/font/google";
import {
  siteDescription,
  siteName,
  siteTitle,
  siteUrl,
  socialLinks,
} from "@/lib/site";
import "./globals.css";

/* Instrument Sans ≈ Diatype (la tipografía de la referencia Cargo) */
const instrument = Instrument_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const viewport: Viewport = {
  themeColor: "#fff8f8",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: `%s — ${siteName}`,
  },
  description: siteDescription,
  applicationName: siteName,
  keywords: [
    "CANCHEROS",
    "rock argentino",
    "garage punk",
    "San Martín",
    "conurbano",
    "Buenos Aires",
    "El Espanto Rekords",
    "Balenciaga Homeless Rock",
    "banda rock Buenos Aires",
  ],
  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
  publisher: siteName,
  category: "music",
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: siteUrl,
    siteName,
    title: "CANCHEROS — rock del conurbano",
    description:
      "Banda de rock / garage punk de San Martín, Buenos Aires. Disco disponible en Spotify y Bandcamp.",
    images: [
      {
        url: "/og.jpg",
        secureUrl: `${siteUrl}/og.jpg`,
        width: 1200,
        height: 630,
        alt: "CANCHEROS — banda de rock del conurbano",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CANCHEROS — rock del conurbano",
    description:
      "Banda de rock / garage punk de San Martín, Buenos Aires.",
    images: [`${siteUrl}/og.jpg`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
    languages: {
      "es-AR": siteUrl,
    },
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  other: {
    "og:image:width": "1200",
    "og:image:height": "630",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MusicGroup",
      "@id": `${siteUrl}/#band`,
      name: siteName,
      alternateName: "Cancheros",
      genre: ["Rock", "Garage punk", "Rock and roll"],
      url: siteUrl,
      email: socialLinks.email,
      image: [`${siteUrl}/og.jpg`, `${siteUrl}/bio.jpg`],
      logo: `${siteUrl}/cancheros.svg`,
      foundingLocation: {
        "@type": "Place",
        name: "San Martín, Buenos Aires, Argentina",
      },
      sameAs: [
        socialLinks.spotify,
        socialLinks.bandcamp,
        socialLinks.instagram,
        socialLinks.youtube,
        socialLinks.bandsintown,
      ],
      member: [
        { "@type": "Person", name: "pol" },
        { "@type": "Person", name: "pájaro" },
        { "@type": "Person", name: "fachy" },
        { "@type": "Person", name: "lu" },
        { "@type": "Person", name: "lauti" },
      ],
      album: {
        "@type": "MusicAlbum",
        name: "CANCHEROS",
        datePublished: "2026-03-06",
        byArtist: { "@id": `${siteUrl}/#band` },
        numTracks: 10,
        image: `${siteUrl}/disco/tapa.jpg`,
        url: socialLinks.spotifyAlbum,
        sameAs: [socialLinks.spotifyAlbum, socialLinks.bandcamp],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: siteName,
      description: siteDescription,
      inLanguage: "es-AR",
      publisher: { "@id": `${siteUrl}/#band` },
    },
    {
      "@type": "MusicEvent",
      name: "CANCHEROS en Ladran Sancho",
      startDate: "2026-12-06",
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      location: {
        "@type": "MusicVenue",
        name: "Ladran Sancho",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Guardia Vieja 3811",
          addressLocality: "Almagro",
          addressRegion: "CABA",
          addressCountry: "AR",
        },
      },
      performer: [
        { "@id": `${siteUrl}/#band` },
        { "@type": "MusicGroup", name: "Los Guisos de Mamá" },
        { "@type": "MusicGroup", name: "La Imprenta" },
      ],
      image: `${siteUrl}/og.jpg`,
      organizer: { "@id": `${siteUrl}/#band` },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-AR" className={`${instrument.variable} h-full`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="h-full antialiased">{children}</body>
    </html>
  );
}
