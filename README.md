# FuturoInTasca — Educazione Finanziaria Inclusiva & Agenda 2030

Piattaforma web interattiva sviluppata con **Next.js (App Router) + TypeScript + Vanilla CSS**, pronta per il workflow **GitHub + Vercel**.

## Caratteristiche Principali

- **Due percorsi integrati (Universal Design for Learning)**:
  - **🌟 Angolo Super** (`/super`): progettato per ragazzi neurodivergenti (ASD, ADHD, DSA, BES) con linguaggio concreto *Easy-to-Read*, zero timer ansiogeni, micro-passi visibili, monete/banconote Euro reali e feedback incoraggianti.
  - **🚀 Angolo Teen** (`/teen`): progettato per studenti di un **Istituto Tecnico Economico (ITE — AFM, SIA, RIM, Turismo)** con lettura busta paga (Lordo/INPS/IRPEF/Netto), regola 50/30/20, simulatore grafico di interesse composto e inflazione, criteri ESG e difesa da smishing/BNPL.
- **Avatar Tutor Parlanti**: 4 avatar originali (*Leo*, *Maya*, *Nora*, *Sam*) con sintesi vocale in italiano integrata (`Web Speech API`).
- **Motore Tour Interattivi stile ThingLink (Custom & 100% gratuito)**:
  - Ambienti illustrati responsivi con hotspot in coordinate percentuali, micro-quiz integrati, portali multi-stanza, navigazione completa da tastiera e vista lista accessibile.
  - *Angolo Super*: La Piazza del Quartiere ↔ Il Supermercato.
  - *Angolo Teen*: La Città dell'Economia ↔ La Scrivania Digitale.
- **Pannello Comfort Sensoriale & Accessibilità**: disponibile in ogni pagina (anche nell'Angolo Teen), con profilo rapido neurodivergenza, tema *Calma*, *Alto Contrasto* (WCAG AAA), font *Lexend* (DSA) e *Atkinson Hyperlegible*, spaziatura ampia e riduzione animazioni.
- **Agenda 2030 & Educazione Civica** (`/agenda-2030`): mappatura sugli obiettivi ONU **SDG 1, 4, 5, 8, 10, 12, 13** con **Passaporto stampabile / PDF** e privacy-first (`localStorage`, nessun login obbligatorio per minori).
- **Area Docenti** (`/docenti`): raccordo PEI/PDP, curricolo ITE e matrice Educazione Civica.

## Sviluppo Locale

```bash
npm install
npm run dev
```

Apri `http://localhost:3000`.

## Controlli Qualità & Build

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Deploy continuo: GitHub + Vercel

1. Carica questa cartella in una repository su **GitHub** (il workflow `.github/workflows/ci.yml` esegue automaticamente lint, typecheck e build su ogni push e Pull Request).
2. Accedi a **Vercel** → *Add New Project* → importa la repository GitHub.
3. Vercel rileva automaticamente Next.js e utilizza `vercel.json` (regione `mxp1` Milano + header di sicurezza).
4. Ogni modifica su un branch genera un **Preview Deployment** per testare in classe; il merge su `main` pubblica automaticamente in produzione.

## Come aggiungere nuovi contenuti didattici

Tutti i contenuti sono modulari e separati dalla logica:
- `src/data/tours.ts` — Scene e hotspot dei tour interattivi stile ThingLink.
- `src/data/games.ts` — Carte, missioni Euro, casi Scam Buster e scenari budget ITE.
- `src/data/sdgs.ts` — Obiettivi Agenda 2030 e note di Educazione Civica.
- `src/data/avatars.ts` — Profili e frasi degli avatar guida.
