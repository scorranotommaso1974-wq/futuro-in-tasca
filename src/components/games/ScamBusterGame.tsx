"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { ShieldCheck, ShieldAlert, CheckCircle2, RotateCcw, ArrowRight, AlertTriangle } from "lucide-react";
import { SCAM_CASES } from "@/data/games";
import { useApp } from "@/context/AppContext";
import { AvatarGuide } from "@/components/AvatarGuide";
import { SdgBadge } from "@/components/SdgBadge";
import styles from "./Games.module.css";

interface ScamBusterGameProps {
  level: "super" | "teen";
}

export function ScamBusterGame({ level }: ScamBusterGameProps) {
  const { completeActivity } = useApp();
  const cases = useMemo(() => SCAM_CASES.filter((c) => c.level === level), [level]);
  const [idx, setIdx] = useState(0);
  const [verdict, setVerdict] = useState<"scam" | "safe" | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = cases[idx];
  const isCorrect =
    verdict !== null && ((verdict === "scam" && current.isScam) || (verdict === "safe" && !current.isScam));

  const handleJudge = (choice: "scam" | "safe") => {
    if (verdict !== null) return;
    setVerdict(choice);
    const right = (choice === "scam" && current.isScam) || (choice === "safe" && !current.isScam);
    if (right) setScore((s) => s + 1);
  };

  const handleNext = () => {
    if (idx + 1 >= cases.length) {
      setFinished(true);
      completeActivity(
        level === "super" ? "super-scudo-sicuro" : "teen-scam-buster",
        level === "super" ? [4, 10] : [8, 10, 12],
        4
      );
    } else {
      setIdx((i) => i + 1);
      setVerdict(null);
    }
  };

  const handleRestart = () => {
    setIdx(0);
    setVerdict(null);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className={styles.summaryBanner}>
        <CheckCircle2 size={44} color="var(--success-text)" />
        <h2>
          {level === "super"
            ? "Scudo Sicuro attivato!"
            : "Analisi Scam Buster completata!"}
        </h2>
        <p>
          Hai valutato correttamente <strong>{score} casi su {cases.length}</strong>. Saper riconoscere gli inganni protegge i tuoi risparmi e riduce le disuguaglianze digitali.
        </p>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", justifyContent: "center" }}>
          <SdgBadge number={10} />
          <SdgBadge number={level === "super" ? 4 : 8} />
          {level === "teen" && <SdgBadge number={12} />}
        </div>
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          <button type="button" className="btn btn-outline" onClick={handleRestart}>
            <RotateCcw size={16} /> Ripeti i casi
          </button>
          <Link href={level === "super" ? "/super" : "/teen"} className={`btn ${level === "super" ? "btn-super" : "btn-teen"}`}>
            Torna al percorso <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.gameContainer}>
      <AvatarGuide
        variant={level}
        stepLabel={`Caso ${idx + 1} di ${cases.length}`}
        message={
          verdict === null
            ? level === "super"
              ? "Leggi con calma questo messaggio. Ti sembra sicuro oppure è una truffa per ingannarti?"
              : "Analizza mittente, urgenza, link e promesse di questo messaggio. È una comunicazione affidabile o un tentativo di frode/dark pattern?"
            : current.explanation
        }
      />

      <div className={styles.stageBox}>
        <div className="progress-track">
          <div
            className={`progress-fill ${level === "super" ? "progress-fill-super" : "progress-fill-teen"}`}
            style={{ width: `${((idx + (verdict ? 1 : 0)) / cases.length) * 100}%` }}
          />
        </div>

        <div className={styles.messageFrame}>
          <div className={styles.messageHeader}>
            <span><strong>Canale:</strong> {current.channel}</span>
            <span><strong>Mittente:</strong> {current.sender}</span>
          </div>
          <div className={styles.messageBody}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
              <h2 style={{ fontSize: "1.15rem" }}>{current.subject}</h2>
              <SdgBadge number={current.sdg} compact />
            </div>
            <p style={{ fontSize: "1.02rem", background: "var(--bg-surface)", padding: "1rem", borderRadius: "10px", border: "1px solid var(--border-subtle)" }}>
              &ldquo;{current.message}&rdquo;
            </p>
          </div>
        </div>

        <div className={styles.choiceRow}>
          <button
            type="button"
            className={styles.bigChoiceBtn}
            onClick={() => handleJudge("scam")}
            disabled={verdict !== null}
            style={
              verdict === "scam"
                ? { borderColor: "var(--danger-text)", background: "var(--danger-bg)" }
                : undefined
            }
          >
            <ShieldAlert size={28} color="var(--danger-text)" aria-hidden="true" />
            <span>Attenzione: è una TRUFFA</span>
            <span style={{ fontSize: "0.84rem", fontWeight: 500, color: "var(--text-secondary)" }}>
              Non clicco e non do dati
            </span>
          </button>

          <button
            type="button"
            className={styles.bigChoiceBtn}
            onClick={() => handleJudge("safe")}
            disabled={verdict !== null}
            style={
              verdict === "safe"
                ? { borderColor: "var(--success-text)", background: "var(--success-bg)" }
                : undefined
            }
          >
            <ShieldCheck size={28} color="var(--success-text)" aria-hidden="true" />
            <span>Sembra SICURO</span>
            <span style={{ fontSize: "0.84rem", fontWeight: 500, color: "var(--text-secondary)" }}>
              Canale ufficiale e trasparente
            </span>
          </button>
        </div>

        {verdict !== null && (
          <div className={`${styles.feedbackBox} ${isCorrect ? styles.feedbackSuccess : styles.feedbackWarn}`}>
            <div style={{ fontWeight: 800 }}>
              {isCorrect ? "Centro! Ottima valutazione." : "Occhio agli indizi! Ecco cosa notare:"}
            </div>
            <p>{current.explanation}</p>
            {current.redFlags.length > 0 && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem", marginTop: "0.25rem" }}>
                {current.redFlags.map((flag) => (
                  <span key={flag} className="tag" style={{ background: "var(--bg-surface)", borderColor: "var(--border-strong)", color: "var(--text-primary)" }}>
                    <AlertTriangle size={13} aria-hidden="true" />
                    {flag}
                  </span>
                ))}
              </div>
            )}
            <div style={{ marginTop: "0.45rem" }}>
              <button
                type="button"
                className={`btn ${level === "super" ? "btn-super" : "btn-teen"}`}
                onClick={handleNext}
              >
                {idx + 1 >= cases.length ? "Vedi il risultato" : "Prossimo caso"}
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
