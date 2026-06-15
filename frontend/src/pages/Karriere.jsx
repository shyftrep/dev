import { Link } from "react-router-dom";
import { ArrowRight, Clock, Users, Sparkles, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { FinalCTA } from "@/pages/Home";

const LIFESTYLE = "https://images.unsplash.com/photo-1585128792020-803d29415281";

const pillars = [
  { icon: Clock, title: "Flexibel arbeiten", desc: "Nebenberuflich oder hauptberuflich — Sie entscheiden, wie viel und wann." },
  { icon: Users, title: "Eigenes Team", desc: "Bauen Sie sich ein Team auf, das zu Ihnen passt — im Münsterland und darüber hinaus." },
  { icon: Sparkles, title: "Persönliche Weiterentwicklung", desc: "Schulungen, Coaching und Begleitung von erfahrenen HYLA Partnern." },
  { icon: TrendingUp, title: "Attraktive Perspektiven", desc: "Faire Vergvergütung mit klarer Entwicklungsmöglichkeit." },
];

const timeline = [
  { step: "01", title: "Kennenlernen", desc: "Unverbindliches Gespräch — in Greven, Münster oder online. Sie lernen mich und HYLA in Ruhe kennen." },
  { step: "02", title: "Produktschulung", desc: "Sie werden persoenlich eingearbeitet — Schritt für Schritt, ohne Druck, mit Raum für Fragen." },
  { step: "03", title: "Erste Vorführungen", desc: "Gemeinsam meistern wir Ihre ersten Termine — ich begleite Sie persönlich." },
  { step: "04", title: "Eigenes Business", desc: "Sie bauen sich Ihren eigenen Kundenstamm im Münsterland auf — mit Unterstützung statt Alleingang." },
];

export default function Karriere() {
  return (
    <div>
      {/* HERO */}
      <section className="relative pt-32 md:pt-44">
        <div className="container-wide">
          <Reveal>
            <p className="eyebrow">HYLA Karriere · Greven · Münsterland</p>
            <h1 className="mt-6 font-display text-[44px] leading-[1.02] tracking-tight sm:text-6xl lg:text-[88px] text-balance max-w-5xl">
              Mehr Freiheit. Mehr Flexibilität. <span className="italic text-muted-foreground">Mehr Möglichkeiten.</span>
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Sie suchen nach einer flexiblen Möglichkeit, sich nebenberuflich oder hauptberuflich etwas Eigenes aufzubauen? Als Teil des HYLA Teams in Greven und dem Münsterland profitieren Sie von persönlicher Unterstützung, flexiblen Arbeitszeiten und attraktiven Entwicklungsmöglichkeiten.
            </p>
          </Reveal>

          <Reveal delay={180}>
            <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
              {pillars.map((p, i) => (
                <div key={p.title} className="flex w-full flex-col bg-background p-10">
                  <p.icon size={22} strokeWidth={1.4} className="text-accent" />
                  <h3 className="mt-12 font-display text-xl tracking-tight">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="py-28 md:py-40">
        <div className="container-narrow">
          <Reveal>
            <SectionHeading
              eyebrow="Ihr Weg mit HYLA"
              title="Vier Schritte. Ein neuer Anfang."
            />
          </Reveal>

          <div className="mt-20 relative">
            <div className="absolute left-[15px] top-0 bottom-0 w-px bg-border md:left-1/2 md:-translate-x-1/2" />
            <div className="space-y-16">
              {timeline.map((t, i) => (
                <Reveal key={t.step}>
                  <div className={`relative grid items-center gap-10 md:grid-cols-2 ${i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""}`}>
                    <div className={`pl-12 md:pl-0 ${i % 2 === 0 ? "md:text-right md:pr-16" : "md:pl-16"}`}>
                      <span className="number-mark text-sm">{t.step}</span>
                      <h3 className="mt-3 font-display text-3xl tracking-tight sm:text-4xl">{t.title}</h3>
                      <p className="mt-4 text-base leading-relaxed text-muted-foreground">{t.desc}</p>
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

      {/* JASMIN STORY */}
      <section className="bg-surface py-28 md:py-40">
        <div className="container-wide grid items-center gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="overflow-hidden rounded-[2rem] border border-border">
              <img src={LIFESTYLE} alt="Persönlicher Arbeitsplatz" className="h-[560px] w-full object-cover" />
            </div>
          </Reveal>
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow">Meine Geschichte</p>
              <h2 className="mt-6 font-display text-4xl leading-[1.1] tracking-tight sm:text-5xl text-balance">
                Ich habe einmal genau hier gestanden.
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
                Auch ich habe als Quereinsteigerin begonnen — mit Fragen, mit Respekt vor dem Schritt in die Selbstständigkeit, mit dem Wunsch nach mehr Freiheit. Heute begleite ich Menschen im Münsterland auf demselben Weg. Mit dem Wissen, dass ein gutes Team alles verändert.
              </p>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
                Wenn Sie sich vorstellen können, ein eigenes Business aufzubauen — nebenberuflich oder hauptberuflich — freue ich mich auf ein unverbindliches Gespräch.
              </p>
              <div className="mt-10">
                <Button asChild size="lg" variant="gold"><Link to="/termin">Karrieregespräch anfragen <ArrowRight size={16} /></Link></Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}
