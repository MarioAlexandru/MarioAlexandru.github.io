import Link from "next/link";
import { faqSchema, identity, mail, SITE, type QA } from "@/lib/site";
import { Faq, JsonLd, Obj } from "./Bits";
import Contact from "./Contact";

export interface Service {
  path: string; crumb: string; title: string; lead: string; cta: string; subject: string; art: string; schema: object;
  terms: [string, string][]; termsNote: string; includes: string[]; includesTitle: string; fit: string;
  stepsTitle: string; steps: [string, string][]; extra?: { title: string; text: string };
  faqTitle: string; faq: QA[]; contactTitle?: string; contactText?: string;
}

export default function ServicePage({ s }: { s: Service }) {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      ...identity,
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Acasă", item: `${SITE}/` }, { "@type": "ListItem", position: 2, name: s.crumb, item: `${SITE}${s.path}` }] },
      { "@type": "Service", "@id": `${SITE}${s.path}#service`, url: `${SITE}${s.path}`, provider: { "@id": `${SITE}/#business` }, ...s.schema },
      faqSchema(s.faq),
    ],
  };
  return (
    <>
      <JsonLd data={schema} />
      <section className="sub-hero">
        <div className="wrap">
          <div>
            <nav className="crumbs" aria-label="Fir de navigație"><Link href="/">Acasă</Link> / <Link href="/#servicii">Servicii</Link> / <span aria-current="page">{s.crumb}</span></nav>
            <h1>{s.title}</h1>
            <p>{s.lead}</p>
            <a className="btn" href={mail(s.subject)}>{s.cta}</a>
          </div>
          <div className="sub-art"><span aria-hidden="true" /><Obj name={s.art} size={520} eager /></div>
        </div>
      </section>
      <section className="terms wrap" aria-labelledby="pret-t">
        <h2 id="pret-t">Preț și condiții</h2>
        <div><dl>{s.terms.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl><p>{s.termsNote}</p></div>
      </section>
      <section className="service wrap" aria-labelledby="inc-t">
        <div className="service-main"><h2 id="inc-t">{s.includesTitle}</h2><p>{s.fit}</p></div>
        <ul className="included">{s.includes.map((x) => <li key={x}>{x}</li>)}</ul>
      </section>
      <section className="process wrap" data-count={s.steps.length} aria-labelledby="pas-t">
        <h2 id="pas-t">{s.stepsTitle}</h2>
        <ol>{s.steps.map(([t, d], i) => <li key={t}><span className="dot" aria-hidden="true"><i>{i + 1}</i></span><h3>{t}</h3><p>{d}</p></li>)}</ol>
      </section>
      {s.extra && <section className="extra"><div className="wrap"><h2>{s.extra.title}</h2><p>{s.extra.text}</p></div></section>}
      <section className="questions" aria-labelledby="faq-t"><div className="wrap"><h2 id="faq-t">{s.faqTitle}</h2><Faq items={s.faq} /></div></section>
      <Contact title={s.contactTitle} text={s.contactText} subject={s.subject} />
    </>
  );
}
