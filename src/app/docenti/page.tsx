import React from "react";
import Link from "next/link";
import { GraduationCap, HeartHandshake, BookOpen, Code2, ShieldCheck, ArrowRight } from "lucide-react";
import { SDG_GOALS } from "@/data/sdgs";
import { SdgBadge } from "@/components/SdgBadge";

export default function DocentiPage() {
  return (
    <div className="container page-section">
      <div style={{ marginBottom: "1.75rem" }}>
        <span className="tag tag-brand" style={{ marginBottom: "0.5rem" }}>
          <GraduationCap size={15} /> Area Docenti, Sostegno ed Educatori
        </span>
        <h1 style={{ fontSize: "clamp(1.75rem, 3vw, 2.4rem)" }}>
          Guida Didattica e Progettazione Inclusiva (UDL)
        </h1>
        <p style={{ color: "var(--text-secondary)", marginTop: "0.4rem", maxWidth: "68ch" }}>
          FuturoInTasca è progettata per essere usata subito in classe su LIM, tablet o computer, senza account obbligatori né raccolta di dati personali di minori (GDPR-friendly).
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: "1.25rem", marginBottom: "1.75rem" }}>
        <article className="surface-card" style={{ padding: "1.4rem", display: "flex", flexDirection: "column", gap: "0.7rem" }}>
          <HeartHandshake size={24} color="var(--super-primary)" />
          <h2 style={{ fontSize: "1.2rem" }}>Angolo Super — PEI, PDP &amp; Neurodivergenza</h2>
          <p style={{ fontSize: "0.93rem", color: "var(--text-secondary)" }}>
            Pensato con i docenti di sostegno e gli educatori:
          </p>
          <ul style={{ margin: 0, paddingLeft: "1.2rem", fontSize: "0.92rem", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
            <li><strong>Zero timer e zero penalità</strong>: riduce l&apos;ansia da prestazione e favorisce la regolazione emotiva.</li>
            <li><strong>Prevedibilità</strong>: ogni schermata indica il passo corrente (&ldquo;Carta 2 di 8&rdquo;) e un solo compito chiaro.</li>
            <li><strong>Profilo Comfort Sensoriale</strong>: tema Calma a bassa saturazione, font Lexend/Atkinson, spaziatura ampia e blocco animazioni.</li>
            <li><strong>Sintesi vocale TTS</strong> integrata su avatar, tour interattivi e feedback.</li>
          </ul>
        </article>

        <article className="surface-card" style={{ padding: "1.4rem", display: "flex", flexDirection: "column", gap: "0.7rem" }}>
          <BookOpen size={24} color="var(--teen-primary)" />
          <h2 style={{ fontSize: "1.2rem" }}>Angolo Teen — Curricolo ITE (AFM / SIA / RIM)</h2>
          <p style={{ fontSize: "0.93rem", color: "var(--text-secondary)" }}>
            Raccordo diretto con Economia Aziendale, Diritto, Matematica Finanziaria e PCTO:
          </p>
          <ul style={{ margin: 0, paddingLeft: "1.2rem", fontSize: "0.92rem", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
            <li><strong>Busta paga &amp; fiscalità</strong>: RAL, contributi previdenziali INPS, IRPEF progressiva, netto e regola 50/30/20.</li>
            <li><strong>Matematica finanziaria</strong>: inflazione, potere d&apos;acquisto, capitalizzazione composta, confronto TAN/TAEG.</li>
            <li><strong>Finanza Sostenibile</strong>: criteri ESG, economia circolare, riconoscimento del greenwashing.</li>
            <li><strong>Tutela digitale</strong>: smishing bancario, rischi del BNPL e frodi crypto/FOMO.</li>
          </ul>
        </article>

        <article className="surface-card" style={{ padding: "1.4rem", display: "flex", flexDirection: "column", gap: "0.7rem" }}>
          <ShieldCheck size={24} color="var(--brand-primary)" />
          <h2 style={{ fontSize: "1.2rem" }}>Privacy Scolastica &amp; Valutazione</h2>
          <p style={{ fontSize: "0.93rem", color: "var(--text-secondary)" }}>
            Nessuna registrazione richiesta per iniziare una lezione:
          </p>
          <ul style={{ margin: 0, paddingLeft: "1.2rem", fontSize: "0.92rem", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
            <li><strong>100% locale</strong>: i progressi restano nel browser del dispositivo tramite <code>localStorage</code>.</li>
            <li><strong>Attestato stampabile</strong>: nella pagina Agenda 2030 lo studente può inserire nome/classe e stampare il PDF per il monte ore di Educazione Civica.</li>
            <li><strong>Inclusione trasversale</strong>: anche gli studenti DSA dell&apos;ITE possono attivare font, spaziatura e voce dentro l&apos;Angolo Teen.</li>
          </ul>
        </article>
      </div>

      {/* Agenda 2030 Civic Education Table */}
      <section className="surface-card" style={{ padding: "1.5rem", marginBottom: "1.75rem" }}>
        <h2 style={{ fontSize: "1.3rem", marginBottom: "0.85rem" }}>
          Matrice Educazione Civica &amp; Agenda 2030
        </h2>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.92rem" }}>
            <thead>
              <tr style={{ borderBottom: "2px solid var(--border-strong)", textAlign: "left" }}>
                <th style={{ padding: "0.75rem 0.6rem" }}>Obiettivo ONU</th>
                <th style={{ padding: "0.75rem 0.6rem" }}>Tema Finanziario</th>
                <th style={{ padding: "0.75rem 0.6rem" }}>Collegamento Educazione Civica</th>
              </tr>
            </thead>
            <tbody>
              {SDG_GOALS.map((g) => (
                <tr key={g.number} style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                  <td style={{ padding: "0.75rem 0.6rem" }}>
                    <SdgBadge number={g.number} />
                  </td>
                  <td style={{ padding: "0.75rem 0.6rem" }}>{g.financialLink}</td>
                  <td style={{ padding: "0.75rem 0.6rem", color: "var(--text-secondary)" }}>{g.civicEducationNote}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Open Source Extensibility */}
      <section className="surface-card" style={{ padding: "1.5rem", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "1.25rem" }}>
        <div style={{ maxWidth: 680 }}>
          <h2 style={{ fontSize: "1.25rem", display: "flex", alignItems: "center", gap: 8, marginBottom: "0.45rem" }}>
            <Code2 size={22} color="var(--brand-primary)" />
            Struttura modulare su GitHub + Vercel
          </h2>
          <p style={{ fontSize: "0.94rem", color: "var(--text-secondary)" }}>
            Tutti i tour interattivi stile ThingLink, i dialoghi degli avatar e gli scenari dei giochi sono definiti in file dati separati (<code>src/data/tours.ts</code>, <code>src/data/games.ts</code>, <code>src/data/sdgs.ts</code>). I docenti o gli studenti dell&apos;indirizzo SIA possono proporre nuovi scenari o ambienti con una Pull Request su GitHub, ottenendo subito un&apos;anteprima live su Vercel!
          </p>
        </div>
        <div style={{ display: "flex", gap: "0.65rem", flexWrap: "wrap" }}>
          <Link href="/super/tour" className="btn btn-super">
            Prova Tour Super <ArrowRight size={16} />
          </Link>
          <Link href="/teen/tour" className="btn btn-teen">
            Prova Tour Teen <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
