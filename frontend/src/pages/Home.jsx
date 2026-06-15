import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { ArrowRight, Wind, Sparkles, Heart, Leaf, Droplets, ShieldCheck, ChevronDown, Quote, MapPin, Clock, BadgeCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Marquee from "@/components/Marquee";

const HERO_IMG = "https://images.pexels.com/photos/7318795/pexels-photo-7318795.jpeg";
const LIVING_IMG = "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92";
const LIVING2_IMG = "https://images.unsplash.com/photo-1585128792020-803d29415281";
const WATER_IMG = "https://images.unsplash.com/photo-1534616042650-80f5c9b61f09";
const FAMILY_IMG = "https://images.pexels.com/photos/3875141/pexels-photo-3875141.jpeg";

const problemCards = [
  { icon: Wind, title: "Hausstaub", desc: "Unsichtbar in der Luft, täglich eingeatmet." },
  { icon: Heart, title: "Tierhaare", desc: "Geliebt von Familien, ungeliebt in Polstern." },
  { icon: Leaf, title: "Pollen", desc: "Saisonal belastend für empfindliche Atemwege." },
  { icon: Sparkles, title: "Allergene", desc: "Mikroskopisch klein, gesundheitlich relevant." },
];

const benefits = [
  { icon: Droplets, title: "Luftwäsche", desc: "Reinigt Boden und Raumluft in einem Vorgang — mit reinem Wasser als Filter." },
  { icon: Leaf, title: "Keine Staubbeutel", desc: "Wasser ersetzt jeden Filterbeutel. Nachhaltig und immer hygienisch." },
  { icon: ShieldCheck, title: "Ideal für Allergiker", desc: "Bindet Feinstaub, Pollen und Allergene zuverlässig im Wasser." },
  { icon: Heart, title: "Für Tierhaushalte", desc: "Tierhaare, Gerüche und Speichelpartikel — sauber gelöst." },
  { icon: Sparkles, title: "Tiefenreinigung", desc: "Erreicht Polster, Matratzen und Teppiche bis in die Faser." },
  { icon: Wind, title: "Frische Raumluft", desc: "Spürbar reinere Luft — in jedem Raum, jeden Tag." },
];

const testimonials = [
  {
    quote: "Nach der Vorführung bei mir zuhause in Emsdetten war ich sprachlos. Jasmin nimmt sich wirklich Zeit — ohne Druck, dafür mit echtem Wissen.",
    name: "Sandra K.",
    location: "Emsdetten"
  },
  {
    quote: "Unser Sohn ist Allergiker. Seit dem HYLA EST Defender atmet er nachts hochbar ruhiger. Eine ehrliche Empfehlung von Jasmin — keine Verkaufstour.",
    name: "Familie Berger",
    location: "Münster"
  },
  {
    quote: "Drei Hunde, ein Haus voller Leben — und endlich frische Luft. Die Beratung in Greven war persönlich, ruhig und absolut professionell.",
    name: "Markus W.",
    location: "Greven"
  },
  {
    quote: "Premium-Service, der wirklich hält was er verspricht. Jasmin ist nicht Verkäuferin, sondern Expertin. Das macht den Unterschied.",
    name: "Anja R.",
    location: "Rheine"
  },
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
      {/* HERO */}
      <Hero />

      {/* Trust marquee */}
      <Marquee items={[
        "Vorführungen in Greven",
        "Münster · Emsdetten · Rheine",
        "Persönliche Beratung · vor Ort",
        "Kostenlos & unverbindlich",
        "Wasserfilter-Technologie",
        "Ideal für Allergiker & Tierhaushalte",
        "HYLA EST Defender",
        "Münsterland · NRW",
      ]} />

      {/* PROBLEM */}
      <section className="py-28 md:py-40">
        <div className="container-narrow">
          <Reveal>
            <SectionHeading
              eyebrow="Die unsichtbare Realität"
              title={<>Viele Wohnungen wirken sauber. <span className="italic text-muted-foreground">Sind sie es wirklich?</span></>}
              subtitle="Was unsere Augen nicht sehen, atmen unsere Lungen jeden Tag ein. Der HYLA EST Defender macht das Unsichtbare sichtbar."
            />
          </Reveal>

          <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {problemCards.map((c, i) => (
              <Reveal key={c.title} delay={i * 80} className="flex">
                <div className="group flex w-full flex-col justify-between bg-background p-8 transition-colors duration-500 hover:bg-surface">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border text-accent transition-colors group-hover:border-accent">
                    <c.icon size={18} strokeWidth={1.4} />
                  </div>
                  <div className="mt-12">
                    <span className="number-mark text-sm">0{i + 1}</span>
                    <h3 className="mt-3 font-display text-2xl tracking-tight">{c.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WATER COMPARISON */}
      <section className="relative overflow-hidden bg-surface py-28 md:py-40">
        <div className="container-narrow">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="Der sichtbare Beweis"
              title={<>Was andere Staubsauger zurücklassen, <br className="hidden md:block" /> <span className="italic">macht der HYLA sichtbar.</span></>}
            />
          </Reveal>

          <div className="mt-20 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-10">
            <Reveal>
              <div className="relative overflow-hidden rounded-3xl border border-border bg-background">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <div className="flex h-full w-full items-end justify-center bg-gradient-to-b from-[hsl(195,30%,92%)] to-[hsl(195,40%,82%)] p-12">
                    <div className="relative h-3/4 w-1/2 rounded-b-[40%] bg-gradient-to-b from-white/40 via-[hsl(195,50%,80%)]/60 to-[hsl(195,55%,70%)] shadow-inner backdrop-blur-sm border border-white/40" />
                  </div>
                </div>
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-8">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Vorher</p>
                    <p className="mt-2 font-display text-2xl">Klares Wasser</p>
                  </div>
                  <span className="font-display italic text-xl text-muted-foreground">rein</span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="relative overflow-hidden rounded-3xl border border-border bg-background">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <div className="flex h-full w-full items-end justify-center bg-gradient-to-b from-[hsl(30,15%,82%)] to-[hsl(25,20%,65%)] p-12">
                    <div className="relative h-3/4 w-1/2 rounded-b-[40%] bg-gradient-to-b from-[hsl(30,30%,40%)]/70 via-[hsl(25,35%,25%)] to-[hsl(20,40%,15%)] shadow-inner border border-white/20">
                      <div className="absolute inset-x-4 top-3 h-2 rounded-full bg-white/10 blur-sm" />
                    </div>
                  </div>
                </div>
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-8">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Nach 5 Minuten</p>
                    <p className="mt-2 font-display text-2xl">Schmutzwasser</p>
                  </div>
                  <span className="font-display italic text-xl text-foreground">sichtbar</span>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal>
            <p className="mx-auto mt-16 max-w-2xl text-center text-base leading-relaxed text-muted-foreground">
              In nur fünf Minuten zeigt der HYLA, was sich in scheinbar sauberen Räumen wirklich befindet. Ein Moment, der bleibt.
            </p>
          </Reveal>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-28 md:py-40">
        <div className="container-wide">
          <div className="grid items-end gap-10 lg:grid-cols-2">
            <Reveal>
              <SectionHeading
                eyebrow="Sechs Gründe"
                title="Premium-Reinigung, die man spürt."
              />
            </Reveal>
            <Reveal delay={120}>
              <p className="max-w-md text-base leading-relaxed text-muted-foreground lg:ml-auto">
                Der HYLA EST Defender vereint Wasserfilter-Technologie, Luftwäsche und Tiefenreinigung in einem System — entwickelt für Menschen, die genau hinschauen.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b, i) => (
              <Reveal key={b.title} delay={i * 60} className="flex">
                <div className="group flex w-full flex-col bg-background p-10 transition-colors duration-500 hover:bg-surface">
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-surface text-accent transition-all duration-500 group-hover:bg-accent group-hover:text-accent-foreground">
                      <b.icon size={20} strokeWidth={1.4} />
                    </div>
                    <span className="number-mark text-xs">0{i + 1}</span>
                  </div>
                  <h3 className="mt-10 font-display text-2xl tracking-tight">{b.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{b.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT JASMIN */}
      <section className="relative overflow-hidden bg-surface py-28 md:py-40">
        <div className="container-wide grid items-center gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <div className="relative">
              <div className="overflow-hidden rounded-[2rem]">
                <img src={HERO_IMG} alt="Jasmin Harb — HYLA Beraterin Greven" className="h-[680px] w-full object-cover" />
              </div>
              <div className="absolute -bottom-6 -right-6 hidden rounded-2xl border border-border bg-background/90 p-6 backdrop-blur md:block">
                <p className="font-display italic text-lg">„Das ist keine Verkaufstour. Das ist Beratung.“</p>
                <p className="mt-2 text-xs uppercase tracking-[0.22em] text-muted-foreground">— Jasmin Harb</p>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-6 lg:pl-8">
            <Reveal>
              <p className="eyebrow">Über Jasmin</p>
              <h2 className="mt-5 font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl text-balance">
                Eine persönliche Begleiterin für ein gesünderes Zuhause.
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-8 text-base leading-relaxed text-muted-foreground">
                Als selbstständige HYLA Beraterin aus <span className="text-foreground">Greven</span> begleite ich Familien, Haustierbesitzer und Allergiker im gesamten Münsterland dabei, ihr Zuhause auf eine neue Art sauber zu halten. Von Münster über Emsdetten bis Rheine komme ich persönlich zu Ihnen — in Ruhe, ehrlich, ohne Verkaufsdruck.
              </p>
            </Reveal>
            <Reveal delay={180}>
              <div className="mt-10 grid grid-cols-3 gap-6 border-y border-border py-8">
                {[
                  { v: "5+", l: "Jahre Erfahrung" },
                  { v: "300+", l: "Vorführungen" },
                  { v: "100%", l: "vor Ort" },
                ].map((s) => (
                  <div key={s.l}>
                    <p className="font-display text-3xl tracking-tight">{s.v}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">{s.l}</p>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-10 flex flex-wrap gap-4">
                <Button asChild variant="default" size="lg"><Link to="/ueber-mich">Mehr über mich <ArrowRight size={16} /></Link></Button>
                <Button asChild variant="outline" size="lg"><Link to="/termin">Termin vereinbaren</Link></Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-28 md:py-40">
        <div className="container-narrow">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="Kundenstimmen aus dem Münsterland"
              title="Vertrauen entsteht im Wohnzimmer."
            />
          </Reveal>
          <TestimonialSlider items={testimonials} />
        </div>
      </section>

      {/* LOCAL SEO BAND */}
      <section className="relative overflow-hidden bg-surface py-28">
        <div className="container-wide grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Persönlich vor Ort</p>
            <h2 className="mt-5 font-display text-4xl leading-tight tracking-tight sm:text-5xl text-balance">
              HYLA Vorführung in Greven, Münster, Emsdetten und Umgebung.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
              Sie möchten den HYLA EST Defender nicht nur online sehen, sondern selbst erleben? Als HYLA Beraterin für Greven, Münster, Emsdetten, Rheine und das gesamte Münsterland biete ich persönliche Vorführungen direkt bei Ihnen zuhause an — kostenlos, unverbindlich, ohne Verkaufsdruck.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-3">
              {["Greven","Münster","Emsdetten","Rheine","Telgte","Saerbeck","Altenberge","Nordwalde","Steinfurt","Ibbenbüren","Osnabrück","Münsterland"].map((c) => (
                <span key={c} className="flex items-center gap-2 text-sm text-foreground">
                  <MapPin size={13} className="text-accent" /> {c}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="overflow-hidden rounded-3xl border border-border">
              <img src={LIVING_IMG} alt="Modernes minimalistisches Zuhause im Münsterland" className="h-[560px] w-full object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-28 md:py-40">
        <div className="container-narrow grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow">Häufige Fragen</p>
              <h2 className="mt-5 font-display text-4xl leading-tight tracking-tight sm:text-5xl text-balance">
                Antworten, bevor Sie fragen müssen.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-muted-foreground">
                Eine Auswahl der häufigsten Fragen zur HYLA Vorführung und der Wasserfilter-Technologie.
              </p>
              <Button asChild variant="link" className="mt-8 text-sm">
                <Link to="/termin">Noch eine Frage? Schreiben Sie mir <ArrowRight size={14} /></Link>
              </Button>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal>
              <Accordion type="single" collapsible className="w-full divide-y divide-border border-y border-border">
                {faqs.map((f, i) => (
                  <AccordionItem key={i} value={`item-${i}`} className="border-0">
                    <AccordionTrigger className="py-6 text-left font-display text-xl tracking-tight hover:no-underline">
                      {f.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                      {f.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA */}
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
    <section className="relative overflow-hidden pt-28 md:pt-40">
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
              <Button asChild size="lg" variant="default"><Link to="/hyla-est-defender">HYLA kennenlernen <ArrowRight size={16} /></Link></Button>
              <Button asChild size="lg" variant="outline"><Link to="/termin">Termin vereinbaren</Link></Button>
            </div>
            <div className="fade-up fade-up-delay-4 mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-2"><BadgeCheck size={14} className="text-accent" /> Kostenlos & unverbindlich</span>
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

function TestimonialSlider({ items }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setActive((p) => (p + 1) % items.length), 6500);
    return () => clearInterval(t);
  }, [items.length]);

  return (
    <div className="mt-20">
      <div className="relative min-h-[280px]">
        {items.map((t, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-all duration-1000 ${i === active ? "opacity-100" : "opacity-0 pointer-events-none"}`}
          >
            <div className="mx-auto max-w-3xl text-center">
              <Quote className="mx-auto h-12 w-12 text-accent" strokeWidth={1} />
              <p className="mt-8 font-display text-2xl leading-snug text-foreground sm:text-3xl text-balance">
                „{t.quote}“
              </p>
              <div className="mt-10 flex items-center justify-center gap-3 text-sm">
                <span className="h-px w-8 bg-accent" />
                <span className="font-medium">{t.name}</span>
                <span className="text-muted-foreground">· {t.location}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-12 flex justify-center gap-2">
        {items.map((_, i) => (
          <button
            key={i}
            aria-label={`Slide ${i + 1}`}
            onClick={() => setActive(i)}
            className={`h-px transition-all duration-500 ${i === active ? "w-10 bg-foreground" : "w-6 bg-border"}`}
          />
        ))}
      </div>
    </div>
  );
}

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-foreground text-background">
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
          <Button asChild size="lg" variant="gold"><Link to="/termin">Kostenlosen Termin anfragen <ArrowRight size={16} /></Link></Button>
          <Button asChild size="lg" variant="outline" className="border-background/20 text-background hover:border-background/60 hover:bg-background/5"><Link to="/hyla-est-defender">HYLA entdecken</Link></Button>
        </div>
      </div>
    </section>
  );
}
