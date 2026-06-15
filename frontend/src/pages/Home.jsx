import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Wind,
  Sparkles,
  Heart,
  Leaf,
  Droplets,
  ShieldCheck,
  ChevronDown,
  MapPin,
  Clock,
  BadgeCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Reveal from "@/components/Reveal";
import Marquee from "@/components/Marquee";
import ChapterMark from "@/components/editorial/ChapterMark";
import EditorialIndex from "@/components/editorial/EditorialIndex";
import PullQuote from "@/components/editorial/PullQuote";
import BentoTile from "@/components/editorial/BentoTile";
import Rubrik from "@/components/editorial/Rubrik";

const HERO_IMG = "https://images.pexels.com/photos/7318795/pexels-photo-7318795.jpeg";
const LIVING_IMG = "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92";
const LIVING2_IMG = "https://images.unsplash.com/photo-1585128792020-803d29415281";

const problems = [
  { title: "Hausstaub", desc: "Unsichtbar in der Luft — täglich eingeatmet." },
  { title: "Tierhaare", desc: "Geliebt von Familien, ungeliebt in Polstern." },
  { title: "Pollen", desc: "Saisonal belastend für empfindliche Atemwege." },
  { title: "Allergene", desc: "Mikroskopisch klein, gesundheitlich relevant." },
];

const testimonials = [
  { quote: "Nach der Vorführung bei mir zuhause in Emsdetten war ich sprachlos. Jasmin nimmt sich wirklich Zeit — ohne Druck, dafür mit echtem Wissen.", name: "Sandra K.", location: "Emsdetten" },
  { quote: "Unser Sohn ist Allergiker. Seit dem HYLA EST Defender atmet er nachts hörbar ruhiger. Eine ehrliche Empfehlung von Jasmin — keine Verkaufstour.", name: "Familie Berger", location: "Münster" },
  { quote: "Drei Hunde, ein Haus voller Leben — und endlich frische Luft. Die Beratung in Greven war persönlich, ruhig und absolut professionell.", name: "Markus W.", location: "Greven" },
  { quote: "Premium-Service, der wirklich hält was er verspricht. Jasmin ist nicht Verkäuferin, sondern Expertin. Das macht den Unterschied.", name: "Anja R.", location: "Rheine" },
];

const faqs = [
  { q: "Ist eine HYLA Vorführung in Greven kostenlos?", a: "Ja. Die persönliche Vorführung bei Ihnen zuhause ist vollständig kostenlos und unverbindlich — in Greven, Münster und im gesamten Münsterland." },
  { q: "Kommt die Vorführung auch nach Münster oder Emsdetten?", a: "Selbstverständlich. Ich betreue persönlich Kundinnen und Kunden in Münster, Emsdetten, Rheine, Telgte, Saerbeck, Steinfurt, Ibbenbüren und Osnabrück." },
  { q: "Wie lange dauert eine HYLA Demonstration?", a: "Planen Sie etwa 60 bis 90 Minuten ein. In dieser Zeit zeige ich Ihnen den HYLA EST Defender live in Ihrem Zuhause — in Ruhe, mit allen Antworten." },
  { q: "Kann ich den HYLA vor dem Kauf testen?", a: "Ja. Bei der Vorführung erleben Sie den HYLA aktiv — an Ihren Polstern, Teppichen und Matratzen. Sie sehen sofort, was Ihr bisheriger Sauger zurücklässt." },
  { q: "Ist der HYLA für Allergiker geeignet?", a: "Die Wasserfilter-Technologie bindet Feinstaub, Pollen und Hausstaubmilben-Allergene zuverlässig. Viele Allergiker berichten von spürbar reinerer Raumluft." },
  { q: "Eignet sich der HYLA für Haustierhaushalte?", a: "Ja — besonders. Tierhaare, Gerüche und Speichelpartikel werden im Wasser gebunden, statt aufgewirbelt zu werden." },
  { q: "Wie funktioniert die Wasserfilter-Technologie?", a: "Eingesaugte Luft wird durch ein Wasserbad geleitet. Partikel bleiben im Wasser, gereinigte Luft strömt zurück in den Raum — die sogenannte Luftwäsche." },
  { q: "Kann ich mit HYLA nebenberuflich starten?", a: "Ja. Als Teil des HYLA Teams in Greven und im Münsterland können Sie flexibel nebenberuflich starten — mit persönlicher Begleitung von Beginn an." },
];

export default function Home() {
  return (
    <div className="relative">
      <Hero />

      <Marquee
        items={[
          "Vorführungen in Greven",
          "Münster · Emsdetten · Rheine",
          "Persönliche Beratung · vor Ort",
          "Kostenlos & unverbindlich",
          "Wasserfilter-Technologie",
          "Ideal für Allergiker & Tierhaushalte",
          "HYLA EST Defender",
          "Münsterland · NRW",
        ]}
      />

      {/* ───────── PROBLEM — EDITORIAL INDEX with chapter mark ───────── */}
      <section className="py-32 md:py-44" data-testid="section-problem">
        <div className="container-narrow">
          <div className="grid items-end gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <ChapterMark numeral="I" label="Kapitel · Was wir nicht sehen" />
            </Reveal>
            <Reveal className="lg:col-span-7" delay={120}>
              <h2 className="font-display text-3xl leading-[1.08] tracking-tight sm:text-4xl lg:text-[44px] text-balance">
                Viele Wohnungen <em className="font-serif-soft italic text-muted-foreground">wirken</em> sauber.
                Doch was unsere Augen nicht sehen, atmen unsere Lungen jeden Tag ein.
              </h2>
            </Reveal>
          </div>

          <Reveal>
            <EditorialIndex items={problems} className="mt-20" />
          </Reveal>
        </div>
      </section>

      {/* ───────── WATER COMPARISON — bento with varied tile sizes ───────── */}
      <section className="relative overflow-hidden bg-surface py-32 md:py-44" data-testid="section-comparison">
        <div className="container-wide">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Tall text intro tile */}
            <Reveal className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between rounded-3xl border border-border bg-background p-10 sm:p-12">
                <p className="eyebrow-stamp">Beweis · 5 Minuten</p>
                <div>
                  <h2 className="font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl lg:text-[56px] text-balance">
                    Wasser <em className="font-serif-soft italic text-accent">lügt nicht.</em>
                  </h2>
                  <p className="mt-8 max-w-md text-base leading-relaxed text-muted-foreground">
                    Was andere Staubsauger zurücklassen, macht der HYLA sichtbar. Ein Moment der Klarheit — direkt bei Ihnen im Wohnzimmer.
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-4 border-t border-border pt-8">
                  {[
                    { v: "5", l: "Minuten" },
                    { v: "1×", l: "Vorführung" },
                    { v: "∞", l: "Aha-Moment" },
                  ].map((s) => (
                    <div key={s.l}>
                      <p className="font-display text-3xl tracking-tight">{s.v}</p>
                      <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-muted-foreground">{s.l}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7" delay={120}>
              <div className="grid h-full gap-6 sm:grid-cols-2">
                <WaterGlass kind="clean" />
                <WaterGlass kind="dirty" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────── BENEFITS — magazine bento (asymmetric tiles) ───────── */}
      <section className="py-32 md:py-44" data-testid="section-benefits">
        <div className="container-wide">
          <Reveal>
            <Rubrik label="Sechs Gründe" title={<>Premium-Reinigung, <br className="hidden md:block" /> die man <em className="font-serif-soft italic text-muted-foreground">spürt.</em></>}>
              <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground">
                Der HYLA EST Defender vereint Wasserfilter-Technologie, Luftwäsche und Tiefenreinigung in einem System — entwickelt für Menschen, die genau hinschauen.
              </p>
            </Rubrik>
          </Reveal>

          <div className="mt-20 grid grid-cols-1 gap-6 md:grid-cols-6">
            {/* Large image-led tile spanning full width on row 1 */}
            <Reveal className="md:col-span-4 md:row-span-2">
              <BentoTile
                large
                tone="ink"
                image={LIVING_IMG}
                imageAlt="Moderne Wohnung mit reiner Luft"
                number="01"
                title={<>Luftwäsche &amp; Tiefenreinigung in einem Vorgang.</>}
                desc="Reinigt Boden, Polster und Raumluft gleichzeitig — mit reinem Wasser als Filter. Keine Staubbeutel, keine ausgestoßene Mikrofaser."
                className="h-full min-h-[420px]"
              />
            </Reveal>

            <Reveal className="md:col-span-2" delay={100}>
              <BentoTile
                tone="sand"
                icon={ShieldCheck}
                number="02"
                title="Ideal für Allergiker"
                desc="Bindet Feinstaub, Pollen und Allergene zuverlässig im Wasser."
                className="h-full min-h-[200px]"
              />
            </Reveal>

            <Reveal className="md:col-span-2" delay={160}>
              <BentoTile
                tone="cream"
                icon={Heart}
                number="03"
                title="Für Tierhaushalte"
                desc="Tierhaare, Gerüche und Speichelpartikel — sauber gelöst."
                className="h-full min-h-[200px]"
              />
            </Reveal>

            <Reveal className="md:col-span-2" delay={120}>
              <BentoTile
                tone="cream"
                icon={Leaf}
                number="04"
                title="Keine Staubbeutel"
                desc="Wasser ersetzt jeden Filterbeutel. Nachhaltig und hygienisch."
                className="h-full min-h-[200px]"
              />
            </Reveal>

            <Reveal className="md:col-span-2" delay={180}>
              <BentoTile
                tone="sage"
                icon={Sparkles}
                number="05"
                title="Tiefenreinigung"
                desc="Erreicht Polster, Matratzen und Teppiche bis in die Faser."
                className="h-full min-h-[200px]"
              />
            </Reveal>

            <Reveal className="md:col-span-2" delay={240}>
              <BentoTile
                tone="sand"
                icon={Wind}
                number="06"
                title="Frische Raumluft"
                desc="Spürbar reinere Luft — in jedem Raum, jeden Tag."
                className="h-full min-h-[200px]"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────── ABOUT JASMIN — magazine spread with drop cap ───────── */}
      <section className="relative overflow-hidden bg-surface py-32 md:py-44" data-testid="section-about">
        <div className="container-wide">
          <div className="grid items-start gap-16 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="relative">
                <div className="overflow-hidden rounded-[2rem]">
                  <img src={HERO_IMG} alt="Jasmin Harb — HYLA Beraterin Greven" className="h-[680px] w-full object-cover" />
                </div>
                {/* signature card */}
                <div className="absolute -bottom-6 -right-6 hidden rounded-2xl border border-border bg-background/95 p-6 backdrop-blur md:block">
                  <p className="font-serif-soft text-2xl italic leading-tight">„Beratung. Keine Verkaufstour.“</p>
                  <p className="mt-3 text-[10px] uppercase tracking-[0.32em] text-muted-foreground">— Jasmin Harb · Greven</p>
                </div>
              </div>
            </Reveal>

            <div className="lg:col-span-7 lg:pl-4">
              <Reveal>
                <p className="eyebrow-serif">Porträt — Greven, Münsterland</p>
                <h2 className="mt-4 font-display text-5xl leading-[1.02] tracking-tight sm:text-6xl lg:text-[80px] text-balance">
                  Eine persönliche Begleiterin <em className="font-serif-soft italic text-accent">für ein gesünderes Zuhause.</em>
                </h2>
              </Reveal>
              <Reveal delay={120}>
                <p className="drop-cap mt-12 max-w-2xl text-[17px] leading-[1.75] text-foreground/85">
                  Als selbstständige HYLA Beraterin aus Greven begleite ich Familien, Haustierbesitzer und Allergiker im gesamten Münsterland dabei, ihr Zuhause auf eine neue Art sauber zu halten. Von Münster über Emsdetten bis Rheine komme ich persönlich zu Ihnen — in Ruhe, ehrlich, ohne Verkaufsdruck.
                </p>
              </Reveal>

              <Reveal delay={180}>
                <div className="mt-12 grid grid-cols-3 gap-6 border-y border-border py-8">
                  {[
                    { v: "5+", l: "Jahre Erfahrung" },
                    { v: "300+", l: "Vorführungen" },
                    { v: "100%", l: "vor Ort" },
                  ].map((s) => (
                    <div key={s.l}>
                      <p className="font-display text-4xl tracking-tight sm:text-5xl">{s.v}</p>
                      <p className="mt-2 text-[10px] uppercase tracking-[0.32em] text-muted-foreground">{s.l}</p>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={240}>
                <div className="mt-12 flex flex-wrap gap-4">
                  <Button asChild variant="default" size="lg" data-testid="cta-about-more">
                    <Link to="/ueber-mich">Mehr über mich <ArrowRight size={16} /></Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" data-testid="cta-about-termin">
                    <Link to="/termin">Termin vereinbaren</Link>
                  </Button>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── TESTIMONIALS — quote wall with varied cards ───────── */}
      <section className="py-32 md:py-44" data-testid="section-testimonials">
        <div className="container-wide">
          <div className="grid items-end gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <p className="eyebrow-stamp">Stimmen aus dem Münsterland</p>
              <h2 className="mt-6 font-display text-5xl leading-[1.02] tracking-tight sm:text-6xl lg:text-[80px] text-balance">
                Vertrauen entsteht <em className="font-serif-soft italic text-muted-foreground">im Wohnzimmer.</em>
              </h2>
            </Reveal>
            <Reveal className="lg:col-span-4 lg:col-start-9" delay={120}>
              <p className="text-base leading-relaxed text-muted-foreground">
                Echte Worte echter Kundinnen und Kunden — aus Emsdetten, Münster, Greven und Rheine. Keine inszenierten Testimonials.
              </p>
            </Reveal>
          </div>

          {/* Varied editorial quote wall */}
          <div className="mt-20 grid grid-cols-1 gap-8 md:grid-cols-12">
            <Reveal className="md:col-span-7">
              <div className="rounded-3xl border border-border bg-background p-10 sm:p-14">
                <span className="font-serif-soft text-7xl italic leading-none text-accent">“</span>
                <p className="-mt-6 font-display text-3xl leading-snug sm:text-4xl text-balance">
                  {testimonials[0].quote}
                </p>
                <div className="mt-10 flex items-center gap-4 text-sm">
                  <span className="h-px w-10 bg-accent" />
                  <span className="font-medium">{testimonials[0].name}</span>
                  <span className="text-muted-foreground">· {testimonials[0].location}</span>
                </div>
              </div>
            </Reveal>

            <Reveal className="md:col-span-5" delay={100}>
              <div className="flex h-full flex-col justify-center rounded-3xl bg-foreground p-10 text-background sm:p-12">
                <p className="text-[10px] uppercase tracking-[0.32em] text-background/60">Familie · Münster</p>
                <p className="mt-6 font-serif-soft text-2xl italic leading-snug text-background sm:text-3xl text-balance">
                  „{testimonials[1].quote}“
                </p>
                <p className="mt-8 text-[11px] uppercase tracking-[0.32em] text-background/60">— {testimonials[1].name}</p>
              </div>
            </Reveal>

            <Reveal className="md:col-span-5" delay={160}>
              <div className="flex h-full flex-col justify-center rounded-3xl border border-border bg-surface p-10 sm:p-12">
                <p className="number-mark text-sm">03</p>
                <p className="mt-8 font-display text-2xl leading-snug text-foreground sm:text-3xl text-balance">
                  „{testimonials[2].quote}“
                </p>
                <p className="mt-8 text-sm">
                  <span className="font-medium">{testimonials[2].name}</span>
                  <span className="text-muted-foreground"> · {testimonials[2].location}</span>
                </p>
              </div>
            </Reveal>

            <Reveal className="md:col-span-7" delay={220}>
              <div className="flex h-full flex-col justify-center rounded-3xl border border-border bg-background p-10 sm:p-14">
                <div className="flex items-center gap-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <span key={i} className="h-1.5 w-1.5 rotate-45 bg-accent" />
                  ))}
                </div>
                <p className="mt-8 font-serif-soft text-3xl italic leading-snug sm:text-4xl text-balance">
                  „{testimonials[3].quote}“
                </p>
                <p className="mt-8 text-[11px] uppercase tracking-[0.32em] text-muted-foreground">
                  — {testimonials[3].name} · {testimonials[3].location}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────── PULL QUOTE band ───────── */}
      <section className="bg-foreground py-28 md:py-36 text-background" data-testid="section-pullquote">
        <div className="container-narrow">
          <Reveal>
            <PullQuote attribution="Jasmin Harb — Beraterin im Münsterland" className="text-background [&_blockquote]:text-background [&_figcaption]:text-background/60">
              Ein Zuhause ist mehr als ein Ort. Es ist der Raum, in dem wir atmen, leben und uns regenerieren. Diese Luft verdient Aufmerksamkeit.
            </PullQuote>
          </Reveal>
        </div>
      </section>

      {/* ───────── LOCAL SEO — magazine map index ───────── */}
      <section className="py-32 md:py-44" data-testid="section-local">
        <div className="container-wide">
          <div className="grid items-start gap-16 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow-serif">Persönlich vor Ort</p>
              <h2 className="mt-4 font-display text-5xl leading-[1.02] tracking-tight sm:text-6xl text-balance">
                HYLA Vorführung in <em className="font-serif-soft italic text-accent">Greven, Münster, Emsdetten</em> und Umgebung.
              </h2>
              <p className="mt-8 max-w-md text-base leading-relaxed text-muted-foreground">
                Sie möchten den HYLA EST Defender nicht nur online sehen, sondern selbst erleben? Als HYLA Beraterin für das gesamte Münsterland biete ich persönliche Vorführungen direkt bei Ihnen zuhause an — kostenlos, unverbindlich, ohne Verkaufsdruck.
              </p>
              <div className="mt-10">
                <Button asChild variant="gold" size="lg" data-testid="cta-local-termin">
                  <Link to="/termin">Termin in Ihrer Stadt anfragen <ArrowRight size={16} /></Link>
                </Button>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7" delay={120}>
              <ul className="divide-y divide-border border-y border-border">
                {[
                  { name: "Greven", note: "48268 · Stützpunkt" },
                  { name: "Münster", note: "≈ 15 km · Münsterland" },
                  { name: "Emsdetten", note: "≈ 12 km · NRW" },
                  { name: "Rheine", note: "≈ 22 km · Münsterland" },
                  { name: "Telgte", note: "≈ 18 km · Münsterland" },
                  { name: "Saerbeck", note: "≈ 9 km · NRW" },
                  { name: "Altenberge", note: "≈ 11 km · NRW" },
                  { name: "Nordwalde", note: "≈ 14 km · NRW" },
                  { name: "Steinfurt", note: "≈ 18 km · Münsterland" },
                  { name: "Ibbenbüren", note: "≈ 30 km · Münsterland" },
                  { name: "Osnabrück", note: "≈ 50 km · NDS" },
                  { name: "Münsterland", note: "Gesamte Region" },
                ].map((c, i) => (
                  <li key={c.name} className="group grid grid-cols-12 items-baseline gap-3 py-5">
                    <span className="col-span-2 number-mark text-sm sm:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                    <span className="col-span-5 font-display text-xl tracking-tight sm:col-span-4 sm:text-2xl">{c.name}</span>
                    <span className="col-span-12 hidden flex-1 border-b border-dotted border-border translate-y-[-6px] sm:col-span-4 sm:block" />
                    <span className="col-span-5 text-right text-xs uppercase tracking-[0.22em] text-muted-foreground sm:col-span-3">{c.note}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────── TESTIMONIAL ROTATING marquee feel (signature line) ───────── */}
      <section className="border-y border-border bg-surface py-14" data-testid="section-signature">
        <div className="container-wide flex flex-col items-center gap-3 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="font-serif-soft text-2xl italic text-foreground sm:text-3xl">„Premium-Service. Persönlich. Vor Ort.“</p>
          <p className="text-[11px] uppercase tracking-[0.32em] text-muted-foreground">Jasmin Harb · HYLA Beraterin · Münsterland</p>
        </div>
      </section>

      {/* ───────── FAQ — editorial Q&A ───────── */}
      <section className="py-32 md:py-44" data-testid="section-faq">
        <div className="container-narrow grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <ChapterMark numeral="II" label="Häufige Fragen" />
              <h2 className="mt-10 font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl text-balance">
                Antworten, bevor Sie <em className="font-serif-soft italic text-muted-foreground">fragen müssen.</em>
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
                Eine Auswahl der häufigsten Fragen zur HYLA Vorführung und der Wasserfilter-Technologie.
              </p>
              <Button asChild variant="link" className="mt-8 text-sm" data-testid="cta-faq-contact">
                <Link to="/termin">Noch eine Frage? Schreiben Sie mir <ArrowRight size={14} /></Link>
              </Button>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal>
              <Accordion type="single" collapsible className="w-full divide-y divide-border border-y border-border">
                {faqs.map((f, i) => (
                  <AccordionItem key={i} value={`item-${i}`} className="border-0">
                    <AccordionTrigger className="py-6 text-left font-display text-xl tracking-tight hover:no-underline" data-testid={`faq-trigger-${i}`}>
                      <span className="mr-6 number-mark shrink-0 text-sm">{String(i + 1).padStart(2, "0")}</span>
                      <span className="flex-1">{f.q}</span>
                    </AccordionTrigger>
                    <AccordionContent className="pl-10 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                      {f.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>
          </div>
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}

function Hero() {
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="relative overflow-hidden pt-28 md:pt-40" data-testid="section-hero">
      <div className="container-wide">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow fade-up">HYLA Beraterin · Greven · Münsterland</p>
            <h1 className="fade-up fade-up-delay-1 mt-6 font-display text-[44px] leading-[1.02] tracking-tight sm:text-6xl lg:text-[88px] text-balance">
              Sauberkeit <em className="font-serif-soft italic text-muted-foreground">neu</em> erleben.
            </h1>
            <p className="fade-up fade-up-delay-2 mt-8 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Entdecken Sie, wie der <span className="text-foreground">HYLA EST Defender</span> nicht nur Ihre Böden, sondern auch Ihre Raumluft reinigt. Persönliche Vorführungen in Greven, Münster, Emsdetten, Rheine und der gesamten Region Münsterland.
            </p>
            <div className="fade-up fade-up-delay-3 mt-10 flex flex-wrap items-center gap-4">
              <Button asChild size="lg" variant="default" data-testid="cta-hero-product">
                <Link to="/hyla-est-defender">HYLA kennenlernen <ArrowRight size={16} /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" data-testid="cta-hero-termin">
                <Link to="/termin">Termin vereinbaren</Link>
              </Button>
            </div>
            <div className="fade-up fade-up-delay-4 mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-2"><BadgeCheck size={14} className="text-accent" /> Kostenlos &amp; unverbindlich</span>
              <span className="flex items-center gap-2"><Clock size={14} className="text-accent" /> 60–90 Minuten</span>
              <span className="flex items-center gap-2"><MapPin size={14} className="text-accent" /> Bei Ihnen zuhause</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative">
              <div
                className="relative overflow-hidden rounded-[2rem] border border-border bg-surface"
                style={{ transform: `translateY(${Math.min(scrollY * 0.06, 30)}px)` }}
              >
                <img src={HERO_IMG} alt="Jasmin Harb — HYLA Beraterin Greven" className="h-[560px] w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/15 via-transparent to-transparent" />
              </div>
              <div className="absolute -left-6 -bottom-6 hidden rounded-2xl border border-border bg-background/95 p-5 backdrop-blur md:block">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/15 text-accent">
                    <Droplets size={18} strokeWidth={1.4} />
                  </div>
                  <div>
                    <p className="font-display text-lg leading-tight">HYLA EST Defender</p>
                    <p className="text-xs text-muted-foreground">Wasserfilter-Technologie</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-24 flex justify-center md:mt-32">
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <span className="text-[10px] uppercase tracking-[0.32em]">entdecken</span>
            <ChevronDown size={16} className="animate-bounce text-accent" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* Editorial water glass — kept inline. Used in the comparison bento. */
function WaterGlass({ kind = "clean" }) {
  const isClean = kind === "clean";
  return (
    <div className="relative overflow-hidden rounded-3xl border border-border bg-background">
      <div className="aspect-[4/5] w-full overflow-hidden">
        <div
          className={`flex h-full w-full items-end justify-center p-12 ${
            isClean
              ? "bg-gradient-to-b from-[hsl(195,30%,92%)] to-[hsl(195,40%,82%)]"
              : "bg-gradient-to-b from-[hsl(30,15%,82%)] to-[hsl(25,20%,65%)]"
          }`}
        >
          <div
            className={`relative h-3/4 w-1/2 rounded-b-[40%] border shadow-inner ${
              isClean
                ? "bg-gradient-to-b from-white/40 via-[hsl(195,50%,80%)]/60 to-[hsl(195,55%,70%)] border-white/40"
                : "bg-gradient-to-b from-[hsl(30,30%,40%)]/70 via-[hsl(25,35%,25%)] to-[hsl(20,40%,15%)] border-white/20"
            }`}
          >
            {!isClean && <div className="absolute inset-x-4 top-3 h-2 rounded-full bg-white/10 blur-sm" />}
          </div>
        </div>
      </div>
      <div className="flex items-end justify-between p-8">
        <div>
          <p className="text-[10px] uppercase tracking-[0.32em] text-muted-foreground">
            {isClean ? "Vorher" : "Nach 5 Minuten"}
          </p>
          <p className="mt-2 font-display text-2xl">{isClean ? "Klares Wasser" : "Schmutzwasser"}</p>
        </div>
        <span className="font-serif-soft italic text-2xl text-muted-foreground">{isClean ? "rein" : "sichtbar"}</span>
      </div>
    </div>
  );
}

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-foreground text-background" data-testid="section-final-cta">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,hsl(37_43%_60%/0.25),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,hsl(165_15%_45%/0.2),transparent_60%)]" />
      </div>
      <div className="relative container-narrow py-28 md:py-40 text-center">
        <p className="text-[11px] uppercase tracking-[0.32em] text-background/60">Erleben Sie den Unterschied live</p>
        <h2 className="mx-auto mt-8 max-w-3xl font-display text-5xl leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl text-balance">
          Ein Termin. <span className="italic text-accent">Ein neuer Blick</span> auf Ihr Zuhause.
        </h2>
        <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-background/70">
          Vereinbaren Sie Ihre kostenlose HYLA Vorführung in Greven, Münster oder im gesamten Münsterland — unverbindlich, ohne Verkaufsdruck.
        </p>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <Button asChild size="lg" variant="gold" data-testid="cta-final-termin">
            <Link to="/termin">Kostenlosen Termin anfragen <ArrowRight size={16} /></Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-background/20 text-background hover:border-background/60 hover:bg-background/5" data-testid="cta-final-product">
            <Link to="/hyla-est-defender">HYLA entdecken</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
