"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const sections = [
  { href: "#bio", label: "bio" },
  { href: "#disco", label: "disco" },
  { href: "#video", label: "video" },
  { href: "#fechas", label: "fechas" },
  { href: "#prensa", label: "prensa" },
  { href: "#contacto", label: "contacto" },
];

const socials = [
  {
    href: "https://open.spotify.com/artist/7K4gQFcTsYHaSwrIBsXbNz",
    label: "spotify",
  },
  {
    href: "https://elespantorekords.bandcamp.com/album/cancheros",
    label: "bandcamp",
  },
  {
    href: "https://www.youtube.com/watch?v=dA7rP-fklfo",
    label: "youtube",
  },
  {
    href: "https://www.instagram.com/cancheros.rnr",
    label: "instagram",
  },
  {
    href: "https://www.bandsintown.com/a/15678461",
    label: "bandsintown",
  },
];

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      <nav className="flex flex-col gap-y-0.5 lowercase">
        {sections.map((item) => (
          <a key={item.href} href={item.href} onClick={onNavigate}>
            {item.label}
          </a>
        ))}
      </nav>
      <nav className="mt-6 flex flex-col gap-y-0.5 text-[0.85rem] leading-snug lowercase">
        {socials.map((item) => (
          <a
            key={item.href}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onNavigate}
          >
            {item.label}
          </a>
        ))}
      </nav>
      <div className="mt-10 w-full max-w-[5.5rem]">
        <Image
          src="/mansion.svg"
          alt=""
          width={88}
          height={96}
          className="h-auto w-full"
          unoptimized
        />
      </div>
    </>
  );
}

export default function SiteNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const main = document.getElementById("main");
    const prevBody = document.body.style.overflow;
    const prevMain = main?.style.overflow ?? "";
    document.body.style.overflow = "hidden";
    if (main) main.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevBody;
      if (main) main.style.overflow = prevMain;
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {/* Mobile top bar */}
      <header className="fixed inset-x-0 top-0 z-40 flex h-12 items-center justify-between bg-bg px-4 md:hidden">
        <a href="/" className="block w-28 no-underline">
          <Image
            src="/cancheros.svg"
            alt="cancheros"
            width={180}
            height={74}
            className="h-auto w-full invert"
            unoptimized
            priority
          />
        </a>
        <button
          type="button"
          aria-label={open ? "cerrar menú" : "abrir menú"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="relative flex h-10 w-10 items-center justify-center"
        >
          <span className="sr-only">{open ? "cerrar" : "menú"}</span>
          <span
            className={`absolute h-px w-5 bg-fg transition ${open ? "translate-y-0 rotate-45" : "-translate-y-1.5"}`}
          />
          <span
            className={`absolute h-px w-5 bg-fg transition ${open ? "opacity-0" : "opacity-100"}`}
          />
          <span
            className={`absolute h-px w-5 bg-fg transition ${open ? "translate-y-0 -rotate-45" : "translate-y-1.5"}`}
          />
        </button>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-30 md:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`}
      >
        <button
          type="button"
          aria-label="cerrar menú"
          className={`absolute inset-0 bg-black/20 transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
          onClick={() => setOpen(false)}
        />
        <aside
          id="mobile-menu"
          className={`absolute top-12 left-0 flex h-[calc(100%-3rem)] w-[min(18rem,85vw)] flex-col overflow-y-auto bg-bg px-6 py-6 transition-transform ${open ? "translate-x-0" : "-translate-x-full"}`}
        >
          <NavLinks onNavigate={() => setOpen(false)} />
        </aside>
      </div>

      {/* Desktop sidebar */}
      <aside className="hidden shrink-0 overflow-y-auto px-6 py-8 text-left md:block md:h-full md:w-[30%] md:max-w-xs md:px-8 md:py-10 lg:px-10">
        <a href="/" className="mb-6 block w-full max-w-[9rem] no-underline">
          <Image
            src="/cancheros.svg"
            alt="cancheros"
            width={180}
            height={74}
            className="h-auto w-full invert"
            unoptimized
            priority
          />
        </a>
        <NavLinks />
      </aside>
    </>
  );
}
