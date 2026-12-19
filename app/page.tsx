import Link from "next/link";
import { Faq, JsonLd, Obj } from "@/components/Bits";
import Contact from "@/components/Contact";
import Opening from "@/components/Opening";
import Samples from "@/components/Samples";
import { GAME, homeFaq, homeSchema, mail } from "@/lib/site";

const steps = [
  ["Discutăm prin e-mail", "Îmi spuneți ce face afacerea dumneavoastră și ce vă doriți de la site. Fără obligații."],
  ["Primiți un preț fix", "Aflați prețul total și termenul de livrare înainte să încep. Prețul nu se schimbă pe parcurs."],
  ["Vedeți și ajustăm", "Primiți un link de test și îmi spuneți ce schimbăm: texte, fotografii, culori sau structură."],
  ["Lansăm site-ul", "Îl public pe domeniul dumneavoastră. Plătiți la livrare, după ce ați aprobat rezultatul."],
];

export default function Home() {
  return (
    <>
      <JsonLd data={homeSchema} />
      <Opening />

      <section className="sample-band" id="exemplu" aria-labelledby="ex-t">
        <div className="wrap">
          <h2 id="ex-t">Cum ar putea arăta site-ul dumneavoastră</h2>
          <p className="lead">Alegeți un tip de afacere. Fiecare primește un design propriu, nu același șablon cu altă siglă.</p>
          <Samples />
        </div>
      </section>

      <section className="service wrap" id="servicii" aria-labelledby="site-t">
        <div className="service-main">
          <h2 id="site-t">Ce primiți pentru un site de prezentare</h2>
          <p className="price"><strong>de la 800 de lei</strong> Prețul total îl stabilim înainte de start.</p>
          <div className="actions">
            <a className="btn" href={mail("Ofertă site de prezentare")}>Cereți o ofertă</a>
            <Link className="btn btn-plain" href="/servicii/creare-site/">Detalii despre serviciu</Link>
          </div>
        </div>
        <ul className="included">
          <li><b>Design propriu,</b> adaptat afacerii dumneavoastră, fără șabloane cumpărate</li>
          <li><b>Paginile de care aveți nevoie:</b> acasă, servicii, despre și contact</li>
          <li><b>Contact la îndemână</b> și hartă Google, dacă aveți un sediu</li>
          <li><b>Optimizare</b> pentru telefon și pentru căutările pe Google</li>
          <li><b>Găzduire gratuită</b> sau la cost minim, pe domeniul dumneavoastră</li>
          <li><b>Texte scrise împreună,</b> pe baza informațiilor de la dumneavoastră</li>
        </ul>
      </section>

      <section className="windows" aria-labelledby="win-t">
        <div className="wrap">
          <div>
            <h2 id="win-t">Calculator lent? Instalez Windows&nbsp;11 și Office, în&nbsp;Iași</h2>
            <p>Instalare curată pe laptop sau PC, cu toate driverele și programele de bază. De obicei, calculatorul este gata în aceeași zi.</p>
            <p className="price"><strong>80 de lei</strong> Preț fix, drivere incluse. Deplasarea la domiciliu costă suplimentar, în funcție de zonă.</p>
            <Link className="btn" href="/servicii/instalare-windows/">Detalii despre instalare</Link>
          </div>
          <Obj name="laptop" size={560} />
        </div>
      </section>

      <section className="process wrap" id="proces" aria-labelledby="proc-t">
        <h2 id="proc-t">Cum lucrăm</h2>
        <ol>
          {steps.map(([t, d], i) => (
            <li key={t}><span className="dot" aria-hidden="true"><i>{i + 1}</i></span><h3>{t}</h3><p>{d}</p></li>
          ))}
        </ol>
      </section>

      <section className="game" id="proiecte" aria-labelledby="joc-t">
        <div className="wrap game-head">
          <h2 id="joc-t">Gaura neagră vine din jocul meu</h2>
          <div>
            <p>Black Hole Evolution este un joc publicat pe Roblox sub studioul meu, Moonbox Games. Începeți mic, înghițiți tot ce vă iese în cale și creșteți de la un parc până în spațiu, prin 10 lumi.</p>
            <a className="btn btn-light" href={GAME} target="_blank" rel="noreferrer">Jucați pe Roblox</a>
          </div>
        </div>
        <div className="game-art">
          <img src="/joc/orasul.webp" width="768" height="432" loading="lazy" alt="Grafică din joc: gaura neagră trage mașini, conuri și lăzi de pe o stradă din oraș" />
          <img src="/joc/inainte-dupa.webp" width="768" height="432" loading="lazy" alt="Grafică din joc, înainte și după: o gaură neagră mică în parc, apoi una uriașă în port" />
          <img src="/joc/sefi.webp" width="768" height="432" loading="lazy" alt="Grafică din joc: un turn de control furios este înghițit de gaura neagră" />
        </div>
      </section>

      <section className="more-work" aria-labelledby="lucrari-t">
        <div className="wrap">
          <h2 id="lucrari-t">Alte lucrări</h2>
          <article>
            <p className="figure">4,6<span> din 5</span></p>
            <div>
              <h3>Animații FPS în Blender</h3>
              <p>Animații de arme pentru jocuri FPS, livrate clienților prin Fiverr: 8 comenzi finalizate, cu un rating de 4,6 din 5. Prin același cont ofer și site-uri la comandă pentru clienți internaționali.</p>
              <a href={mail("Animații în Blender")}>Cereți detalii prin e-mail</a>
            </div>
          </article>
          <article>
            <p className="figure">Acest site</p>
            <div>
              <h3>Next.js, TypeScript și Three.js</h3>
              <p>Aceleași pagini statice pe care le livrez clienților, fără bază de date. Obiectele din deschidere sunt modelate în cod și desenate în timp real.</p>
              <a href="#continut">Înapoi la gaura neagră</a>
            </div>
          </article>
        </div>
      </section>

      <section className="path wrap" id="experienta" aria-labelledby="exp-t">
        <h2 id="exp-t">Experiență</h2>
        <ul className="jobs">
          <li><span>2025 – prezent</span><div><h3>Student la Informatică, UAIC Iași</h3><p>Universitatea „Alexandru Ioan Cuza” din Iași, Facultatea de Informatică, din octombrie 2025.</p></div></li>
          <li><span>2024 – prezent</span><div><h3>Game tester, GBTN</h3><p>Raportarea erorilor, verificarea remedierilor și sesiuni de test structurate.</p></div></li>
          <li><span>2024</span><div><h3>Customer service, CGS România</h3><p>Suport pentru clienți, între august și octombrie. De aici vine obișnuința de a răspunde clar și la timp.</p></div></li>
          <li><span>2019 – prezent</span><div><h3>Freelancer, Fiverr</h3><p>Animații 3D și site-uri livrate clienților internaționali. Lucrez și prin Freelancer.com.</p></div></li>
        </ul>
        <aside aria-labelledby="premii-t">
          <h2 id="premii-t">Premii</h2>
          <h3>InfoEducație 2023</h3><p>Premii la faza județeană, la secțiunile Pagini Web, Soft Educațional și Soft Utilitar.</p>
          <h3>Olimpiada de Tehnologia Informației</h3><p>Locul al II-lea la faza județeană, secțiunea C#, în 2022 și în 2023.</p>
        </aside>
      </section>

      <section className="questions" id="intrebari" aria-labelledby="faq-t">
        <div className="wrap"><h2 id="faq-t">Întrebări frecvente</h2><Faq items={homeFaq} /></div>
      </section>

      <Contact />
    </>
  );
}
