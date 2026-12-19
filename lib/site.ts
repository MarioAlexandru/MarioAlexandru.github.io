export const SITE = "https://mariosoloviov.me";
export const NAME = "Mario-Alexandru Soloviov";
export const EMAIL = "contact@mariosoloviov.me";
export const LINKEDIN = "https://www.linkedin.com/in/mario-alexandru-soloviov-91984025b";
export const INSTAGRAM = "https://www.instagram.com/moonboxgames";
export const GAME = "https://www.roblox.com/games/103518367439844/Black-Hole-Evolution";
export const mail = (subject: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

export type QA = { q: string; a: string };

export const homeFaq: QA[] = [
  { q: "Cât durează realizarea unui site de prezentare?", a: "De regulă, câteva zile de la primirea textelor și a fotografiilor. Termenul exact îl stabilim în ofertă, înainte de începerea lucrării." },
  { q: "Trebuie să fiu din Iași ca să lucrăm împreună?", a: "Nu. Site-urile le livrez online, pentru afaceri din toată România. Doar instalarea de Windows este locală, în Iași, pentru că presupune acces fizic la calculator." },
  { q: "Ce costuri mai apar după lansarea site-ului?", a: "Domeniul (de exemplu, un domeniu .ro) se plătește anual, direct la registrar. Găzduirea unui site de prezentare poate fi gratuită. Nu plătiți niciun abonament lunar către mine." },
  { q: "Pot modifica site-ul ulterior?", a: "Da. Modificările mici, cum ar fi un preț, un program de lucru sau o fotografie, le fac la cerere. Pentru schimbări mai mari stabilim prețul înainte de a începe." },
  { q: "Cum se face plata?", a: "Plata se face la livrare, după ce ați văzut și aprobat site-ul. Pentru site-urile de prezentare nu cer avans." },
];

export const faqSchema = (items: QA[]) => ({
  "@type": "FAQPage",
  mainEntity: items.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});

// Who runs the site. Every page carries this, so search engines and AI tools can tie the services to one person.
export const identity = [
    { "@type": "WebSite", "@id": `${SITE}/#website`, url: `${SITE}/`, name: NAME, alternateName: "Mario Soloviov", inLanguage: "ro", publisher: { "@id": `${SITE}/#person` } },
    {
      "@type": "Person", "@id": `${SITE}/#person`, name: NAME, alternateName: "Mario Soloviov", url: SITE, email: EMAIL, jobTitle: "Dezvoltator web",
      address: { "@type": "PostalAddress", addressLocality: "Iași", addressCountry: "RO" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Universitatea „Alexandru Ioan Cuza” din Iași" },
      sameAs: [LINKEDIN, INSTAGRAM], knowsAbout: ["Next.js", "React", "TypeScript", "Roblox", "Blender"],
    },
    {
      "@type": "ProfessionalService", "@id": `${SITE}/#business`, name: `${NAME} — site-uri de prezentare`, url: SITE, email: EMAIL, image: `${SITE}/og.png`,
      founder: { "@id": `${SITE}/#person` }, areaServed: { "@type": "Country", name: "România" },
      address: { "@type": "PostalAddress", addressLocality: "Iași", addressCountry: "RO" }, priceRange: "80–800+ lei",
      makesOffer: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Creare site de prezentare", url: `${SITE}/servicii/creare-site/` }, priceSpecification: { "@type": "PriceSpecification", minPrice: 800, priceCurrency: "RON" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Instalare Windows 11 + Office în Iași", url: `${SITE}/servicii/instalare-windows/` }, price: 80, priceCurrency: "RON" },
      ],
    },
];

export const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    ...identity,
    { "@type": "VideoGame", name: "Black Hole Evolution", url: GAME, gamePlatform: "Roblox", author: { "@id": `${SITE}/#person` } },
    faqSchema(homeFaq),
  ],
};

export const pageMeta = (path: string, title: string, description: string) => ({
  title, description, alternates: { canonical: path },
  openGraph: { type: "website" as const, locale: "ro_RO", siteName: NAME, url: path, title, description, images: [{ url: "/og.png", width: 1200, height: 630, alt: title }] },
});
