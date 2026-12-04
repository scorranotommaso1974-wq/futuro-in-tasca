"use client";

import React from "react";
import Link from "next/link";
import {
  Printer,
  Download,
  RotateCcw,
  CheckCircle2,
  Lock,
  Star,
  Award,
  Globe2,
} from "lucide-react";
import { SDG_GOALS } from "@/data/sdgs";
import { getAvatarById } from "@/data/avatars";
import { useApp } from "@/context/AppContext";
import { SdgBadge } from "@/components/SdgBadge";

export default function Agenda2030Page() {
  const { progress, setStudentName, resetProgress } = useApp();
  const avatar = getAvatarById(progress.avatarId);

  const unlockedCount = progress.unlockedSdgs.length;
  const pct = Math.round((unlockedCount / SDG_GOALS.length) * 100);

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `passaporto-agenda2030-${(progress.studentName || "studente").toLowerCase().replace(/\s+/g, "-")}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="container page-section">
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem", marginBottom: "1.5rem" }}>
        <div>
          <span className="tag tag-brand" style={{ marginBottom: "0.5rem" }}>
            <Globe2 size={15} /> Educazione Civica &amp; Sviluppo Sostenibile
          </span>
          <h1 style={{ fontSize: "clamp(1.75rem, 3vw, 2.4rem)" }}>
            Passaporto Agenda 2030
          </h1>
          <p style={{ color: "var(--text-secondary)", marginTop: "0.35rem", maxWidth: "64ch" }}>
            Ogni attività completata nell&apos;Angolo Super o nell&apos;Angolo Teen sblocca gli Obiettivi ONU collegati all&apos;educazione finanziaria. Puoi stampare o salvare in PDF l&apos;attestato per il tuo portfolio scolastico.
          </p>
        </div>

        <div className="no-print" style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
          <button type="button" className="btn btn-primary" onClick={() => window.print()}>
            <Printer size={16} /> Stampa / Salva PDF
          </button>
          <button type="button" className="btn btn-outline" onClick={handleExportJson}>
            <Download size={16} /> Esporta Backup
          </button>
          <button type="button" className="btn btn-soft" onClick={resetProgress}>
            <RotateCcw size={16} /> Azzera
          </button>
        </div>
      </div>

      {/* Printable Certificate Card */}
      <section
        className="surface-card"
        style={{
          padding: "1.75rem",
          marginBottom: "1.75rem",
          display: "grid",
          gridTemplateColumns: "auto minmax(0, 1fr)",
          gap: "1.35rem",
          alignItems: "center",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={avatar.image}
          alt={`Avatar ${avatar.name}`}
          style={{ width: 92, height: 92, borderRadius: "50%", objectFit: "cover", border: "3px solid var(--border-subtle)" }}
        />

        <div style={{ display: "flex", flexDirection: "column", gap: "0.7rem" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.75rem" }}>
            <div>
              <div style={{ fontSize: "0.82rem", fontWeight: 800, textTransform: "uppercase", color: "var(--brand-ink)" }}>
                Attestato di Percorso · FuturoInTasca
              </div>
              <h2 style={{ fontSize: "1.5rem" }}>
                {progress.studentName || "Studente Esploratore"}
              </h2>
            </div>

            <div className="no-print" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <label htmlFor="passport-name" style={{ fontSize: "0.86rem", fontWeight: 700 }}>
                Nome sull&apos;attestato:
              </label>
              <input
                id="passport-name"
                type="text"
                value={progress.studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Inserisci nome e classe"
                style={{
                  padding: "0.45rem 0.75rem",
                  borderRadius: "10px",
                  border: "1.5px solid var(--border-strong)",
                  background: "var(--bg-surface)",
                  color: "var(--text-primary)",
                }}
              />
            </div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", fontSize: "0.94rem", color: "var(--text-secondary)" }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
              <Award size={17} color="var(--brand-primary)" />
              <strong>{unlockedCount} / {SDG_GOALS.length}</strong> Obiettivi Agenda 2030 sbloccati
            </span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
              <CheckCircle2 size={17} color="var(--success-text)" />
              <strong>{progress.completedActivities.length}</strong> attività completate · <strong>{progress.visitedHotspots.length}</strong> punti tour scoperti
            </span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
              <Star size={17} color="var(--super-primary)" fill="currentColor" />
              <strong>{progress.stars}</strong> stelle
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <div className="progress-track" style={{ flex: 1, height: 14 }}>
              <div className="progress-fill" style={{ width: `${pct}%` }} />
            </div>
            <strong>{pct}%</strong>
          </div>
        </div>
      </section>

      {/* 7 SDG Cards */}
      <h2 style={{ fontSize: "1.35rem", marginBottom: "1rem" }}>
        I 7 Obiettivi ONU collegati all&apos;Educazione Finanziaria
      </h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "1.1rem" }}>
        {SDG_GOALS.map((goal) => {
          const unlocked = progress.unlockedSdgs.includes(goal.number);
          return (
            <article
              key={goal.number}
              className="surface-card"
              style={{
                padding: "1.3rem",
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
                opacity: unlocked ? 1 : 0.88,
                borderColor: unlocked ? goal.color : "var(--border-subtle)",
              }}
            >
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
                <SdgBadge number={goal.number} />
                {unlocked ? (
                  <span className="tag tag-success" style={{ whiteSpace: "nowrap" }}>
                    <CheckCircle2 size={14} /> Sbloccato
                  </span>
                ) : (
                  <span className="tag" style={{ background: "var(--bg-subtle)", color: "var(--text-secondary)", whiteSpace: "nowrap" }}>
                    <Lock size={13} /> Da sbloccare
                  </span>
                )}
              </div>

              <h3 style={{ fontSize: "1.12rem" }}>{goal.title}</h3>
              <p style={{ fontSize: "0.92rem", color: "var(--text-primary)" }}>
                <strong>Legame finanziario:</strong> {goal.financialLink}
              </p>
              <p style={{ fontSize: "0.88rem", color: "var(--text-secondary)" }}>
                <strong>Angolo Super:</strong> {goal.superExplanation}
              </p>
              <p style={{ fontSize: "0.88rem", color: "var(--text-secondary)" }}>
                <strong>Angolo Teen (ITE):</strong> {goal.teenExplanation}
              </p>
              <div style={{ fontSize: "0.82rem", padding: "0.65rem 0.8rem", borderRadius: "10px", background: "var(--bg-subtle)", color: "var(--text-secondary)", marginTop: "auto" }}>
                <strong>Si sblocca con:</strong> {goal.unlockSources.join(" · ")}
              </div>
            </article>
          );
        })}
      </div>

      <div className="no-print" style={{ marginTop: "2rem", display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
        <Link href="/super" className="btn btn-super">Vai all&apos;Angolo Super</Link>
        <Link href="/teen" className="btn btn-teen">Vai all&apos;Angolo Teen</Link>
      </div>
    </div>
  );
}
