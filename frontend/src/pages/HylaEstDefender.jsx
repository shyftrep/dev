import { Link } from "react-router-dom";
import { ArrowRight, Droplets, Wind, Sparkles, Heart, ShieldCheck, Leaf, Users, Activity, Cpu, Gauge, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { FinalCTA } from "@/pages/Home";

const PRODUCT_IMG = "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92";
const LIVING_IMG = "https://images.unsplash.com/photo-1585128792020-803d29415281";
const FAMILY_IMG = "https://images.pexels.com/photos/3875141/pexels-photo-3875141.jpeg";

const specs = [
  { label: "Filter-System", value: "Wasserfilter mit Separator" },
  { label: "Saugleistung", value: "Über 1.000 W (max.)" },
  { label: "Wasservolumen", value: "1,2 Liter" },
  { label: "Lautstärke", value: "Premium-Schalldämmung" },
  { label: "Stromversorgung", value: "230 V · 50 Hz" },
  { label: "Anwendung", value: "Boden · Polster · Luft" },
];

const accessories = [
  { name: "Ventus", desc: "Luftwäsche im stehenden Modus — leise, dauerhaft, frisch.", number: "01" },
  { name: "Hand-Elektrobürste", desc: "Tiefenreinigung für Polster, Matratzen und Autositze.", number: "02" },
  { name: "Nimbus", desc: "Aromatherapie. Frischer Duft in jedem Raum.", number: "03" },
  { name: "Rapida", desc: "Schnelle Bodenreinigung für Hartböden — ohne Wischmop.", number: "04" },
  { name: "Duster", desc: "Präzise Staubentfernung an empfindlichen Oberflächen.", number: "05" },
  { name: "Fensterreinigung", desc: "Streifenfrei. Schnell. Professionelles Ergebnis.", number: "06" },
];

const audience = [
  { icon: Users, title: "Familien", desc: "Saubere Räume für ein gesundes Aufwachsen." },
  { icon: Heart, title: "Haustierbesitzer", desc: "Tierhaare, Gerüche, Allergene — sicher gebunden." },
  { icon: ShieldCheck, title: "Allergiker", desc: "Spürbar reinere Raumluft, jeden Tag." },
  { icon: Leaf, title: "Gesundheitsbewusste", desc: "Wohlbefinden beginnt zuhause." },
];

export default function HylaEstDefender() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden pt-32 md:pt-44">
        <div className="container-wide">
          <Reveal>
            <p className="eyebrow">HYLA EST Defender · Premium-Reinigung</p>
            <h1 className="mt-6 font-display text-[44px] leading-[1.02] tracking-tight sm:text-6xl lg:text-[88px] text-balance max-w-5xl">
              Luftwäsche statt <span className="italic text-muted-foreground">Luftverschmutzung.</span>
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Der HYLA EST Defender ist mehr als ein Staubsauger. Er reinigt Ihre Böden, Ihre Polster — und vor allem Ihre Raumluft. Mit reinem Wasser als Filter.
            </p>
          </Reveal>

          <Reveal delay={180}>
            <div className="mt-16 relative overflow-hidden rounded-[2.5rem] border border-border bg-surface">
              <img src={PRODUCT_IMG} alt="HYLA EST Defender in modernem Wohnraum" className="h-[460px] w-full object-cover md:h-[680px]" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-8 md:p-14">
                <div className="grid gap-4 md:grid-cols-3">
                  {[
                    { k: "Luftwäsche", v: "Wasser als Filter" },
                    { k: "Made in", v: "Premium Technologie" },
                    { k: "Für", v: "Boden · Luft · Polster" },
                  ].map((t) => (
                    <div key={t.k} className="rounded-2xl border border-border bg-background/85 p-5 backdrop-blur">
                      <p className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">{t.k}</p>
                      <p className="mt-2 font-display text-xl tracking-tight">{t.v}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-28 md:py-40">
        <div className="container-wide">
          <Reveal>
            <SectionHeading
              eyebrow="Die Technologie"
              title="So funktioniert die Wasserfilter-Technologie."
              subtitle="Eingesaugte Luft wird durch ein Wasserbad geleitet. Partikel bleiben im Wasser. Die gereinigte Luft strömt zurück in den Raum — ein natürlicher Kreislauf."
            />
          </Reveal>

          <div className="mt-20 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-3">
            {[
              { step: "01", title: "Luft", desc: "Partikelhaltige Raumluft wird in das Gerät geführt.", icon: Wind },
              { step: "02", title: "Wasser", desc: "Schmutz, Pollen, Allergene binden sich im Wasserfilter.", icon: Droplets },
              { step: "03", title: "Saubere Luft", desc: "Gereinigte, befeuchtete Luft kehrt in den Raum zurück.", icon: Sparkles },
            ].map((s, i) => (
              <Reveal key={s.step} delay={i * 100} className="flex">
                <div className="flex w-full flex-col bg-background p-10">
                  <span className="number-mark text-sm">{s.step}</span>
                  <s.icon size={28} strokeWidth={1.3} className="mt-12 text-accent" />
                  <h3 className="mt-12 font-display text-3xl tracking-tight">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Flow visualisation */}
          <Reveal>
            <div className="mt-16 hidden items-center justify-between rounded-3xl border border-border bg-surface/60 px-12 py-10 md:flex">
              <span className="font-display text-2xl italic text-muted-foreground">Luft</span>
              <div className="h-px flex-1 bg-gradient-to-r from-muted-foreground/30 via-accent to-muted-foreground/30 mx-8" />
              <span className="font-display text-2xl">Wasser</span>
              <div className="h-px flex-1 bg-gradient-to-r from-muted-foreground/30 via-accent to-muted-foreground/30 mx-8" />
              <span className="font-display text-2xl italic text-muted-foreground">saubere Luft</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SPECS */}
      <section className="bg-surface py-28 md:py-40">
        <div className="container-wide grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow">Technische Daten</p>
              <h2 className="mt-6 font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl text-balance">
                Präzision in jedem Detail.
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
                Hochwertige Materialien, kompromisslose Verarbeitung und eine Technologie, die seit Jahrzehnten weiterentwickelt wird.
              </p>
              <div className="mt-10 grid grid-cols-2 gap-4">
                {[
                  { icon: Cpu, label: "Smart Filter" },
                  { icon: Gauge, label: "Hohe Saugkraft" },
                  { icon: Volume2, label: "Leiser Betrieb" },
                  { icon: Activity, label: "Energieeffizient" },
                ].map((c) => (
                  <div key={c.label} className="flex items-center gap-3 rounded-xl border border-border bg-background p-4">
                    <c.icon size={16} className="text-accent" />
                    <span className="text-sm">{c.label}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal>
              <div className="overflow-hidden rounded-3xl border border-border bg-background">
                <table className="w-full">
                  <tbody className="divide-y divide-border">
                    {specs.map((s) => (
                      <tr key={s.label} className="transition-colors hover:bg-surface">
                        <td className="w-1/2 px-8 py-6 text-xs uppercase tracking-[0.22em] text-muted-foreground">{s.label}</td>
                        <td className="px-8 py-6 font-display text-xl tracking-tight">{s.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ACCESSORIES */}
      <section className="py-28 md:py-40">
        <div className="container-wide">
          <Reveal>
            <SectionHeading
              eyebrow="Das Zubehör"
              title="Ein System. Endlose Möglichkeiten."
              subtitle="Jedes Zubehör ist auf den HYLA EST Defender abgestimmt — für jede Oberfläche, jede Situation, jeden Raum."
            />
          </Reveal>
          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {accessories.map((a, i) => (
              <Reveal key={a.name} delay={i * 60}>
                <article className="group premium-card flex h-full flex-col p-8">
                  <div className="flex items-start justify-between">
                    <span className="number-mark text-sm">{a.number}</span>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-accent transition-all duration-500 group-hover:bg-accent group-hover:text-accent-foreground group-hover:rotate-45">
                      <ArrowRight size={14} />
                    </span>
                  </div>
                  <div className="mt-20">
                    <h3 className="font-display text-2xl tracking-tight">{a.name}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{a.desc}</p>
                  </div>
                  <div className="hairline mt-8" />
                  <p className="mt-auto pt-6 text-[11px] uppercase tracking-[0.22em] text-muted-foreground">HYLA Zubehör</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* AUDIENCE */}
      <section className="relative overflow-hidden bg-surface py-28 md:py-40">
        <div className="container-wide grid items-center gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">Für wen</p>
            <h2 className="mt-6 font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl text-balance">
              Für Menschen, die zuhause genau hinschauen.
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
              Ob Familie, Tierhaushalt oder Allergiker — der HYLA EST Defender ist für alle gemacht, die ihre Raumluft und ihr Wohlbefinden ernst nehmen.
            </p>
            <div className="mt-10">
              <Button asChild size="lg" variant="gold"><Link to="/termin">Vorführung anfragen <ArrowRight size={16} /></Link></Button>
            </div>
          </Reveal>
          <div className="lg:col-span-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {audience.map((a, i) => (
              <Reveal key={a.title} delay={i * 100}>
                <div className="premium-card flex h-full flex-col p-8">
                  <a.icon size={20} strokeWidth={1.4} className="text-accent" />
                  <h3 className="mt-12 font-display text-2xl tracking-tight">{a.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{a.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* LOCAL DEMO */}
      <section className="py-28 md:py-40">
        <div className="container-wide grid items-center gap-16 lg:grid-cols-2">
          <Reveal>
            <div className="overflow-hidden rounded-[2rem] border border-border">
              <img src={FAMILY_IMG} alt="Familie in modernem Zuhause" className="h-[560px] w-full object-cover" />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <p className="eyebrow">HYLA Vorführung in Greven und Umgebung</p>
            <h2 className="mt-6 font-display text-4xl leading-tight tracking-tight sm:text-5xl text-balance">
              Erleben Sie den HYLA live — bei Ihnen zuhause.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
              Sie möchten den HYLA EST Defender nicht nur online sehen, sondern selbst erleben? Als HYLA Beraterin für Greven, Münster, Emsdetten, Rheine und das gesamte Münsterland biete ich persönliche Vorführungen direkt bei Ihnen zuhause an.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button asChild size="lg" variant="default"><Link to="/termin">Termin vereinbaren <ArrowRight size={16} /></Link></Button>
              <Button asChild size="lg" variant="outline"><Link to="/ueber-mich">Mehr über Jasmin</Link></Button>
            </div>
          </Reveal>
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}
