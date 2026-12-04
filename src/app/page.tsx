"use client";

import React from "react";
import Link from "next/link";
import {
  Sparkles,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Globe2,
  SlidersHorizontal,
} from "lucide-react";
import { AVATARS, getAvatarById } from "@/data/avatars";
import { SDG_GOALS } from "@/data/sdgs";
import { useApp } from "@/context/AppContext";
import { AvatarGuide } from "@/components/AvatarGuide";
import { SdgBadge } from "@/components/SdgBadge";
import styles from "./page.module.css";

export default function HomePage() {
  const { progress, setAvatarId, setStudentName, applyNeuroPreset } = useApp();
  const activeAvatar = getAvatarById(progress.avatarId);

  return (
    <div className="container">
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div>
            <span className={styles.heroKicker}>
              <Globe2 size={16} aria-hidden="true" />
              Educazione Finanziaria Inclusiva · Agenda 2030
            </span>
            <h1 className={styles.heroTitle}>
              Imparare a gestire il denaro, al proprio ritmo e con chiarezza.
            </h1>
            <p className={styles.heroLead}>
              <strong>FuturoInTasca</strong> è la piattaforma interattiva con avatar parlanti, tour esplorabili stile ThingLink e mini-giochi su due livelli: <strong>Angolo Super</strong> per ragazzi neurodivergenti e <strong>Angolo Teen</strong> per studenti di Istituti Tecnici Economici.
            </p>
            <div className={styles.heroActions}>
              <Link href="/super" className="btn btn-super">
                <Sparkles size={17} aria-hidden="true" />
                Entra nell&apos;Angolo Super
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/teen" className="btn btn-teen">
                <TrendingUp size={17} aria-hidden="true" />
                Entra nell&apos;Angolo Teen (ITE)
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <button type="button" className="btn btn-outline" onClick={applyNeuroPreset}>
                <SlidersHorizontal size={16} aria-hidden="true" />
                Modalità Calma DSA
              </button>
            </div>
          </div>

          <div className={styles.heroVisual}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/tours/tour-super-piazza.svg"
              alt="Anteprima del tour interattivo La Piazza del Quartiere"
              className={styles.previewImg}
            />
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.75rem", flexWrap: "wrap" }}>
              <div>
                <div style={{ fontWeight: 800, fontSize: "0.98rem", display: "flex", alignItems: "center", gap: 6 }}>
                  <MapPin size={16} color="var(--brand-primary)" />
                  Tour Interattivi stile ThingLink
                </div>
                <p style={{ fontSize: "0.86rem", color: "var(--text-secondary)" }}>
                  Ambienti reali cliccabili con hotspot, audio vocale e micro-quiz.
                </p>
              </div>
              <Link href="/super/tour" className="btn btn-soft" style={{ padding: "0.5rem 0.9rem" }}>
                Esplora ora
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Two Tracks Comparison */}
      <section className={styles.tracksSection} aria-labelledby="tracks-heading">
        <h2 id="tracks-heading" style={{ fontSize: "1.55rem", marginBottom: "1rem" }}>
          Scegli il tuo percorso
        </h2>
        <div className={styles.tracksGrid}>
          {/* Angolo Super */}
          <article className={`${styles.trackCard} ${styles.trackSuper}`}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
              <span className="tag tag-super">🌟 Angolo Super</span>
              <span style={{ fontSize: "0.84rem", fontWeight: 700, color: "var(--super-ink)" }}>
                Neurodivergenza · BES · Autonomia
              </span>
            </div>
            <h3 style={{ fontSize: "1.45rem" }}>Imparo con calma, un passo alla volta</h3>
            <p style={{ color: "var(--text-secondary)" }}>
              Ambiente sereno senza timer, frasi brevi e concrete, lettura vocale in italiano, supporto visivo con Euro reali e feedback sempre incoraggianti.
            </p>
            <ul className={styles.featureList}>
              <li>
                <CheckCircle2 size={18} color="var(--super-primary)" style={{ flexShrink: 0, marginTop: 3 }} />
                <span><strong>Tour interattivo:</strong> La Piazza del Quartiere &amp; Il Supermercato</span>
              </li>
              <li>
                <CheckCircle2 size={18} color="var(--super-primary)" style={{ flexShrink: 0, marginTop: 3 }} />
                <span><strong>4 Mini-giochi:</strong> Bisogno o Desiderio, Caccia al Resto Euro, I 3 Barattoli, Scudo Sicuro</span>
              </li>
              <li>
                <CheckCircle2 size={18} color="var(--super-primary)" style={{ flexShrink: 0, marginTop: 3 }} />
                <span><strong>Accessibilità nativa:</strong> Tema Calma, Font Lexend/Atkinson, Voce TTS</span>
              </li>
            </ul>
            <div style={{ marginTop: "auto", paddingTop: "0.5rem", display: "flex", gap: "0.65rem", flexWrap: "wrap" }}>
              <Link href="/super" className="btn btn-super">
                Apri Angolo Super <ArrowRight size={16} />
              </Link>
              <Link href="/super/tour" className="btn btn-outline">
                Tour Piazza
              </Link>
            </div>
          </article>

          {/* Angolo Teen */}
          <article className={`${styles.trackCard} ${styles.trackTeen}`}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
              <span className="tag tag-teen">🚀 Angolo Teen (ITE)</span>
              <span style={{ fontSize: "0.84rem", fontWeight: 700, color: "var(--teen-ink)" }}>
                AFM · SIA · RIM · Turismo
              </span>
            </div>
            <h3 style={{ fontSize: "1.45rem" }}>Competenze economico-finanziarie reali</h3>
            <p style={{ color: "var(--text-secondary)" }}>
              Progettato per l&apos;Istituto Tecnico Economico: busta paga, TAEG/TAN, inflazione, interesse composto, finanza sostenibile ESG e difesa da phishing e BNPL.
            </p>
            <ul className={styles.featureList}>
              <li>
                <CheckCircle2 size={18} color="var(--teen-primary)" style={{ flexShrink: 0, marginTop: 3 }} />
                <span><strong>Tour interattivo:</strong> La Città dell&apos;Economia &amp; La Scrivania Digitale</span>
              </li>
              <li>
                <CheckCircle2 size={18} color="var(--teen-primary)" style={{ flexShrink: 0, marginTop: 3 }} />
                <span><strong>3 Simulatori ITE:</strong> Busta Paga &amp; 50/30/20, Macchina del Tempo Finanziaria, Scam Buster</span>
              </li>
              <li>
                <CheckCircle2 size={18} color="var(--teen-primary)" style={{ flexShrink: 0, marginTop: 3 }} />
                <span><strong>Educazione Civica &amp; UDL:</strong> Passaporto Agenda 2030 stampabile + strumenti DSA attivi</span>
              </li>
            </ul>
            <div style={{ marginTop: "auto", paddingTop: "0.5rem", display: "flex", gap: "0.65rem", flexWrap: "wrap" }}>
              <Link href="/teen" className="btn btn-teen">
                Apri Angolo Teen <ArrowRight size={16} />
              </Link>
              <Link href="/teen/tour" className="btn btn-outline">
                Tour Città
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* Avatar Picker */}
      <section className={styles.avatarSection} aria-labelledby="avatar-heading">
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "1rem", marginBottom: "1.15rem" }}>
          <div>
            <h2 id="avatar-heading" style={{ fontSize: "1.55rem" }}>
              Scegli l&apos;Avatar che ti accompagnerà
            </h2>
            <p style={{ color: "var(--text-secondary)", marginTop: "0.25rem" }}>
              Il tuo compagno di viaggio spiega ogni passo, legge i testi ad alta voce e ti incoraggia senza mai giudicare.
            </p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <label htmlFor="student-name-input" style={{ fontWeight: 700, fontSize: "0.9rem" }}>
              Il tuo nome (opzionale):
            </label>
            <input
              id="student-name-input"
              type="text"
              placeholder="Es. Marco o Sara"
              value={progress.studentName}
              onChange={(e) => setStudentName(e.target.value)}
              maxLength={32}
              style={{
                padding: "0.5rem 0.85rem",
                borderRadius: "10px",
                border: "1.5px solid var(--border-strong)",
                background: "var(--bg-surface)",
                color: "var(--text-primary)",
                minHeight: 42,
              }}
            />
          </div>
        </div>

        <div className={styles.avatarGrid}>
          {AVATARS.map((av) => {
            const selected = av.id === progress.avatarId;
            return (
              <button
                key={av.id}
                type="button"
                id={`select-avatar-${av.id}`}
                className={`${styles.avatarCard} ${selected ? styles.avatarCardActive : ""}`}
                onClick={() => setAvatarId(av.id)}
                aria-pressed={selected}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={av.image} alt={`Avatar ${av.name}`} className={styles.avatarPortrait} />
                <div>
                  <div style={{ fontWeight: 800, fontSize: "1.08rem" }}>{av.name}</div>
                  <div style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--brand-ink)" }}>{av.role}</div>
                </div>
                <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)" }}>{av.styleNote}</p>
              </button>
            );
          })}
        </div>

        <div style={{ marginTop: "1.15rem" }}>
          <AvatarGuide message={activeAvatar.greetingSuper} />
        </div>
      </section>

      {/* Agenda 2030 Strip */}
      <section className={`surface-card ${styles.sdgBanner}`} aria-labelledby="sdg-home-heading">
        <div style={{ maxWidth: 640, display: "flex", flexDirection: "column", gap: "0.7rem" }}>
          <h2 id="sdg-home-heading" style={{ fontSize: "1.4rem" }}>
            Collegato agli Obiettivi dell&apos;Agenda 2030 (Educazione Civica)
          </h2>
          <p style={{ color: "var(--text-secondary)" }}>
            Ogni gioco e ogni punto scoperto nei tour sblocca i badge ufficiali dell&apos;Agenda 2030 nel tuo Passaporto personale stampabile. Hai già sbloccato{" "}
            <strong>{progress.unlockedSdgs.length} di {SDG_GOALS.length} obiettivi</strong>.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
            {SDG_GOALS.map((g) => (
              <SdgBadge key={g.number} number={g.number} compact />
            ))}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
          <Link href="/agenda-2030" className="btn btn-primary">
            Apri Passaporto Agenda 2030 <ArrowRight size={16} />
          </Link>
          <Link href="/docenti" className="btn btn-outline">
            Guida per Docenti &amp; Educatori
          </Link>
        </div>
      </section>
    </div>
  );
}
