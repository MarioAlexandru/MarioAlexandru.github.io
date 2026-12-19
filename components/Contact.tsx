import { INSTAGRAM, LINKEDIN, mail } from "@/lib/site";
import { Obj } from "./Bits";
import CopyMail from "./CopyMail";

interface Props { title?: string; text?: string; subject?: string }

export default function Contact({
  title = "Spuneți-mi ce face afacerea dumneavoastră",
  text = "Vă răspund cu un preț fix. Dacă aveți deja un site sau o pagină de Facebook, trimiteți și linkul.",
  subject = "Ofertă site de prezentare",
}: Props) {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-t">
      <div className="wrap">
        <h2 id="contact-t">{title}</h2>
        <p>{text}</p>
        <a className="big-mail" href={mail(subject)}>contact@<wbr />mariosoloviov.me</a>
        <div className="actions">
          <a className="btn" href={mail(subject)}>Scrieți un e-mail</a>
          <CopyMail />
        </div>
        <ul className="social">
          <li><a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a></li>
          <li><a href={INSTAGRAM} target="_blank" rel="noreferrer">Instagram, Moonbox Games</a></li>
        </ul>
      </div>
      <div className="sink" aria-hidden="true"><Obj name="masina" size={220} /></div>
    </section>
  );
}
