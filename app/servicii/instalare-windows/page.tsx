import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import ServicePage, { type Service } from "@/components/ServicePage";

const path = "/servicii/instalare-windows/";
const title = "Instalare Windows 11 + Office în Iași, 80 de lei";
const description = "Instalare curată de Windows 11 și Microsoft Office în Iași, 80 de lei, cu toate driverele incluse. De obicei, gata în aceeași zi.";
export const metadata: Metadata = pageMeta(path, title, description);

const service: Service = {
  path, crumb: "Instalare Windows", art: "laptop", title: title.replace("80 de lei", "80\u00a0de\u00a0lei"),
  lead: "Instalare curată de Windows 11 și Microsoft Office pe laptop sau PC, cu toate driverele incluse. De obicei, calculatorul este gata în aceeași zi.",
  cta: "Cereți o instalare", subject: "Instalare Windows 11 în Iași",
  schema: { name: "Instalare Windows 11 + Office în Iași", serviceType: "Instalare sistem de operare", areaServed: { "@type": "City", name: "Iași" }, offers: { "@type": "Offer", price: 80, priceCurrency: "RON", availability: "https://schema.org/InStock" } },
  terms: [["Windows 11 + Office, instalare curată", "80 de lei"], ["Drivere video, sunet și rețea", "incluse"], ["Termen obișnuit", "aceeași zi"], ["Deplasare la domiciliu", "în funcție de zonă"]],
  termsNote: "Serviciul este disponibil doar în Iași, pentru că presupune acces fizic la calculator.",
  includesTitle: "Ce include instalarea",
  fit: "O instalare curată este soluția potrivită atunci când calculatorul a devenit lent, apar erori frecvente sau ați cumpărat un laptop ori un PC fără sistem de operare instalat.",
  includes: ["Windows 11 instalat curat, fără programe inutile preinstalate", "Microsoft Office instalat și configurat", "Toate driverele instalate: placă video, sunet și rețea", "Programe de bază: browser, cititor de PDF-uri și arhivator", "Verificare finală împreună, la predarea calculatorului"],
  stepsTitle: "Cum procedăm",
  steps: [["Scrieți-mi un e-mail", "Spuneți-mi ce model de laptop sau PC aveți și ce problemă întâmpinați."], ["Stabilim întâlnirea", "Ne întâlnim în Iași sau, contra unui cost suplimentar în funcție de zonă, mă deplasez la domiciliul dumneavoastră."], ["Instalez și verificăm", "Instalez Windows 11, Office și driverele, apoi verificăm împreună sunetul, rețeaua, imaginea și programele de bază."]],
  faqTitle: "Întrebări despre instalare",
  faq: [
    { q: "Cât costă instalarea de Windows 11 în Iași?", a: "Prețul este fix: 80 de lei pentru instalarea curată de Windows 11 și Office, cu toate driverele incluse. Deplasarea la domiciliu poate presupune un cost suplimentar, în funcție de zonă." },
    { q: "Cât durează instalarea?", a: "De obicei, calculatorul este gata în aceeași zi. Durata exactă depinde de viteza unității de stocare și de numărul de drivere necesare." },
    { q: "Ce include instalarea?", a: "Instalarea include Windows 11 curat, Microsoft Office instalat și configurat, toate driverele (video, sunet și rețea) și programele de bază: browser, cititor de PDF-uri și arhivator. La predare facem împreună o verificare finală." },
    { q: "Vă deplasați la domiciliu?", a: "Da, mă pot deplasa la domiciliu în Iași, contra unui cost suplimentar, în funcție de zonă. Stabilim detaliile prin e-mail, înainte de întâlnire." },
    { q: "Cum vă contactez pentru o instalare?", a: "Scrieți-mi la contact@mariosoloviov.me și spuneți-mi ce model de laptop sau PC aveți și ce problemă întâmpinați. Vă răspund cu detaliile și stabilim împreună întâlnirea." },
  ],
  contactTitle: "Spuneți-mi ce calculator aveți",
  contactText: "Scrieți-mi modelul și ce problemă întâmpinați. Vă răspund cu detaliile și stabilim întâlnirea.",
};

export default function Page() { return <ServicePage s={service} />; }
