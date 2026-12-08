import type { Metadata, Viewport } from "next";
import { Instrument_Sans } from "next/font/google";
import "./globals.css";

/* Instrument Sans ≈ Diatype (la tipografía de la referencia Cargo) */
const instrument = Instrument_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const siteUrl = "https://cancheros.vercel.app";

const title = "CANCHEROS — rock del conurbano, San Martín BA";
const description =
  "CANCHEROS es una banda de rock / garage punk de San Martín, Buenos Aires. Disco 2026 por El Espanto Rekords. Escuchá en Spotify y Bandcamp.";

export const viewport: Viewport = {
  themeColor: "#fff8f8",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s — CANCHEROS",
  },
  description,
  applicationName: "CANCHEROS",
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
  authors: [{ name: "CANCHEROS", url: siteUrl }],
  creator: "CANCHEROS",
  publisher: "CANCHEROS",
  category: "music",
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: siteUrl,
    siteName: "CANCHEROS",
    title: "CANCHEROS — rock del conurbano",
    description:
      "Banda de rock / garage punk de San Martín, Buenos Aires. Disco disponible en Spotify y Bandcamp.",
    images: [
      {
        url: "/og.jpg",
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
    images: ["/og.jpg"],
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
  alternates: { canonical: siteUrl },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MusicGroup",
      "@id": `${siteUrl}/#band`,
      name: "CANCHEROS",
      alternateName: "Cancheros",
      genre: ["Rock", "Garage punk", "Rock and roll"],
      url: siteUrl,
      email: "mansionconurbano@gmail.com",
      image: `${siteUrl}/og.jpg`,
      logo: `${siteUrl}/cancheros.svg`,
      foundingLocation: {
        "@type": "Place",
        name: "San Martín, Buenos Aires, Argentina",
      },
      sameAs: [
        "https://open.spotify.com/artist/7K4gQFcTsYHaSwrIBsXbNz",
        "https://elespantorekords.bandcamp.com/album/cancheros",
        "https://www.instagram.com/cancheros.rnr",
        "https://www.youtube.com/watch?v=dA7rP-fklfo",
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
        url: "https://open.spotify.com/album/3dsOlbJPTiu40dO05LqgP2",
        sameAs: [
          "https://open.spotify.com/album/3dsOlbJPTiu40dO05LqgP2",
          "https://elespantorekords.bandcamp.com/album/cancheros",
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "CANCHEROS",
      description,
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
