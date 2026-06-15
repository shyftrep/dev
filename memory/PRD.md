# HYLA · Jasmin Harb — Premium Website (PRD)

## Original Problem Statement
Premium, modern, vertrauensvolle Website für HYLA Beraterin Jasmin Harb. Design heavily inspired by Apple, Tesla, Dyson — minimalistisch, viel Whitespace, elegante Typografie, editoriale Qualität. KEIN MLM-/Direct-Sales-Look.

## Pages
- Startseite (`/`)
- Über Mich (`/ueber-mich`)
- HYLA EST Defender (`/hyla-est-defender`)
- Karriere (`/karriere`)
- Termin buchen (`/termin`) — Frontend-Mock

## Design System
**Palette (HSL CSS Variables)**
- Background `#FAFAF8` · Surface `#F3F2EF` · Ink `#1D1D1F`
- Accent Gold `#C5A46D` · Sage `#7A8A84`

**Typografie**
- Display: Playfair Display + Cormorant Garamond (`font-serif-soft`)
- Body: Inter (CV11, SS01, SS03 feature settings)

## Editorial-System (NEU — Feb 2026)
Um Repetition zu vermeiden, gibt es jetzt mehrere Section-Archetypen statt nur „Eyebrow + Headline + Card-Grid":

**CSS-Utilities (`index.css`)**
- `.eyebrow` (Hairline + Caps), `.eyebrow-stamp` (Rauten-Akzent), `.eyebrow-serif` (Italic Cormorant)
- `.label-vertical` (rotated rubrik-label)
- `.drop-cap` (Editorial Drop-Cap)
- `.roman` (Oversize Italic Roman Numeral)
- `.leader-row / .leader` (Magazine-TOC Leader Dots)

**Editorial-Komponenten (`/components/editorial/`)**
- `ChapterMark.jsx` — Roman Numeral + tracked label
- `EditorialIndex.jsx` — TOC-Liste mit Leader Dots (ersetzt Card-Grids)
- `PullQuote.jsx` — Magazine Pull Quote mit Gold-Rule
- `BentoTile.jsx` — Asymmetric Bento Tiles mit Tone-Variants (cream/sand/ink/sage/gold) + Image-Variante
- `Rubrik.jsx` — Vertical rotated label paired with title

## Section-Archetypen (Variety)
| Page | Section Archetype |
|------|---------------------|
| Home / Problem | Editorial Index (Leader Dots) + Chapter Mark "I" |
| Home / Vergleich | Bento mit Text-Tile + 2 Wasser-Gläsern |
| Home / Benefits | Rubrik mit vertikalem Label + Asymmetrisches Bento (Image-Tile + Sage/Sand/Gold/Cream Tiles) |
| Home / Jasmin | Drop-Cap-Artikel mit Magazine-Spread |
| Home / Stimmen | Quote-Wall mit 4 unterschiedlich gestylten Cards |
| Home / Pull Quote | Dark band mit Editorial Pull Quote |
| Home / Standorte | Editorial Index Liste mit km-Distanzen |
| Home / FAQ | Chapter Mark "II" + nummerierter Accordion |
| Über Mich | 4 Chapter Marks (I-IV) mit unterschiedlichen Layouts: Drop-Cap → Side-Image → Pull-Quote → Editorial-Liste auf Dark-Bg |
| Produkt | Hero mit Massive Italic + Bild-Overlay; Vertikal-Timeline (Luft→Wasser→Saubere Luft); Specs-Table; Editorial Liste für Zubehör |
| Karriere | Stat-Bar 4er; Editorial Index Pillars; Zigzag Timeline; Pull Quote Story |
| Termin | Editorial Hero + Mock-Form mit Topic-Auswahl |

## SEO-Keywords (alle Seiten)
Greven, Münster, Emsdetten, Rheine, Telgte, Saerbeck, Altenberge, Nordwalde, Steinfurt, Ibbenbüren, Osnabrück, Münsterland, NRW

## Tech Stack
- React 19 + React Router 7
- Tailwind 3 + CRACO
- Shadcn UI Primitives
- Framer Motion (subtle), lucide-react Icons
- Sonner toasts

## Backend
- Keine API-Aufrufe von der Site (Termin-Form persistiert in localStorage als Demo)
- FastAPI Backend läuft, aber ungenutzt für jetzt

## Status (Feb 2026)
- ✅ Alle 5 Seiten mit Editorial-Vielfalt umgesetzt
- ✅ Editorial-System (5 neue Komponenten + 6 CSS-Utilities)
- ✅ data-testid-Attribute auf wichtigen Interaktionselementen
- ⏳ Frontend-Test-Lauf (testing_agent_v3_fork) noch ausstehend
- ⏳ Mobile-Responsive-Polish (Bento/Stack-Verhalten)

## Roadmap (offen)
P1:
- Echte Backend-Submission für Termin-Form (Resend/SendGrid)
- Impressum + Datenschutz + Cookie-Consent
- Light/Dark-Mode-Toggle

P2:
- Newsletter-Anmeldung
- Termin-Kalender mit verfügbaren Slots
- Galerie / Blog für SEO

## Test Credentials
NA — Mock-Form, kein Login.
