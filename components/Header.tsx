"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { EMAIL } from "@/lib/site";

const links = [
  ["/servicii/creare-site/", "Creare site"], ["/servicii/instalare-windows/", "Instalare Windows"],
  ["/#proiecte", "Proiecte"], ["/#experienta", "Experiență"], ["/#intrebari", "Întrebări"],
] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); button.current?.focus(); } };
    const out = (e: PointerEvent) => { if (!(e.target as Element).closest(".site-head")) setOpen(false); };
    addEventListener("keydown", key); addEventListener("pointerdown", out);
    return () => { removeEventListener("keydown", key); removeEventListener("pointerdown", out); };
  }, [open]);
  return (
    <header className="site-head">
      <Link className="brand" href="/"><span className="brand-hole" aria-hidden="true" />Mario-Alexandru Soloviov</Link>
      <button ref={button} className="menu-btn" type="button" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? "Închide" : "Meniu"}</button>
      <nav id="nav" aria-label="Navigație principală" data-open={open} onClick={(e) => { if ((e.target as Element).closest("a")) setOpen(false); }}>
        {links.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
        <a className="nav-mail" href={`mailto:${EMAIL}`}>Scrieți-mi</a>
      </nav>
    </header>
  );
}
