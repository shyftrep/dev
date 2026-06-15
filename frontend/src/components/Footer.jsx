import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Instagram, Facebook } from "lucide-react";

const regions = [
  "Greven", "Emsdetten", "Münster", "Altenberge", "Nordwalde", "Saerbeck",
  "Telgte", "Rheine", "Ibbenbüren", "Steinfurt", "Osnabrück", "Münsterland"
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface mt-32">
      <div className="container-wide py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">Jasmin Harb · HYLA Beraterin</p>
            <h3 className="mt-6 font-display text-3xl md:text-4xl tracking-tight text-balance">
              Ein gesünderes Zuhause beginnt mit einem Gespräch.
            </h3>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
              Persönliche Vorführungen in Greven, Münster, Emsdetten, Rheine und dem gesamten Münsterland — kostenlos und unverbindlich.
            </p>
            <div className="mt-8 space-y-3 text-sm">
              <a href="tel:+4915112345678" className="flex items-center gap-3 text-foreground hover:text-accent transition">
                <Phone size={15} /> +49 (0) 151 12345678
              </a>
              <a href="mailto:jasmin@hyla-muensterland.de" className="flex items-center gap-3 text-foreground hover:text-accent transition">
                <Mail size={15} /> jasmin@hyla-muensterland.de
              </a>
              <p className="flex items-center gap-3 text-muted-foreground">
                <MapPin size={15} /> 48268 Greven, Nordrhein-Westfalen
              </p>
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Navigation</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li><Link to="/" className="hover:text-accent transition">Startseite</Link></li>
              <li><Link to="/ueber-mich" className="hover:text-accent transition">Über Mich</Link></li>
              <li><Link to="/hyla-est-defender" className="hover:text-accent transition">HYLA EST Defender</Link></li>
              <li><Link to="/karriere" className="hover:text-accent transition">Karriere</Link></li>
              <li><Link to="/termin" className="hover:text-accent transition">Termin buchen</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Vorführungen im Münsterland</p>
            <ul className="mt-5 grid grid-cols-2 gap-y-2 text-sm text-muted-foreground">
              {regions.map((r) => (
                <li key={r} className="hover:text-foreground transition">· {r}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse gap-6 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Jasmin Harb · Selbstständige HYLA Beraterin · Greven. Alle Rechte vorbehalten.
          </p>
          <div className="flex items-center gap-5">
            <a href="#" aria-label="Instagram" className="text-muted-foreground hover:text-accent transition"><Instagram size={16} /></a>
            <a href="#" aria-label="Facebook" className="text-muted-foreground hover:text-accent transition"><Facebook size={16} /></a>
            <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition">Impressum</a>
            <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition">Datenschutz</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
