"use client";
import { useRef, useState, type KeyboardEvent } from "react";
import { Obj } from "./Bits";

const samples = [
  { id: "auto", tab: "Service auto", name: "Garaj Nord", title: "Mașina gata când am promis", text: "Revizii, frâne și diagnoză, cu deviz înainte de lucrare.", cta: "Programați o revizie", rows: [["Schimb de ulei", "180 lei"], ["Plăcuțe de frână", "240 lei"], ["Diagnoză", "100 lei"]], img: "masina" },
  { id: "salon", tab: "Salon", name: "Salon Mara", title: "Tunsori care cresc frumos", text: "Tuns, vopsit și îngrijire, pe bază de programare.", cta: "Alegeți o oră", rows: [["Tuns și coafat", "120 lei"], ["Vopsit", "260 lei"], ["Tratament", "90 lei"]], img: "foarfeca" },
  { id: "pizza", tab: "Restaurant", name: "La Cuptor", title: "Pizza pe vatră, în fiecare seară", text: "Aluat dospit 48 de ore și ingrediente din piață.", cta: "Rezervați o masă", rows: [["Margherita", "34 lei"], ["Diavola", "39 lei"], ["Quattro", "42 lei"]], img: "pizza" },
  { id: "conta", tab: "Contabilitate", name: "Bilanț Clar", title: "Contabilitate fără surprize", text: "Pentru firme mici și PFA, cu raport în fiecare lună.", cta: "Cereți o discuție", rows: [["PFA", "200 lei/lună"], ["SRL", "450 lei/lună"], ["Salarizare", "40 lei/om"]], img: "calculator" },
] as const;

export default function Samples() {
  const [at, setAt] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const key = (e: KeyboardEvent) => {
    const n = samples.length;
    const to = { ArrowRight: (at + 1) % n, ArrowLeft: (at + n - 1) % n, Home: 0, End: n - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    setAt(to);
    tabs.current[to]?.focus();
  };
  return (
    <div className="samples">
      <div className="tabs" role="tablist" aria-label="Tipul afacerii" onKeyDown={key}>
        {samples.map((s, i) => (
          <button key={s.id} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`tab-${s.id}`} aria-controls={`panou-${s.id}`}
            aria-selected={i === at} tabIndex={i === at ? 0 : -1} onClick={() => setAt(i)}>
            <Obj name={s.img} size={72} />{s.tab}
          </button>
        ))}
      </div>
      <div className="screens">
        {samples.map((s, i) => (
          <div key={s.id} role="tabpanel" id={`panou-${s.id}`} aria-labelledby={`tab-${s.id}`} className={`screen-set s-${s.id}`} data-on={i === at} inert={i !== at}>
            {(["desk", "phone"] as const).map((kind) => (
              <div key={kind} className={kind}>
                <div className="mini">
                  <div className="mini-top"><b>{s.name}</b><span>Servicii</span><span>Prețuri</span><span>Contact</span></div>
                  <div className="mini-hero">
                    <div><p className="mini-title">{s.title}</p><p>{s.text}</p><span className="mini-btn">{s.cta}</span></div>
                    <Obj name={s.img} size={420} />
                  </div>
                  <ul>{s.rows.map(([a, b]) => <li key={a}><span>{a}</span><b>{b}</b></li>)}</ul>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
      <p className="note">Afacerile și prețurile din aceste exemple sunt fictive.</p>
    </div>
  );
}
