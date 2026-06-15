import { Link } from "react-router-dom";
import { ArrowRight, Heart, Sparkles, Users, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { FinalCTA } from "@/pages/Home";

const PORTRAIT = "https://images.pexels.com/photos/7318795/pexels-photo-7318795.jpeg";
const LIFESTYLE = "https://images.unsplash.com/photo-1585128792020-803d29415281";

const sections = [
  {
    eyebrow: "01 · Wer ich bin",
    title: "Wer ist Jasmin Harb?",
    body: "Ich bin Jasmin — selbstständige HYLA Beraterin aus Greven, im Herzen des Münsterlands. Ich glaube daran, dass ein Zuhause mehr ist als nur ein Ort: Es ist der Raum, in dem wir atmen, leben und uns regenerieren. Genau deshalb begeistert mich, was der HYLA EST Defender möglich macht.",
  },
  {
    eyebrow: "02 · Meine Motivation",
    title: "Warum HYLA?",
    body: "Mein erster Kontakt mit HYLA war eine Vorführung in meinem eigenen Wohnzimmer. Was ich im Wasser sah, veränderte meinen Blick auf Sauberkeit. Seitdem bringe ich diese Erfahrung zu Familien in Greven, Münster, Emsdetten und der gesamten Region — mit echtem Interesse, nicht mit Verkaufsdruck.",
  },
  {
    eyebrow: "03 · Was mich antreibt",
    title: "Was begeistert mich daran?",
    body: "Der ehrliche Moment. Wenn Menschen den Unterschied spüren — die Raumluft, die Sauberkeit der Polster, die Ruhe in der Nase eines Allergikers. Beratung bedeutet für mich, zuzuhören, zu erklären und zu begleiten. Auch nach dem Termin bin ich persönliche Ansprechpartnerin.",
  },
  {
    eyebrow: "04 · Für wen",
    title: "Für wen ist HYLA besonders interessant?",
    body: "Für Familien mit Kindern, Haustierbesitzer, Allergiker und Menschen, die bewusst auf ihre Gesundheit und Raumluft achten. Überall im Münsterland — von Münster über Telgte und Saerbeck bis Rheine und Osnabrück.",
  },
];

const values = [
  { icon: Heart, title: "Nähe", desc: "Persönlich. Vor Ort. Ohne anonyme Hotline." },
  { icon: ShieldCheck, title: "Vertrauen", desc: "Ehrliche Beratung statt Verkaufsdruck." },
  { icon: Sparkles, title: "Authentizität", desc: "Ich empfehle nur, woran ich selbst glaube." },
  { icon: Users, title: "Begleitung", desc: "Auch nach dem Termin persönlich erreichbar." },
];

export default function UeberMich() {
  return (
    <div>
      {/* HERO */}
      <section className="relative pt-32 md:pt-40">
        <div className="container-wide">
          <div className="grid items-end gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Reveal>
                <p className="eyebrow">Über Mich · Greven · Münsterland</p>
                <h1 className="mt-6 font-display text-[44px] leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl text-balance">
                  Eine persönliche Expertin <span className="italic text-muted-foreground">für Ihr Zuhause.</span>
                </h1>
                <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                  Als selbstständige HYLA Beraterin aus Greven begleite ich Familien, Haustierbesitzer und Allergiker im gesamten Münsterland dabei, ihr Zuhause auf eine völlig neue Art sauber zu halten.
                </p>
              </Reveal>
            </div>
            <Reveal className="lg:col-span-6" delay={120}>
              <div className="relative overflow-hidden rounded-[2rem] border border-border">
                <img src={PORTRAIT} alt="Portrait Jasmin Harb" className="h-[640px] w-full object-cover" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* STORY SECTIONS */}
      <section className="py-28 md:py-40">
        <div className="container-narrow space-y-28">
          {sections.map((s, i) => (
            <Reveal key={s.title}>
              <div className="grid items-start gap-10 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <p className="text-[11px] uppercase tracking-[0.32em] text-accent">{s.eyebrow}</p>
                </div>
                <div className="lg:col-span-8">
                  <h2 className="font-display text-3xl leading-tight tracking-tight sm:text-4xl lg:text-5xl text-balance">
                    {s.title}
                  </h2>
                  <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                    {s.body}
                  </p>
                </div>
              </div>
              {i < sections.length - 1 && <div className="hairline mt-24" />}
            </Reveal>
          ))}
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-surface py-28 md:py-40">
        <div className="container-wide">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="Meine Werte"
              title="Beratung, die im Wohnzimmer beginnt."
            />
          </Reveal>
          <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 80} className="flex">
                <div className="flex w-full flex-col bg-background p-10">
                  <v.icon size={22} strokeWidth={1.4} className="text-accent" />
                  <h3 className="mt-10 font-display text-2xl tracking-tight">{v.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* QUOTE LIFESTYLE */}
      <section className="py-28 md:py-40">
        <div className="container-wide grid items-center gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="overflow-hidden rounded-[2rem] border border-border">
              <img src={LIFESTYLE} alt="Modernes minimalistisches Zuhause" className="h-[560px] w-full object-cover" />
            </div>
          </Reveal>
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow">Ein Versprechen</p>
              <p className="mt-6 font-display text-4xl leading-[1.1] tracking-tight sm:text-5xl text-balance">
                „Mir geht es nicht darum, etwas zu verkaufen. Mir geht es darum, dass Sie das Gefühl haben: Hier ist jemand, der wirklich zuhört — und Ihr Zuhause versteht.“
              </p>
              <p className="mt-8 text-sm uppercase tracking-[0.22em] text-muted-foreground">— Jasmin Harb, Greven</p>
              <div className="mt-10">
                <Button asChild size="lg" variant="gold"><Link to="/termin">Persönlichen Termin anfragen <ArrowRight size={16} /></Link></Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}
