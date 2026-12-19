import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import ServicePage, { type Service } from "@/components/ServicePage";

const path = "/servicii/creare-site/";
const title = "Creare site de prezentare de la 800 de lei";
const description = "Site de prezentare pentru afacerea dumneavoastră, de la 800 de lei: preț fix, fără avans, plată la livrare. Livrat online în toată România.";
export const metadata: Metadata = pageMeta(path, title, description);

const service: Service = {
  path, crumb: "Creare site", art: "magazin",
  title: "Creare site de prezentare, de\u00a0la\u00a0800\u00a0de\u00a0lei",
  lead: "Un site care spune clar ce faceți, unde vă aflați și cum vă pot contacta clienții. Îl construiesc de la zero și îl livrez online, oriunde în România.",
  cta: "Cereți o ofertă", subject: "Ofertă site de prezentare",
  schema: { name: "Creare site de prezentare", serviceType: "Creare site web", areaServed: { "@type": "Country", name: "România" }, offers: { "@type": "Offer", priceCurrency: "RON", priceSpecification: { "@type": "PriceSpecification", minPrice: 800, priceCurrency: "RON" } } },
  terms: [["Site de prezentare", "de la 800 de lei"], ["Găzduire", "0 lei/lună"], ["Termen de livrare", "câteva zile"], ["Avans", "0 lei"], ["Plata", "la livrare, după aprobare"]],
  termsNote: "Prețul este fix și îl aflați înainte de start. Domeniul se plătește separat, anual, la registrar.",
  includesTitle: "Ce include un site de prezentare",
  fit: "Este potrivit pentru saloane, clinici, service-uri auto, restaurante, birouri de avocatură sau de contabilitate și alte afaceri locale care au nevoie de o prezență clară și credibilă pe internet.",
  includes: ["Design propriu, adaptat afacerii dumneavoastră, nu un șablon cumpărat", "Pagini pentru acasă, servicii, despre și contact, structurate clar", "Date de contact vizibile și hartă Google, dacă aveți un sediu fizic", "Adaptare completă pentru telefon, tabletă și calculator", "Optimizare de bază pentru Google: titluri, descrieri și structură corectă", "Încărcare rapidă, prin pagini statice, fără bază de date", "Găzduire gratuită sau la cost minim, pe domeniul dumneavoastră", "Texte redactate împreună, pe baza informațiilor furnizate de dumneavoastră"],
  stepsTitle: "Cum decurge colaborarea",
  steps: [["Discutăm prin e-mail", "Îmi spuneți ce face afacerea dumneavoastră și ce vă doriți de la site."], ["Primiți un preț fix", "Aflați prețul total și termenul de livrare înainte să încep. Prețul nu se schimbă pe parcurs."], ["Vedeți și ajustăm", "Primiți un link de test și îmi spuneți ce schimbăm: texte, fotografii, culori sau structură."], ["Lansăm site-ul", "Îl public pe domeniul dumneavoastră, iar plata se face după ce ați aprobat rezultatul."]],
  extra: { title: "Construit în Next.js, React și TypeScript", text: "Rezultatul este un site static, rapid și ușor de întreținut, fără actualizări lunare de pluginuri și fără riscurile de securitate ale unei baze de date. Acest site este construit cu aceleași tehnologii." },
  faqTitle: "Întrebări despre site-uri",
  faq: [
    { q: "Cât costă un site de prezentare?", a: "Prețul de pornire este de 800 de lei. Prețul total depinde de numărul de pagini și de funcțiile dorite și îl stabilim înainte de începerea lucrării, într-o ofertă cu preț fix." },
    { q: "În cât timp este gata site-ul?", a: "De regulă, în câteva zile de la primirea textelor și a fotografiilor. Termenul exact este trecut în ofertă." },
    { q: "Trebuie să fiu din Iași?", a: "Nu. Colaborarea se desfășoară integral online, pentru afaceri din toată România: discuția, reviziile și lansarea se fac prin e-mail și pe un link de test." },
    { q: "Ce trebuie să vă trimit eu?", a: "Informațiile de bază despre afacere: ce servicii oferiți, prețurile, programul, datele de contact și, dacă aveți, fotografii. Textele le redactăm împreună, pe baza acestor informații." },
    { q: "Există costuri lunare după lansare?", a: "Nu plătiți niciun abonament lunar către mine. Domeniul se plătește anual, direct la registrar, iar găzduirea unui site de prezentare poate fi gratuită." },
    { q: "Cum se face plata?", a: "Plata se face la livrare, după ce ați văzut și aprobat site-ul. Nu cer avans." },
  ],
};

export default function Page() { return <ServicePage s={service} />; }
