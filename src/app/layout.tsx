import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import "./globals.css";

/* Instrument Sans ≈ Diatype (la tipografía de la referencia Cargo) */
const instrument = Instrument_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const siteUrl = "https://cancheros.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "CANCHEROS — rock del conurbano, San Martín BA",
    template: "%s — CANCHEROS",
  },
  description:
    "CANCHEROS es una banda de rock / garage punk de San Martín, Buenos Aires. Disco 2026 por El Espanto Rekords. Escuchá en Spotify y Bandcamp.",
  keywords: [
    "CANCHEROS",
    "rock argentino",
    "garage punk",
    "San Martín",
    "conurbano",
    "Buenos Aires",
    "El Espanto Rekords",
    "Balenciaga Homeless Rock",
  ],
  authors: [{ name: "CANCHEROS" }],
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: siteUrl,
    siteName: "CANCHEROS",
    title: "CANCHEROS — rock del conurbano",
    description:
      "Banda de rock / garage punk de San Martín, Buenos Aires. Disco disponible en Spotify y Bandcamp.",
    images: [{ url: "/hero.jpg", width: 1200, height: 675, alt: "CANCHEROS" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "CANCHEROS — rock del conurbano",
    description:
      "Banda de rock / garage punk de San Martín, Buenos Aires.",
    images: ["/hero.jpg"],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: siteUrl },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MusicGroup",
  name: "CANCHEROS",
  genre: ["Rock", "Garage punk", "Rock and roll"],
  url: siteUrl,
  email: "mansionconurbano@gmail.com",
  foundingLocation: {
    "@type": "Place",
    name: "San Martín, Buenos Aires, Argentina",
  },
  sameAs: [
    "https://open.spotify.com/artist/7K4gQFcTsYHaSwrIBsXbNz",
    "https://elespantorekords.bandcamp.com/album/cancheros",
  ],
  album: {
    "@type": "MusicAlbum",
    name: "CANCHEROS",
    datePublished: "2026-03-06",
    byArtist: { "@type": "MusicGroup", name: "CANCHEROS" },
    numTracks: 10,
    url: "https://open.spotify.com/album/3dsOlbJPTiu40dO05LqgP2",
  },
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
