import { Link } from "react-router-dom";
import { ArrowRight, Heart, Sparkles, Users, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/Reveal";
import ChapterMark from "@/components/editorial/ChapterMark";
import PullQuote from "@/components/editorial/PullQuote";
import { FinalCTA } from "@/pages/Home";

const PORTRAIT = "https://images.pexels.com/photos/7318795/pexels-photo-7318795.jpeg";
const LIFESTYLE = "https://images.unsplash.com/photo-1585128792020-803d29415281";
const LIVING = "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92";

const values = [
  { icon: Heart, title: "Nähe", desc: "Persönlich. Vor Ort. Ohne anonyme Hotline." },
  { icon: ShieldCheck, title: "Vertrauen", desc: "Ehrliche Beratung statt Verkaufsdruck." },
  { icon: Sparkles, title: "Authentizität", desc: "Ich empfehle nur, woran ich selbst glaube." },
  { icon: Users, title: "Begleitung", desc: "Auch nach dem Termin persönlich erreichbar." },
];

export default function UeberMich() {
  return (
    <div>
      {/* ───────── HERO — editorial cover spread ───────── */}
      <section className="relative pt-28 md:pt-40" data-testid="ueber-hero">
        <div className="container-wide">
          <div className="grid items-end gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="eyebrow-serif">Porträt — Greven, Münsterland</p>
                <h1 className="mt-4 font-display text-[44px] leading-[1.02] tracking-tight sm:text-6xl lg:text-[88px] text-balance">
                  Hallo, ich bin <em className="font-serif-soft italic text-accent">Jasmin.</em>
                </h1>
              </Reveal>
              <Reveal delay={120}>
                <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                  Selbstständige HYLA Beraterin aus Greven — und Begleiterin für Familien, Haustierbesitzer und Allergiker im gesamten Münsterland, die ihr Zuhause auf eine völlig neue Art sauber halten möchten.
                </p>
              </Reveal>
            </div>
            <Reveal className="lg:col-span-5" delay={140}>
              <div className="relative overflow-hidden rounded-[2rem] border border-border">
                <img src={PORTRAIT} alt="Portrait Jasmin Harb" className="h-[640px] w-full object-cover" />
                {/* magazine masthead overlay */}
                <div className="absolute left-6 top-6 rounded-full border border-background/40 bg-background/20 px-4 py-2 text-[10px] uppercase tracking-[0.32em] text-background backdrop-blur">
                  Ausgabe 01 · 2026
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────── CHAPTER I — Drop cap intro ───────── */}
      <section className="py-32 md:py-44" data-testid="ueber-chapter-1">
        <div className="container-narrow">
          <Reveal>
            <ChapterMark numeral="I" label="Wer ich bin" />
          </Reveal>
          <Reveal delay={120}>
            <p className="drop-cap mt-16 max-w-3xl text-[19px] leading-[1.75] text-foreground/85 sm:text-xl">
              Ich bin Jasmin — selbstständige HYLA Beraterin aus Greven, im Herzen des Münsterlands. Ich glaube daran, dass ein Zuhause mehr ist als nur ein Ort: Es ist der Raum, in dem wir atmen, leben und uns regenerieren. Genau deshalb begeistert mich, was der HYLA EST Defender möglich macht — eine andere Art, Sauberkeit zu denken.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ───────── CHAPTER II — Magazine spread with side image ───────── */}
      <section className="relative overflow-hidden bg-surface py-32 md:py-44" data-testid="ueber-chapter-2">
        <div className="container-wide">
          <div className="grid items-center gap-16 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="overflow-hidden rounded-[2rem]">
                <img src={LIVING} alt="Wohnzimmer Vorführung" className="h-[600px] w-full object-cover" />
              </div>
            </Reveal>
            <div className="lg:col-span-7 lg:pl-6">
              <Reveal>
                <ChapterMark numeral="II" label="Meine Motivation" />
              </Reveal>
              <Reveal delay={120}>
                <h2 className="mt-10 font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl text-balance">
                  Warum <em className="font-serif-soft italic text-muted-foreground">HYLA?</em>
                </h2>
              </Reveal>
              <Reveal delay={180}>
                <p className="mt-8 max-w-xl text-[17px] leading-[1.75] text-foreground/85">
                  Mein erster Kontakt mit HYLA war eine Vorführung in meinem eigenen Wohnzimmer. Was ich im Wasser sah, veränderte meinen Blick auf Sauberkeit grundlegend. Seitdem bringe ich diese Erfahrung zu Familien in <span className="text-foreground">Greven, Münster, Emsdetten</span> und der gesamten Region — mit echtem Interesse, nicht mit Verkaufsdruck.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── CHAPTER III — Pull quote ───────── */}
      <section className="py-32 md:py-44" data-testid="ueber-chapter-3">
        <div className="container-narrow">
          <Reveal>
            <ChapterMark numeral="III" label="Was mich antreibt" />
          </Reveal>
          <Reveal delay={120}>
            <PullQuote attribution="Jasmin Harb" className="mt-16">
              Der ehrliche Moment. Wenn Menschen den Unterschied spüren — die Raumluft, die Sauberkeit der Polster, die Ruhe in der Nase eines Allergikers. Beratung bedeutet zuzuhören, zu erklären und zu begleiten. Auch nach dem Termin.
            </PullQuote>
          </Reveal>
        </div>
      </section>

      {/* ───────── CHAPTER IV — Audience as editorial list ───────── */}
      <section className="bg-foreground py-32 md:py-44 text-background" data-testid="ueber-chapter-4">
        <div className="container-narrow">
          <Reveal>
            <div className="flex items-end gap-6">
              <span className="roman text-[120px] leading-[0.85] sm:text-[160px] lg:text-[200px] text-accent">IV</span>
              <span className="pb-6 text-[10px] font-medium uppercase tracking-[0.32em] text-background/60">Für wen</span>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="mt-10 font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl text-balance text-background">
              Für Menschen, die <em className="font-serif-soft italic text-accent">genau hinschauen.</em>
            </h2>
          </Reveal>
          <Reveal delay={180}>
            <ul className="mt-16 divide-y divide-background/15 border-y border-background/15">
              {[
                { name: "Familien mit Kindern", note: "Saubere Räume für ein gesundes Aufwachsen" },
                { name: "Haustierbesitzer", note: "Tierhaare, Gerüche, Allergene — sicher gebunden" },
                { name: "Allergiker", note: "Spürbar reinere Raumluft, jeden Tag" },
                { name: "Gesundheitsbewusste", note: "Wohlbefinden beginnt zuhause" },
                { name: "Überall im Münsterland", note: "Münster · Telgte · Saerbeck · Rheine · Osnabrück" },
              ].map((c, i) => (
                <li key={c.name} className="grid grid-cols-12 items-baseline gap-3 py-7">
                  <span className="col-span-2 number-mark text-sm sm:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                  <span className="col-span-10 font-display text-2xl tracking-tight sm:col-span-5 sm:text-3xl">{c.name}</span>
                  <span className="col-span-12 hidden flex-1 border-b border-dotted border-background/25 translate-y-[-6px] sm:col-span-3 sm:block" />
                  <span className="col-span-12 text-sm text-background/70 sm:col-span-3 sm:text-right">{c.note}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ───────── VALUES — vertical column rule list (not a card grid) ───────── */}
      <section className="py-32 md:py-44" data-testid="ueber-values">
        <div className="container-wide">
          <div className="grid items-start gap-16 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow-stamp">Werte</p>
              <h2 className="mt-6 font-display text-5xl leading-[1.02] tracking-tight sm:text-6xl text-balance">
                Beratung, die <em className="font-serif-soft italic text-accent">im Wohnzimmer</em> beginnt.
              </h2>
              <p className="mt-8 max-w-md text-base leading-relaxed text-muted-foreground">
                Vier Prinzipien, die meine Arbeit als HYLA Beraterin in Greven und im Münsterland prägen.
              </p>
            </Reveal>

            <Reveal className="lg:col-span-7" delay={120}>
              <div className="relative space-y-12 border-l border-border pl-10">
                {values.map((v, i) => (
                  <div key={v.title} className="relative">
                    <span className="absolute -left-[44px] top-2 flex h-7 w-7 items-center justify-center rounded-full border border-border bg-background">
                      <v.icon size={13} strokeWidth={1.6} className="text-accent" />
                    </span>
                    <div className="flex items-baseline gap-4">
                      <span className="number-mark text-sm">0{i + 1}</span>
                      <h3 className="font-display text-3xl tracking-tight sm:text-4xl">{v.title}</h3>
                    </div>
                    <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-[17px]">{v.desc}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────── PROMISE ───────── */}
      <section className="bg-surface py-32 md:py-44" data-testid="ueber-promise">
        <div className="container-wide grid items-center gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="overflow-hidden rounded-[2rem] border border-border">
              <img src={LIFESTYLE} alt="Modernes Zuhause im Münsterland" className="h-[560px] w-full object-cover" />
            </div>
          </Reveal>
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow-serif">Ein Versprechen</p>
              <p className="mt-6 font-serif-soft text-4xl italic leading-[1.15] tracking-tight sm:text-5xl text-balance">
                „Mir geht es nicht darum, etwas zu verkaufen. Mir geht es darum, dass Sie das Gefühl haben: Hier ist jemand, der wirklich zuhört — und Ihr Zuhause versteht.“
              </p>
              <p className="mt-8 text-[11px] uppercase tracking-[0.32em] text-muted-foreground">— Jasmin Harb, Greven</p>
              <div className="mt-10">
                <Button asChild size="lg" variant="gold" data-testid="ueber-cta-termin">
                  <Link to="/termin">Persönlichen Termin anfragen <ArrowRight size={16} /></Link>
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}
