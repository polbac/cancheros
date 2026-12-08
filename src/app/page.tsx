import Image from "next/image";
import SiteNav from "@/components/SiteNav";

const members = [
  "pol — órgano, sintetizadores y voz",
  "pájaro — guitarra y voz",
  "fachy — bajo y voz",
  "lu — voces y misceláneas",
  "lauti — batería y voz",
];

const platforms = [
  {
    label: "spotify",
    href: "https://open.spotify.com/album/3dsOlbJPTiu40dO05LqgP2",
  },
  {
    label: "bandcamp",
    href: "https://elespantorekords.bandcamp.com/album/cancheros",
  },
];

const dates = [
  {
    date: "6 de diciembre de 2026",
    venue: "Ladran Sancho",
    city: "Buenos Aires",
    address: "Guardia Vieja 3811, Almagro",
    with: ["Los Guisos de Mamá", "La Imprenta"],
    status: "pasado" as const,
    href: "https://www.instagram.com/ladran.sancho_ok/",
  },
];

const press = [
  {
    source: "punk.com.ar",
    date: "9 de noviembre de 2026",
    title: "Cancheros Vol. 1: una mirada irónica sobre la vida cotidiana",
    excerpt:
      "Desde el conurbano bonaerense llega Cancheros, presentando Vol. 1, su primer trabajo discográfico. Sintetizadores, voces radiales y guitarras punk-garage, con humor y sarcasmo sobre la calle y las apariencias.",
    image: "/prensa/punk-com-ar.jpg",
    href: "https://punk.com.ar/cancheros-vol-1-una-mirada-ironica-sobre-la-vida-cotidiana/",
  },
];

export default function Home() {
  return (
    <div className="flex h-full min-h-0 flex-col md:flex-row">
      <SiteNav />

      <main
        id="main"
        className="min-h-0 min-w-0 flex-1 overflow-y-auto px-6 pt-12 pb-8 md:px-10 md:pt-0 md:pb-10"
      >
        <div className="max-w-4xl space-y-10 pb-16">
          <section aria-label="portada" className="space-y-4 pt-4">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-line">
              <Image
                src="/bio.jpg"
                alt="CANCHEROS"
                fill
                priority
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 896px"
              />
            </div>
          </section>

          <section id="bio" className="scroll-mt-10 space-y-5">
            <h1 className="font-normal lowercase md:sticky md:top-0 md:z-10 md:bg-gradient-to-b md:from-bg md:from-50% md:to-transparent md:pb-8 md:pt-0">
              bio
            </h1>
            <div className="max-w-[42rem] space-y-4">
              <p>
                En el oeste, donde las calles huelen a humedad y cable quemado,
                dicen que CANCHEROS ensaya de noche. No es rock: es algo más
                duro, más sucio. Las paredes transpiran cuando tocan. Los vecinos
                juran que las guitarras laten como corazones enfermos y que el
                bajo arrastra algo desde abajo, desde donde no debería haber
                nada. Algunos aseguran haber visto sombras entrar al galpón y no
                salir nunca. Una vez entré. Salí distinto. Desde entonces, cada
                vez que suenan, alguien falta en el barrio. Nadie pregunta. Nadie
                quiere saber.
              </p>
              <p className="text-muted">
                Nacieron en pandemia, entre ensayos improvisados y bandas que no
                prosperaron. Hoy suenan rock, garage punk y rock and roll: crudo,
                desprolijo, con humor y sarcasmo sobre la calle, las apariencias
                y el conurbano. Todos cantan.
              </p>
            </div>
            <ul className="space-y-0.5 text-muted">
              {members.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </section>

          <section id="disco" className="scroll-mt-10 space-y-5">
            <h2 className="font-normal lowercase md:sticky md:top-0 md:z-10 md:bg-gradient-to-b md:from-bg md:from-50% md:to-transparent md:pb-8 md:pt-0">
              disco
            </h2>
            <div className="relative aspect-square w-full max-w-sm overflow-hidden bg-line">
              <Image
                src="/disco/tapa.jpg"
                alt="CANCHEROS — tapa del disco"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 384px"
              />
            </div>
            <p>CANCHEROS — 2026</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-1 lowercase">
              {platforms.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section id="video" className="scroll-mt-10 space-y-5">
            <h2 className="font-normal lowercase md:sticky md:top-0 md:z-10 md:bg-gradient-to-b md:from-bg md:from-50% md:to-transparent md:pb-8 md:pt-0">
              video
            </h2>
            <p>balenciaga (homeless rock)</p>
            <div className="relative aspect-video w-full max-w-3xl overflow-hidden bg-line">
              <iframe
                title="CANCHEROS — Balenciaga (Homeless Rock)"
                src="https://www.youtube.com/embed/dA7rP-fklfo"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
            <p>
              <a
                href="https://www.youtube.com/watch?v=dA7rP-fklfo"
                target="_blank"
                rel="noopener noreferrer"
              >
                ver en youtube
              </a>
            </p>
          </section>

          <section id="fechas" className="scroll-mt-10 space-y-5">
            <h2 className="font-normal lowercase md:sticky md:top-0 md:z-10 md:bg-gradient-to-b md:from-bg md:from-50% md:to-transparent md:pb-8 md:pt-0">
              fechas
            </h2>
            <ul className="space-y-5">
              {dates.map((show) => (
                <li key={`${show.date}-${show.venue}`} className="space-y-1">
                  <p>
                    {show.date}
                    {show.status === "pasado" ? (
                      <span className="text-muted"> · pasado</span>
                    ) : null}
                  </p>
                  <p>
                    {show.href ? (
                      <a
                        href={show.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {show.venue}
                      </a>
                    ) : (
                      show.venue
                    )}
                    {" — "}
                    {show.city}
                  </p>
                  {show.address ? (
                    <p className="text-muted">{show.address}</p>
                  ) : null}
                  {show.with?.length ? (
                    <p className="text-muted">
                      con {show.with.join(" y ")}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
            <p>
              <a
                href="https://www.bandsintown.com/a/15678461"
                target="_blank"
                rel="noopener noreferrer"
              >
                ver fechas en bandsintown
              </a>
            </p>
          </section>

          <section id="prensa" className="scroll-mt-10 space-y-5">
            <h2 className="font-normal lowercase md:sticky md:top-0 md:z-10 md:bg-gradient-to-b md:from-bg md:from-50% md:to-transparent md:pb-8 md:pt-0">
              prensa
            </h2>
            <ul className="space-y-10">
              {press.map((item) => (
                <li key={item.href} className="space-y-3">
                  <div className="relative aspect-[607/363] w-full max-w-md overflow-hidden bg-line">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 448px"
                    />
                  </div>
                  <p className="text-muted lowercase">
                    {item.source} · {item.date}
                  </p>
                  <p>{item.title}</p>
                  <p className="text-muted">{item.excerpt}</p>
                  <p>
                    <a href={item.href} target="_blank" rel="noopener noreferrer">
                      leer nota
                    </a>
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section id="contacto" className="scroll-mt-10 space-y-3">
            <h2 className="font-normal lowercase md:sticky md:top-0 md:z-10 md:bg-gradient-to-b md:from-bg md:from-50% md:to-transparent md:pb-8 md:pt-0">
              contacto
            </h2>
            <p>
              <a href="mailto:mansionconurbano@gmail.com">
                mansionconurbano@gmail.com
              </a>
            </p>
            <p className="text-muted lowercase">shows · booking</p>
          </section>
        </div>
      </main>
    </div>
  );
}
