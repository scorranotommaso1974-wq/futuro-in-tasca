"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight, RotateCcw, Receipt, Leaf } from "lucide-react";
import { TEEN_BUDGET_EVENTS } from "@/data/games";
import { useApp } from "@/context/AppContext";
import { AvatarGuide } from "@/components/AvatarGuide";
import { SdgBadge } from "@/components/SdgBadge";
import styles from "./Games.module.css";

const GROSS_MONTHLY = 1850;
const INPS_DEDUCTION = 170;
const IRPEF_DEDUCTION = 230;
const NET_MONTHLY = GROSS_MONTHLY - INPS_DEDUCTION - IRPEF_DEDUCTION; // 1450€

export function TeenBudgetGame() {
  const { completeActivity } = useApp();
  const [phase, setPhase] = useState<"payslip" | "allocate" | "events" | "summary">("payslip");
  const [needsPct, setNeedsPct] = useState(50);
  const [wantsPct, setWantsPct] = useState(30);
  const savingsPct = Math.max(0, 100 - needsPct - wantsPct);

  const [eventIdx, setEventIdx] = useState(0);
  const [eventFeedback, setEventFeedback] = useState<string | null>(null);
  const [cashDelta, setCashDelta] = useState(0);
  const [esgScore, setEsgScore] = useState(50);

  const needsEur = Math.round((NET_MONTHLY * needsPct) / 100);
  const wantsEur = Math.round((NET_MONTHLY * wantsPct) / 100);
  const savingsEur = NET_MONTHLY - needsEur - wantsEur;

  const handleNeedsChange = (val: number) => {
    const clamped = Math.min(80, Math.max(30, val));
    setNeedsPct(clamped);
    if (clamped + wantsPct > 100) {
      setWantsPct(100 - clamped);
    }
  };

  const handleWantsChange = (val: number) => {
    const maxWants = 100 - needsPct;
    setWantsPct(Math.min(maxWants, Math.max(5, val)));
  };

  const currentEvent = TEEN_BUDGET_EVENTS[eventIdx];

  const handleEventOption = (costImpact: number, esgImpact: number, feedback: string) => {
    if (eventFeedback) return;
    setCashDelta((c) => c + costImpact);
    setEsgScore((e) => Math.max(0, Math.min(100, e + esgImpact)));
    setEventFeedback(feedback);
  };

  const handleNextEvent = () => {
    if (eventIdx + 1 >= TEEN_BUDGET_EVENTS.length) {
      setPhase("summary");
      completeActivity("teen-budget-busta-paga", [1, 5, 8, 12, 13], 5);
    } else {
      setEventIdx((i) => i + 1);
      setEventFeedback(null);
    }
  };

  const handleRestart = () => {
    setPhase("payslip");
    setNeedsPct(50);
    setWantsPct(30);
    setEventIdx(0);
    setEventFeedback(null);
    setCashDelta(0);
    setEsgScore(50);
  };

  const finalMonthlySavings = savingsEur + cashDelta;

  return (
    <div className={styles.gameContainer}>
      <AvatarGuide
        variant="teen"
        stepLabel={
          phase === "payslip"
            ? "Fase 1 di 3 · Busta Paga"
            : phase === "allocate"
            ? "Fase 2 di 3 · Regola 50/30/20"
            : phase === "events"
            ? `Fase 3 di 3 · Imprevisto ${eventIdx + 1}/${TEEN_BUDGET_EVENTS.length}`
            : "Bilancio Mensile Completato"
        }
        message={
          phase === "payslip"
            ? "Immagina il tuo primo impiego dopo il diploma ITE! Prima di spendere, impariamo a distinguere lo stipendio Lordo dal Netto in busta paga."
            : phase === "allocate"
            ? `Hai ${NET_MONTHLY}€ netti sul conto. Imposta la tua ripartizione mensile tra Bisogni, Desideri e Risparmio: il riferimento classico è 50 / 30 / 20.`
            : phase === "events"
            ? eventFeedback ?? "Durante il mese arrivano scelte reali e imprevisti. Valuta sia il saldo in Euro sia l'impatto di sostenibilità (ESG)!"
            : "Ottimo lavoro! Hai completato un intero ciclo di pianificazione finanziaria mensile."
        }
      />

      {phase === "payslip" && (
        <div className={styles.stageBox}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <Receipt size={22} color="var(--teen-primary)" />
            <h2 style={{ fontSize: "1.25rem" }}>Cedolino Semplificato — Primo Impiego Junior (ITE)</h2>
          </div>

          <div className={styles.kpiGrid}>
            <div className={styles.kpiCard}>
              <span className={styles.kpiLabel}>Retribuzione Lorda</span>
              <span className={styles.kpiValue}>{GROSS_MONTHLY} €</span>
              <span style={{ fontSize: "0.82rem", color: "var(--text-secondary)" }}>Base contrattuale (CCNL)</span>
            </div>
            <div className={styles.kpiCard}>
              <span className={styles.kpiLabel}>Contributi INPS (-9,2%)</span>
              <span className={styles.kpiValue} style={{ color: "var(--danger-text)" }}>-{INPS_DEDUCTION} €</span>
              <span style={{ fontSize: "0.82rem", color: "var(--text-secondary)" }}>Pensione &amp; tutele</span>
            </div>
            <div className={styles.kpiCard}>
              <span className={styles.kpiLabel}>Ritenute IRPEF nette</span>
              <span className={styles.kpiValue} style={{ color: "var(--danger-text)" }}>-{IRPEF_DEDUCTION} €</span>
              <span style={{ fontSize: "0.82rem", color: "var(--text-secondary)" }}>Imposta progressiva</span>
            </div>
            <div className={styles.kpiCard} style={{ background: "var(--teen-soft)", borderColor: "var(--teen-border)" }}>
              <span className={styles.kpiLabel}>Netto in Busta</span>
              <span className={styles.kpiValue} style={{ color: "var(--teen-ink)" }}>{NET_MONTHLY} €</span>
              <span style={{ fontSize: "0.82rem", color: "var(--teen-ink)" }}>Disponibile sul conto IBAN</span>
            </div>
          </div>

          <div style={{ padding: "1rem", borderRadius: "12px", background: "var(--bg-subtle)", fontSize: "0.92rem" }}>
            <strong>Nota Educazione Civica (SDG 5 e 8):</strong> saper leggere la busta paga garantisce trasparenza contributiva, aiuta a negoziare una retribuzione equa (riducendo il divario salariale di genere) e permette di pianificare il budget sul <strong>netto reale</strong>, mai sul lordo.
          </div>

          <div>
            <button type="button" className="btn btn-teen" onClick={() => setPhase("allocate")}>
              Passa alla pianificazione 50/30/20 <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {phase === "allocate" && (
        <div className={styles.stageBox}>
          <h2 style={{ fontSize: "1.2rem" }}>Imposta il tuo Budget Mensile ({NET_MONTHLY} € netti)</h2>

          <div className={styles.sliderRow}>
            <div className={styles.sliderHeader}>
              <span>🏠 Spese Essenziali (affitto condiviso, spesa, trasporti, bollette)</span>
              <span>{needsPct}% · {needsEur} €</span>
            </div>
            <input
              type="range"
              min={30}
              max={80}
              value={needsPct}
              onChange={(e) => handleNeedsChange(Number(e.target.value))}
              className={styles.rangeInput}
              aria-label="Percentuale spese essenziali"
            />
          </div>

          <div className={styles.sliderRow}>
            <div className={styles.sliderHeader}>
              <span>🎬 Desideri &amp; Tempo Libero (uscite, abbonamenti, hobby)</span>
              <span>{wantsPct}% · {wantsEur} €</span>
            </div>
            <input
              type="range"
              min={5}
              max={100 - needsPct}
              value={wantsPct}
              onChange={(e) => handleWantsChange(Number(e.target.value))}
              className={styles.rangeInput}
              aria-label="Percentuale desideri"
            />
          </div>

          <div className={styles.kpiGrid}>
            <div className={styles.kpiCard}>
              <span className={styles.kpiLabel}>Risparmio &amp; Fondo Emergenze</span>
              <span className={styles.kpiValue} style={{ color: savingsPct >= 15 ? "var(--success-text)" : "var(--warning-text)" }}>
                {savingsPct}% · {savingsEur} €
              </span>
              <span style={{ fontSize: "0.82rem", color: "var(--text-secondary)" }}>
                {savingsPct >= 20
                  ? "Ottima quota di sicurezza!"
                  : savingsPct >= 10
                  ? "Discreto, ma un imprevisto potrebbe pesare."
                  : "Attenzione: margine troppo basso per gli imprevisti."}
              </span>
            </div>
            <div className={styles.kpiCard}>
              <span className={styles.kpiLabel}>Proiezione annua risparmio</span>
              <span className={styles.kpiValue}>{(savingsEur * 12).toLocaleString("it-IT")} €</span>
              <span style={{ fontSize: "0.82rem", color: "var(--text-secondary)" }}>In 12 mesi (senza interessi)</span>
            </div>
          </div>

          <div>
            <button type="button" className="btn btn-teen" onClick={() => setPhase("events")}>
              Avvia il mese e affronta gli imprevisti <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {phase === "events" && (
        <div className={styles.stageBox}>
          <div className={styles.kpiGrid}>
            <div className={styles.kpiCard}>
              <span className={styles.kpiLabel}>Risparmio residuo del mese</span>
              <span className={styles.kpiValue} style={{ color: finalMonthlySavings >= 0 ? "var(--success-text)" : "var(--danger-text)" }}>
                {finalMonthlySavings} €
              </span>
            </div>
            <div className={styles.kpiCard}>
              <span className={styles.kpiLabel}>Indice Sostenibilità ESG</span>
              <span className={styles.kpiValue} style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--brand-primary)" }}>
                <Leaf size={20} /> {esgScore}/100
              </span>
            </div>
          </div>

          <div style={{ padding: "1.15rem", borderRadius: "14px", background: "var(--bg-subtle)", border: "1.5px solid var(--border-subtle)" }}>
            <h2 style={{ fontSize: "1.2rem", marginBottom: "0.45rem" }}>{currentEvent.title}</h2>
            <p style={{ color: "var(--text-secondary)" }}>{currentEvent.description}</p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {currentEvent.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className="btn btn-outline"
                style={{ justifyContent: "flex-start", textAlign: "left", padding: "0.95rem 1.15rem", borderRadius: "14px" }}
                onClick={() => handleEventOption(opt.costImpact, opt.esgImpact, opt.feedback)}
                disabled={eventFeedback !== null}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {eventFeedback && (
            <div className={`${styles.feedbackBox} ${styles.feedbackSuccess}`}>
              <p><strong>Esito della scelta:</strong> {eventFeedback}</p>
              <div>
                <button type="button" className="btn btn-teen" onClick={handleNextEvent}>
                  {eventIdx + 1 >= TEEN_BUDGET_EVENTS.length ? "Chiudi il bilancio mensile" : "Prossimo evento"}
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {phase === "summary" && (
        <div className={styles.summaryBanner}>
          <CheckCircle2 size={44} color="var(--success-text)" />
          <h2>Bilancio Mensile ITE Completato!</h2>
          <div className={styles.kpiGrid} style={{ width: "100%", maxWidth: 640 }}>
            <div className={styles.kpiCard} style={{ background: "var(--bg-surface)" }}>
              <span className={styles.kpiLabel}>Risparmio Netto Finale</span>
              <span className={styles.kpiValue}>{finalMonthlySavings} €</span>
            </div>
            <div className={styles.kpiCard} style={{ background: "var(--bg-surface)" }}>
              <span className={styles.kpiLabel}>Punteggio ESG</span>
              <span className={styles.kpiValue}>{esgScore} / 100</span>
            </div>
          </div>
          <p>
            {finalMonthlySavings >= 150
              ? "Eccellente resilienza finanziaria! Il tuo fondo emergenze ha assorbito gli imprevisti senza ricorrere a debiti."
              : "Hai chiuso il mese con un margine ridotto: rivedi la quota di risparmio iniziale o evita il credito al consumo per gli imprevisti."}
          </p>
          <div style={{ display: "flex", gap: "0.45rem", flexWrap: "wrap", justifyContent: "center" }}>
            <SdgBadge number={1} />
            <SdgBadge number={5} />
            <SdgBadge number={8} />
            <SdgBadge number={12} />
            <SdgBadge number={13} />
          </div>
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            <button type="button" className="btn btn-outline" onClick={handleRestart}>
              <RotateCcw size={16} /> Simula un altro scenario
            </button>
            <Link href="/teen" className="btn btn-teen">
              Torna all&apos;Angolo Teen <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
