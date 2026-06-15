import { Link } from "react-router-dom";
import {
  ArrowRight,
  Droplets,
  Wind,
  Sparkles,
  Heart,
  ShieldCheck,
  Leaf,
  Users,
  Activity,
  Cpu,
  Gauge,
  Volume2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/Reveal";
import ChapterMark from "@/components/editorial/ChapterMark";
import Rubrik from "@/components/editorial/Rubrik";
import BentoTile from "@/components/editorial/BentoTile";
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
  { name: "Ventus", desc: "Luftwäsche im stehenden Modus — leise, dauerhaft, frisch." },
  { name: "Hand-Elektrobürste", desc: "Tiefenreinigung für Polster, Matratzen und Autositze." },
  { name: "Nimbus", desc: "Aromatherapie. Frischer Duft in jedem Raum." },
  { name: "Rapida", desc: "Schnelle Bodenreinigung für Hartböden — ohne Wischmop." },
  { name: "Duster", desc: "Präzise Staubentfernung an empfindlichen Oberflächen." },
  { name: "Fensterreinigung", desc: "Streifenfrei. Schnell. Professionelles Ergebnis." },
];

export default function HylaEstDefender() {
  return (
    <div>
      {/* ───────── HERO — wordmark over image, editorial ───────── */}
      <section className="relative overflow-hidden pt-28 md:pt-36" data-testid="prod-hero">
        <div className="container-wide">
          <Reveal>
            <p className="eyebrow-serif">HYLA EST Defender · Premium-Reinigung</p>
            <h1 className="mt-4 font-display text-[44px] leading-[0.98] tracking-tight sm:text-7xl lg:text-[120px] text-balance max-w-5xl">
              Luftwäsche <em className="font-serif-soft italic text-muted-foreground">statt</em> Luftverschmutzung.
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-10 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Der HYLA EST Defender ist mehr als ein Staubsauger. Er reinigt Ihre Böden, Ihre Polster — und vor allem Ihre Raumluft. Mit reinem Wasser als Filter.
            </p>
          </Reveal>

          {/* Hero image with floating spec tiles */}
          <Reveal delay={180}>
            <div className="mt-16 relative overflow-hidden rounded-[2.5rem] border border-border bg-surface">
              <img src={PRODUCT_IMG} alt="HYLA EST Defender in modernem Wohnraum" className="h-[460px] w-full object-cover md:h-[680px]" />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-8 md:p-14">
                <div className="grid gap-4 md:grid-cols-3">
                  {[
                    { k: "Luftwäsche", v: "Wasser als Filter" },
                    { k: "Made in", v: "Premium Technologie" },
                    { k: "Für", v: "Boden · Luft · Polster" },
                  ].map((t) => (
                    <div key={t.k} className="rounded-2xl border border-background/30 bg-background/90 p-5 backdrop-blur">
                      <p className="text-[10px] uppercase tracking-[0.32em] text-muted-foreground">{t.k}</p>
                      <p className="mt-2 font-display text-xl tracking-tight">{t.v}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────── HOW IT WORKS — vertical narrative timeline (no grid of cards) ───────── */}
      <section className="py-32 md:py-44" data-testid="prod-how">
        <div className="container-narrow">
          <Reveal>
            <ChapterMark numeral="I" label="Die Technologie" />
          </Reveal>
          <Reveal delay={120}>
            <h2 className="mt-10 font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl lg:text-[56px] text-balance">
              So funktioniert die <em className="font-serif-soft italic text-accent">Wasserfilter-Technologie.</em>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
              Eingesaugte Luft wird durch ein Wasserbad geleitet. Partikel bleiben im Wasser. Die gereinigte Luft strömt zurück in den Raum — ein natürlicher Kreislauf.
            </p>
          </Reveal>

          <div className="mt-20 relative space-y-20 border-l border-border pl-10 sm:pl-14">
            {[
              { step: "01", title: "Luft", desc: "Partikelhaltige Raumluft wird durch das System geführt. Sog, der Hausstaub, Pollen, Tierhaare und Mikropartikel mitreißt.", icon: Wind },
              { step: "02", title: "Wasser", desc: "Im Wasserbad binden sich die Partikel. Allergene und Feinstaub bleiben gefangen — sichtbar im Wasser.", icon: Droplets },
              { step: "03", title: "Saubere Luft", desc: "Befeuchtete, gereinigte Luft kehrt zurück in den Raum. Spürbar frischer, jeden Tag.", icon: Sparkles },
            ].map((s, i) => (
              <Reveal key={s.step}>
                <div className="relative">
                  <span className="absolute -left-[60px] top-1 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background sm:-left-[68px]">
                    <s.icon size={16} strokeWidth={1.5} className="text-accent" />
                  </span>
                  <div className="flex items-baseline gap-5">
                    <span className="number-mark text-xl">{s.step}</span>
                    <h3 className="font-display text-4xl tracking-tight sm:text-5xl lg:text-6xl">{s.title}</h3>
                  </div>
                  <p className="mt-6 max-w-xl text-[17px] leading-[1.75] text-foreground/85">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* horizontal flow visualisation */}
          <Reveal>
            <div className="mt-20 hidden items-center justify-between rounded-3xl border border-border bg-surface/60 px-12 py-10 md:flex">
              <span className="font-serif-soft text-3xl italic text-muted-foreground">Luft</span>
              <div className="mx-8 h-px flex-1 bg-gradient-to-r from-muted-foreground/30 via-accent to-muted-foreground/30" />
              <span className="font-display text-2xl">Wasser</span>
              <div className="mx-8 h-px flex-1 bg-gradient-to-r from-muted-foreground/30 via-accent to-muted-foreground/30" />
              <span className="font-serif-soft text-3xl italic text-foreground">saubere Luft</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────── SPECS — split rubrik with table ───────── */}
      <section className="bg-surface py-32 md:py-44" data-testid="prod-specs">
        <div className="container-wide grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <Rubrik label="Technische Daten" kicker="In jedem Detail" title={<>Präzision <em className="font-serif-soft italic text-muted-foreground">in jedem Detail.</em></>}>
                <p className="mt-8 max-w-md text-base leading-relaxed text-muted-foreground">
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
              </Rubrik>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal>
              <div className="overflow-hidden rounded-3xl border border-border bg-background">
                <table className="w-full">
                  <tbody className="divide-y divide-border">
                    {specs.map((s) => (
                      <tr key={s.label} className="transition-colors hover:bg-surface">
                        <td className="w-1/2 px-8 py-6 text-[10px] uppercase tracking-[0.32em] text-muted-foreground">{s.label}</td>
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

      {/* ───────── ACCESSORIES — editorial list with leader dots ───────── */}
      <section className="py-32 md:py-44" data-testid="prod-acc">
        <div className="container-narrow">
          <Reveal>
            <ChapterMark numeral="II" label="Das Zubehör" />
            <h2 className="mt-10 font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl lg:text-[56px] text-balance">
              Ein System. <em className="font-serif-soft italic text-muted-foreground">Endlose Möglichkeiten.</em>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
              Jedes Zubehör ist auf den HYLA EST Defender abgestimmt — für jede Oberfläche, jede Situation, jeden Raum.
            </p>
          </Reveal>

          <Reveal>
            <ul className="mt-16 divide-y divide-border border-y border-border">
              {accessories.map((a, i) => (
                <li key={a.name} className="group grid grid-cols-12 items-baseline gap-3 py-7 transition-colors hover:bg-surface/40">
                  <span className="col-span-2 number-mark text-base sm:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="col-span-10 font-display text-2xl tracking-tight sm:col-span-3 sm:text-3xl">{a.name}</h3>
                  <span className="col-span-12 hidden flex-1 border-b border-dotted border-border translate-y-[-6px] sm:col-span-5 sm:block" />
                  <p className="col-span-12 text-sm leading-relaxed text-muted-foreground sm:col-span-3 sm:text-right sm:text-[15px]">{a.desc}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ───────── AUDIENCE — bento with mixed tones ───────── */}
      <section className="bg-foreground py-32 md:py-44 text-background" data-testid="prod-audience">
        <div className="container-wide">
          <div className="grid items-end gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <p className="eyebrow-serif text-accent">Für wen</p>
              <h2 className="mt-4 font-display text-5xl leading-[1.02] tracking-tight sm:text-6xl lg:text-[80px] text-balance">
                Für Menschen, die zuhause <em className="font-serif-soft italic text-accent">genau hinschauen.</em>
              </h2>
            </Reveal>
            <Reveal className="lg:col-span-4 lg:col-start-9" delay={120}>
              <p className="text-base leading-relaxed text-background/70">
                Ob Familie, Tierhaushalt oder Allergiker — der HYLA EST Defender ist für alle gemacht, die ihre Raumluft und ihr Wohlbefinden ernst nehmen.
              </p>
              <Button asChild size="lg" variant="gold" className="mt-8" data-testid="prod-cta-termin-1">
                <Link to="/termin">Vorführung anfragen <ArrowRight size={16} /></Link>
              </Button>
            </Reveal>
          </div>

          <div className="mt-20 grid grid-cols-1 gap-6 md:grid-cols-12">
            <Reveal className="md:col-span-5"><BentoTile tone="gold" icon={Users} number="01" title="Familien" desc="Saubere Räume für ein gesundes Aufwachsen." className="h-full min-h-[260px]" /></Reveal>
            <Reveal className="md:col-span-7" delay={100}><BentoTile tone="cream" icon={Heart} number="02" title="Haustierbesitzer" desc="Tierhaare, Gerüche, Allergene — sicher gebunden. Kein Aufwirbeln, kein Geruch — der Wasserfilter hält alles zurück." className="h-full min-h-[260px]" /></Reveal>
            <Reveal className="md:col-span-7" delay={160}><BentoTile tone="sand" icon={ShieldCheck} number="03" title="Allergiker" desc="Pollen, Feinstaub und Hausstaubmilben-Allergene werden zuverlässig im Wasser gebunden. Spürbar reinere Raumluft, jeden Tag." className="h-full min-h-[260px]" /></Reveal>
            <Reveal className="md:col-span-5" delay={220}><BentoTile tone="sage" icon={Leaf} number="04" title="Gesundheitsbewusste" desc="Wohlbefinden beginnt zuhause." className="h-full min-h-[260px]" /></Reveal>
          </div>
        </div>
      </section>

      {/* ───────── LOCAL DEMO ───────── */}
      <section className="py-32 md:py-44" data-testid="prod-local">
        <div className="container-wide grid items-center gap-16 lg:grid-cols-2">
          <Reveal>
            <div className="overflow-hidden rounded-[2rem] border border-border">
              <img src={FAMILY_IMG} alt="Familie in modernem Zuhause Münsterland" className="h-[560px] w-full object-cover" />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <p className="eyebrow-stamp">HYLA Vorführung · Greven &amp; Umgebung</p>
            <h2 className="mt-6 font-display text-4xl leading-tight tracking-tight sm:text-5xl lg:text-6xl text-balance">
              Erleben Sie den HYLA <em className="font-serif-soft italic text-accent">live</em> — bei Ihnen zuhause.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
              Sie möchten den HYLA EST Defender nicht nur online sehen, sondern selbst erleben? Als HYLA Beraterin für Greven, Münster, Emsdetten, Rheine und das gesamte Münsterland biete ich persönliche Vorführungen direkt bei Ihnen zuhause an.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button asChild size="lg" variant="default" data-testid="prod-cta-termin-2"><Link to="/termin">Termin vereinbaren <ArrowRight size={16} /></Link></Button>
              <Button asChild size="lg" variant="outline" data-testid="prod-cta-ueber"><Link to="/ueber-mich">Mehr über Jasmin</Link></Button>
            </div>
          </Reveal>
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}
