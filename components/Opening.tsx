"use client";
import { useEffect, useRef, useState } from "react";
import type { HoleScene } from "@/lib/hole-scene";
import { mail } from "@/lib/site";
import { Obj } from "./Bits";

export default function Opening() {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const inside = useRef<HTMLElement>(null);
  const sync = useRef<() => void>(() => {});
  const play = useRef(true);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const el = root.current!, cv = canvas.current!, over = inside.current!;
    let scene: HoleScene | null = null;
    let gone = false, visible = true, progress = 0;
    const cleanup: (() => void)[] = [];
    const on = (t: EventTarget, n: string, f: (e: never) => void) => {
      t.addEventListener(n, f as EventListener, { passive: true });
      cleanup.push(() => t.removeEventListener(n, f as EventListener));
    };

    sync.current = () => scene?.setRunning(play.current && visible && progress < 0.62 && !document.hidden);

    /* Scroll: the hole opens until the page is inside it. */
    const scroll = () => {
      if (reduced.matches) { over.style.clipPath = ""; over.inert = false; progress = 0; return; }
      progress = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / (el.offsetHeight - innerHeight)));
      scene?.setHeld(progress > 0.01);
      const w = cv.clientWidth, h = cv.clientHeight;
      const c = scene?.hole() ?? { x: w * 0.74, y: h * 0.56 };
      const p = Math.min(1, progress / 0.6);
      const reach = Math.hypot(Math.max(c.x, w - c.x), Math.max(c.y, h - c.y));
      over.style.clipPath = p >= 1 ? "none" : `circle(${(p * p * reach).toFixed(1)}px at ${c.x.toFixed(1)}px ${c.y.toFixed(1)}px)`;
      over.style.setProperty("--in", String(Math.min(1, Math.max(0, (p - 0.78) / 0.22))));
      over.inert = p < 0.8;
      sync.current();
    };

    const motion = () => {
      play.current = !reduced.matches;
      setPlaying(play.current);
      scroll();
      sync.current();
    };
    motion();
    on(reduced, "change", motion);
    on(window, "scroll", scroll);
    on(document, "visibilitychange", () => sync.current());

    void (async () => {
      try {
        const { createHoleScene } = await import("@/lib/hole-scene");
        await document.fonts.ready;
        if (gone) return;
        const s = createHoleScene(cv, [copy.current!, document.querySelector<HTMLElement>(".site-head")!]);
        scene = s;
        let size = `${cv.clientWidth}x${cv.clientHeight}`;
        const ro = new ResizeObserver(() => {
          const next = `${cv.clientWidth}x${cv.clientHeight}`;
          if (next !== size) { size = next; s.resize(); scroll(); }
        });
        ro.observe(cv);
        const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync.current(); });
        io.observe(cv);
        const move = (e: PointerEvent) => { const b = cv.getBoundingClientRect(); s.pointTo(e.clientX - b.left, e.clientY - b.top); };
        on(el, "pointermove", (e: PointerEvent) => { if (e.pointerType === "mouse") move(e); });
        on(el, "pointerdown", move);
        cleanup.push(() => { ro.disconnect(); io.disconnect(); s.dispose(); scene = null; });
        if (!play.current) { s.setRunning(true); s.setRunning(false); }
        scroll();
        sync.current();
        setReady(true);
      } catch { /* No WebGL: the blue opening with its drawn hole stays in place. */ }
    })();
    return () => { gone = true; cleanup.forEach((f) => f()); };
  }, []);

  const toggle = () => { play.current = !play.current; setPlaying(play.current); sync.current(); };

  return (
    <div className="opening" ref={root}>
      <div className="stage">
        <section className="hero" aria-labelledby="titlu">
          <div className={`flat-hole${ready ? " is-off" : ""}`} aria-hidden="true" />
          <canvas ref={canvas} aria-hidden="true" />
          <div className="hero-copy" ref={copy}>
            <h1 id="titlu">Site-uri de prezentare pentru afaceri din România</h1>
            <p>Sunt Mario, dezvoltator web din Iași. Construiesc de la zero site-uri rapide, care arată bine și pe telefon.</p>
            <div className="actions">
              <a className="btn" href={mail("Ofertă site de prezentare")}>Cereți o ofertă</a>
              <a className="btn btn-plain" href="#exemplu">Vedeți un exemplu</a>
            </div>
          </div>
          {ready && (
            <button className="pause" type="button" onClick={toggle}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={playing ? "M8 5h3v14H8zM13.5 5h3v14h-3z" : "M8 5v14l11-7z"} /></svg>
              {playing ? "Oprește animația" : "Pornește animația"}
            </button>
          )}
        </section>
        <section className="inside" ref={inside} aria-labelledby="pret">
          <div className="drift" aria-hidden="true">{["magazin", "cafea", "jalon", "foarfeca", "lada"].map((n) => <span key={n}><Obj name={n} size={300} eager /></span>)}</div>
          <div className="inside-copy">
            <h2 id="pret">De la 800&nbsp;de&nbsp;lei, cu&nbsp;preț&nbsp;fix</h2>
            <dl>
              <div><dt>0 lei avans</dt><dd>Plătiți la livrare, după ce ați văzut și aprobat site-ul.</dd></div>
              <div><dt>0 lei pe lună</dt><dd>Niciun abonament către mine. Domeniul se plătește separat, anual, la registrar.</dd></div>
              <div><dt>Câteva zile</dt><dd>De regulă, de la primirea textelor și a fotografiilor.</dd></div>
            </dl>
          </div>
        </section>
      </div>
    </div>
  );
}
