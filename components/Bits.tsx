import type { QA } from "@/lib/site";

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function Faq({ items }: { items: QA[] }) {
  return (
    <div className="faq">
      {items.map(({ q, a }) => (
        <details key={q} name="faq">
          <summary>{q}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg></summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}

export function Obj({ name, size = 360, eager = false }: { name: string; size?: number; eager?: boolean }) {
  return <img src={`/obiecte/${name}.webp`} width={size} height={size} alt="" loading={eager ? "eager" : "lazy"} decoding="async" />;
}
