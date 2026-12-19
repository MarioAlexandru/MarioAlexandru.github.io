import type { Metadata, Viewport } from "next";
import { Gabarito, Onest } from "next/font/google";
import Link from "next/link";
import Header from "@/components/Header";
import { EMAIL, NAME, SITE } from "@/lib/site";
import "./globals.css";

const display = Gabarito({ subsets: ["latin", "latin-ext"], variable: "--font-display", display: "swap" });
const text = Onest({ subsets: ["latin", "latin-ext"], variable: "--font-text", display: "swap" });

const title = "Site-uri de prezentare pentru afaceri din România";
export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: `${title} — ${NAME}`, template: `%s — ${NAME}` },
  description: "Creare site de prezentare pentru afaceri din toată România, de la 800 de lei, cu plată la livrare. Instalare Windows 11 în Iași, 80 de lei.",
  authors: [{ name: NAME, url: SITE }],
  creator: NAME,
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website", locale: "ro_RO", siteName: NAME, url: "/", title,
    description: "Site de prezentare de la 800 de lei, livrat online oriunde în România. Instalare Windows 11 în Iași, 80 de lei.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${NAME}: site-uri de prezentare pentru afaceri din România` }],
  },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#8cc4ff", viewportFit: "cover" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" className={`${display.variable} ${text.variable}`} data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#continut">Sari la conținut</a>
        <Header />
        <main id="continut">{children}</main>
        <footer className="foot">
          <p>© 2026 {NAME}, Iași, România</p>
          <nav aria-label="Subsol">
            <Link href="/servicii/creare-site/">Creare site de prezentare</Link>
            <Link href="/servicii/instalare-windows/">Instalare Windows 11 în Iași</Link>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </nav>
        </footer>
      </body>
    </html>
  );
}
