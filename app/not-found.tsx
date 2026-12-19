import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Pagina nu există", robots: { index: false } };

export default function NotFound() {
  return <section className="lost"><h1>Pagina a fost înghițită</h1><p>Adresa nu există sau s-a schimbat.</p><Link className="btn btn-light" href="/">Mergeți la prima pagină</Link></section>;
}
