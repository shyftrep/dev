import { Link } from "react-router-dom";
import { ArrowRight, Clock, Users, Sparkles, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/Reveal";
import ChapterMark from "@/components/editorial/ChapterMark";
import EditorialIndex from "@/components/editorial/EditorialIndex";
import PullQuote from "@/components/editorial/PullQuote";
import { FinalCTA } from "@/pages/Home";

const LIFESTYLE = "https://images.unsplash.com/photo-1585128792020-803d29415281";

const pillars = [
  { title: "Flexibel arbeiten", desc: "Nebenberuflich oder hauptberuflich — Sie entscheiden, wie viel und wann." },
  { title: "Eigenes Team", desc: "Bauen Sie sich ein Team auf, das zu Ihnen passt — im Münsterland und darüber hinaus." },
  { title: "Persönliche Weiterentwicklung", desc: "Schulungen, Coaching und Begleitung von erfahrenen HYLA Partnern." },
  { title: "Attraktive Perspektiven", desc: "Faire Vergütung mit klarer Entwicklungsmöglichkeit." },
];

const timeline = [
  { step: "01", title: "Kennenlernen", desc: "Unverbindliches Gespräch — in Greven, Münster oder online. Sie lernen mich und HYLA in Ruhe kennen." },
  { step: "02", title: "Produktschulung", desc: "Sie werden persönlich eingearbeitet — Schritt für Schritt, ohne Druck, mit Raum für Fragen." },
  { step: "03", title: "Erste Vorführungen", desc: "Gemeinsam meistern wir Ihre ersten Termine — ich begleite Sie persönlich." },
  { step: "04", title: "Eigenes Business", desc: "Sie bauen sich Ihren eigenen Kundenstamm im Münsterland auf — mit Unterstützung statt Alleingang." },
];

export default function Karriere() {
  return (
    <div>
      {/* ───────── HERO ───────── */}
      <section className="relative pt-28 md:pt-40" data-testid="karriere-hero">
        <div className="container-wide">
          <Reveal>
            <p className="eyebrow-serif">HYLA Karriere · Greven · Münsterland</p>
            <h1 className="mt-4 font-display text-[44px] leading-[0.98] tracking-tight sm:text-7xl lg:text-[120px] text-balance max-w-5xl">
              Mehr Freiheit. <em className="font-serif-soft italic text-muted-foreground">Mehr Flexibilität.</em>
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-10 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Sie suchen nach einer flexiblen Möglichkeit, sich nebenberuflich oder hauptberuflich etwas Eigenes aufzubauen? Als Teil des HYLA Teams in Greven und dem Münsterland profitieren Sie von persönlicher Unterstützung, flexiblen Arbeitszeiten und attraktiven Entwicklungsmöglichkeiten.
            </p>
          </Reveal>

          <Reveal delay={180}>
            <div className="mt-16 grid grid-cols-2 gap-x-12 gap-y-8 border-y border-border py-12 sm:grid-cols-4">
              {[
                { v: "100%", l: "Flexibel" },
                { v: "1:1", l: "Begleitung" },
                { v: "0 €", l: "Eintritt" },
                { v: "∞", l: "Perspektive" },
              ].map((s) => (
                <div key={s.l}>
                  <p className="font-display text-4xl tracking-tight sm:text-5xl">{s.v}</p>
                  <p className="mt-2 text-[10px] uppercase tracking-[0.32em] text-muted-foreground">{s.l}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────── PILLARS — editorial index ───────── */}
      <section className="py-32 md:py-44" data-testid="karriere-pillars">
        <div className="container-narrow">
          <div className="grid items-end gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <ChapterMark numeral="I" label="Vier Säulen" />
            </Reveal>
            <Reveal className="lg:col-span-7" delay={120}>
              <h2 className="font-display text-3xl leading-[1.08] tracking-tight sm:text-4xl lg:text-[44px] text-balance">
                Warum HYLA als <em className="font-serif-soft italic text-muted-foreground">Karriereweg?</em>
              </h2>
            </Reveal>
          </div>
          <Reveal>
            <EditorialIndex items={pillars} className="mt-20" />
          </Reveal>
        </div>
      </section>

      {/* ───────── TIMELINE ───────── */}
      <section className="bg-surface py-32 md:py-44" data-testid="karriere-timeline">
        <div className="container-narrow">
          <Reveal>
            <ChapterMark numeral="II" label="Ihr Weg mit HYLA" />
            <h2 className="mt-10 font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl lg:text-[56px] text-balance">
              Vier Schritte. <em className="font-serif-soft italic text-accent">Ein neuer Anfang.</em>
            </h2>
          </Reveal>

          <div className="mt-20 relative">
            <div className="absolute left-[15px] top-0 bottom-0 w-px bg-border md:left-1/2 md:-translate-x-1/2" />
            <div className="space-y-20">
              {timeline.map((t, i) => (
                <Reveal key={t.step}>
                  <div className={`relative grid items-center gap-10 md:grid-cols-2 ${i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""}`}>
                    <div className={`pl-12 md:pl-0 ${i % 2 === 0 ? "md:text-right md:pr-16" : "md:pl-16"}`}>
                      <span className="number-mark text-base">{t.step}</span>
                      <h3 className="mt-3 font-display text-3xl tracking-tight sm:text-4xl lg:text-5xl">{t.title}</h3>
                      <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-[17px]">{t.desc}</p>
                    </div>
                    <div className="absolute left-0 top-2 flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background md:left-1/2 md:-translate-x-1/2">
                      <span className="h-2 w-2 rounded-full bg-accent" />
                    </div>
                    <div className="hidden md:block" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───────── JASMIN STORY — pull quote ───────── */}
      <section className="py-32 md:py-44" data-testid="karriere-story">
        <div className="container-wide grid items-center gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="overflow-hidden rounded-[2rem] border border-border">
              <img src={LIFESTYLE} alt="Persönlicher Arbeitsplatz" className="h-[600px] w-full object-cover" />
            </div>
          </Reveal>
          <div className="lg:col-span-7 lg:pl-6">
            <Reveal>
              <ChapterMark numeral="III" label="Meine Geschichte" />
            </Reveal>
            <Reveal delay={120}>
              <PullQuote attribution="Jasmin Harb · Greven" className="mt-12">
                Auch ich habe als Quereinsteigerin begonnen — mit Fragen, mit Respekt vor dem Schritt in die Selbstständigkeit, mit dem Wunsch nach mehr Freiheit. Heute begleite ich Menschen im Münsterland auf demselben Weg.
              </PullQuote>
            </Reveal>
            <Reveal delay={180}>
              <p className="mt-10 max-w-xl text-[17px] leading-[1.75] text-foreground/85">
                Wenn Sie sich vorstellen können, ein eigenes Business aufzubauen — nebenberuflich oder hauptberuflich — freue ich mich auf ein unverbindliches Gespräch. Persönlich. In Greven, in Münster oder bei Ihnen vor Ort.
              </p>
              <div className="mt-10">
                <Button asChild size="lg" variant="gold" data-testid="karriere-cta-termin">
                  <Link to="/termin">Karrieregespräch anfragen <ArrowRight size={16} /></Link>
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
