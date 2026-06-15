import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Mail, Phone, MapPin, User, Calendar, Sparkles, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import Reveal from "@/components/Reveal";
import { cn } from "@/lib/utils";

const topics = [
  { id: "vorfuehrung", icon: Sparkles, title: "Produktvorführung", desc: "Erleben Sie den HYLA EST Defender live bei Ihnen zuhause." },
  { id: "beratung", icon: Calendar, title: "Beratung", desc: "Persönliche Beratung zu Raumluft, Allergien & Sauberkeit." },
  { id: "karriere", icon: Briefcase, title: "Karrieregespräch", desc: "Unverbindlich starten — nebenberuflich oder hauptberuflich." },
];

export default function Termin() {
  const [topic, setTopic] = useState("vorfuehrung");
  const [form, setForm] = useState({ vorname: "", nachname: "", telefon: "", email: "", ort: "", nachricht: "" });
  const [sent, setSent] = useState(false);

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    // Frontend prototype — no backend submission. Persist to localStorage as demo.
    const payload = { ...form, topic, ts: new Date().toISOString() };
    try {
      const existing = JSON.parse(localStorage.getItem("hyla_requests") || "[]");
      localStorage.setItem("hyla_requests", JSON.stringify([payload, ...existing]));
    } catch {}
    toast.success("Vielen Dank — Ihre Anfrage ist eingegangen.", { description: "Jasmin meldet sich persönlich bei Ihnen." });
    setSent(true);
  };

  return (
    <div>
      <section className="relative pt-28 md:pt-40" data-testid="termin-hero">
        <div className="container-wide">
          <div className="grid items-end gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="eyebrow-serif">Termin anfragen — Münsterland</p>
                <h1 className="mt-4 font-display text-[44px] leading-[0.98] tracking-tight sm:text-6xl lg:text-[96px] text-balance">
                  Ein <em className="font-serif-soft italic text-muted-foreground">unverbindlicher</em> Termin.
                </h1>
                <p className="mt-6 max-w-2xl font-serif-soft text-2xl italic leading-snug text-accent sm:text-3xl">
                  Ein neuer Blick auf Ihr Zuhause.
                </p>
              </Reveal>
              <Reveal delay={120}>
                <p className="mt-10 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                  Füllen Sie das Formular kurz aus — ich melde mich persönlich bei Ihnen, um einen passenden Termin in Greven, Münster oder im Münsterland zu finden.
                </p>
              </Reveal>
            </div>
            <Reveal className="lg:col-span-5" delay={140}>
              <div className="rounded-3xl border border-border bg-surface p-8 sm:p-10">
                <p className="text-[10px] uppercase tracking-[0.32em] text-muted-foreground">Direkter Kontakt</p>
                <div className="mt-2 h-px w-10 bg-accent" />
                <a href="tel:+4915112345678" className="mt-6 flex items-center gap-3 font-display text-2xl tracking-tight hover:text-accent" data-testid="termin-phone">
                  <Phone size={18} className="text-accent" /> +49 (0) 151 12345678
                </a>
                <a href="mailto:jasmin@hyla-muensterland.de" className="mt-4 flex items-center gap-3 font-serif-soft text-xl italic hover:text-accent" data-testid="termin-email">
                  <Mail size={18} className="text-accent" /> jasmin@hyla-muensterland.de
                </a>
                <p className="mt-5 flex items-center gap-3 text-sm text-muted-foreground">
                  <MapPin size={16} className="text-accent" /> 48268 Greven · NRW
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FORM */}
      <section className="py-24 md:py-32">
        <div className="container-narrow">
          <Reveal>
            <div className="rounded-[2rem] border border-border bg-background p-8 sm:p-12 md:p-16 shadow-[0_30px_80px_-40px_hsl(240_3%_12%/0.15)]">
              {!sent ? (
                <form onSubmit={submit} className="space-y-12">
                  {/* Topic selection */}
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Worum geht es?</p>
                    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                      {topics.map((t) => {
                        const active = topic === t.id;
                        return (
                          <button
                            type="button"
                            key={t.id}
                            onClick={() => setTopic(t.id)}
                            className={cn(
                              "group relative text-left rounded-2xl border p-6 transition-all duration-500",
                              active
                                ? "border-foreground bg-foreground text-background"
                                : "border-border bg-background hover:border-foreground/40"
                            )}
                          >
                            <div className="flex items-center justify-between">
                              <t.icon size={18} strokeWidth={1.5} className={cn(active ? "text-accent" : "text-accent")} />
                              <span className={cn(
                                "flex h-5 w-5 items-center justify-center rounded-full border transition-colors",
                                active ? "border-background bg-accent" : "border-border"
                              )}>
                                {active && <Check size={12} className="text-foreground" strokeWidth={3} />}
                              </span>
                            </div>
                            <p className="mt-12 font-display text-xl tracking-tight">{t.title}</p>
                            <p className={cn(
                              "mt-2 text-xs leading-relaxed",
                              active ? "text-background/70" : "text-muted-foreground"
                            )}>{t.desc}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Fields */}
                  <div className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2">
                    <Field id="vorname" label="Vorname" value={form.vorname} onChange={update("vorname")} icon={User} />
                    <Field id="nachname" label="Nachname" value={form.nachname} onChange={update("nachname")} />
                    <Field id="telefon" label="Telefonnummer" type="tel" value={form.telefon} onChange={update("telefon")} icon={Phone} />
                    <Field id="email" label="E-Mail" type="email" value={form.email} onChange={update("email")} icon={Mail} />
                    <Field id="ort" label="Ort" value={form.ort} onChange={update("ort")} icon={MapPin} placeholder="Greven, Münster, Emsdetten..." className="sm:col-span-2" />

                    <div className="sm:col-span-2">
                      <Label htmlFor="nachricht" className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Nachricht</Label>
                      <Textarea
                        id="nachricht"
                        value={form.nachricht}
                        onChange={update("nachricht")}
                        rows={5}
                        placeholder="Gerne können Sie uns weitere Details mitteilen ..."
                        className="mt-3 border-0 border-b border-border bg-transparent px-0 text-base placeholder:text-muted-foreground/60 focus-visible:border-foreground focus-visible:ring-0 rounded-none resize-none"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-8 border-t border-border pt-10 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
                      {["Kostenlos", "Unverbindlich", "Persönliche Beratung"].map((t) => (
                        <span key={t} className="flex items-center gap-2 text-foreground">
                          <Check size={15} className="text-accent" /> {t}
                        </span>
                      ))}
                    </div>
                    <Button type="submit" size="lg" variant="gold">
                      Unverbindliche Anfrage senden <ArrowRight size={16} />
                    </Button>
                  </div>
                </form>
              ) : (
                <div className="text-center py-12">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-border bg-surface">
                    <Check size={28} className="text-accent" strokeWidth={1.5} />
                  </div>
                  <h2 className="mt-8 font-display text-4xl tracking-tight sm:text-5xl text-balance">
                    Vielen Dank, {form.vorname || "schön"}.
                  </h2>
                  <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
                    Ihre unverbindliche Anfrage ist eingegangen. Jasmin meldet sich persönlich bei Ihnen — in der Regel innerhalb von 24 Stunden.
                  </p>
                  <div className="mt-10 flex flex-wrap justify-center gap-4">
                    <Button asChild variant="outline"><Link to="/">Zurück zur Startseite</Link></Button>
                    <Button onClick={() => { setSent(false); setForm({ vorname: "", nachname: "", telefon: "", email: "", ort: "", nachricht: "" }); }} variant="ghost">
                      Neue Anfrage
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </Reveal>

          {/* Reassurance */}
          <div className="mt-16 grid gap-8 sm:grid-cols-3">
            {[
              { t: "Persönlich vor Ort", d: "Greven, Münster, Emsdetten, Rheine — das gesamte Münsterland." },
              { t: "Keine Hotline", d: "Direkte Ansprechpartnerin. Ein Name. Ein Gesicht." },
              { t: "Ohne Verkaufsdruck", d: "Sie entscheiden, ob HYLA zu Ihnen passt — in Ihrem Tempo." },
            ].map((c) => (
              <div key={c.t} className="flex flex-col items-start">
                <span className="h-px w-8 bg-accent" />
                <p className="mt-4 font-display text-xl tracking-tight">{c.t}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function Field({ id, label, value, onChange, type = "text", icon: Icon, placeholder, className }) {
  return (
    <div className={cn("relative", className)}>
      <Label htmlFor={id} className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">{label}</Label>
      <div className="relative mt-3">
        {Icon && <Icon size={15} className="absolute left-0 top-1/2 -translate-y-1/2 text-muted-foreground/70" />}
        <Input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={cn(
            "h-12 border-0 border-b border-border bg-transparent rounded-none px-0 text-base placeholder:text-muted-foreground/50 focus-visible:border-foreground focus-visible:ring-0",
            Icon && "pl-7"
          )}
        />
      </div>
    </div>
  );
}
