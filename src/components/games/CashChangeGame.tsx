"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, RotateCcw, ArrowRight, Lightbulb, Trash2 } from "lucide-react";
import { CASH_MISSIONS } from "@/data/games";
import { useApp } from "@/context/AppContext";
import { AvatarGuide } from "@/components/AvatarGuide";
import { SdgBadge } from "@/components/SdgBadge";
import styles from "./Games.module.css";

interface EuroDenom {
  label: string;
  cents: number;
  kind: "coin" | "note";
  bg?: string;
  color?: string;
}

const EURO_DENOMS: EuroDenom[] = [
  { label: "50c", cents: 50, kind: "coin" },
  { label: "1€", cents: 100, kind: "coin" },
  { label: "2€", cents: 200, kind: "coin" },
  { label: "5€", cents: 500, kind: "note", bg: "#CBD5E1", color: "#0F172A" },
  { label: "10€", cents: 1000, kind: "note", bg: "#FCA5A5", color: "#450A0A" },
  { label: "20€", cents: 2000, kind: "note", bg: "#93C5FD", color: "#1E3A8A" },
];

function formatEuro(cents: number): string {
  return (cents / 100).toFixed(2).replace(".", ",") + "€";
}

export function CashChangeGame() {
  const { completeActivity } = useApp();
  const [missionIdx, setMissionIdx] = useState(0);
  const [tray, setTray] = useState<EuroDenom[]>([]);
  const [showHint, setShowHint] = useState(false);
  const [status, setStatus] = useState<"idle" | "correct" | "too-low" | "too-high">("idle");
  const [finished, setFinished] = useState(false);

  const mission = CASH_MISSIONS[missionIdx];
  const targetCents =
    mission.mode === "pay-exact"
      ? mission.priceCents
      : (mission.paidCents ?? 0) - mission.priceCents;

  const currentCents = tray.reduce((sum, d) => sum + d.cents, 0);

  const addDenom = (d: EuroDenom) => {
    if (status === "correct") return;
    setTray((prev) => [...prev, d]);
    setStatus("idle");
  };

  const removeLast = () => {
    if (status === "correct") return;
    setTray((prev) => prev.slice(0, -1));
    setStatus("idle");
  };

  const clearTray = () => {
    setTray([]);
    setStatus("idle");
  };

  const handleCheck = () => {
    if (currentCents === targetCents) {
      setStatus("correct");
    } else if (currentCents < targetCents) {
      setStatus("too-low");
    } else {
      setStatus("too-high");
    }
  };

  const handleNext = () => {
    if (missionIdx + 1 >= CASH_MISSIONS.length) {
      setFinished(true);
      completeActivity("super-resto-spesa", [4, 8, 10], 4);
    } else {
      setMissionIdx((i) => i + 1);
      setTray([]);
      setShowHint(false);
      setStatus("idle");
    }
  };

  const handleRestart = () => {
    setMissionIdx(0);
    setTray([]);
    setShowHint(false);
    setStatus("idle");
    setFinished(false);
  };

  if (finished) {
    return (
      <div className={styles.summaryBanner}>
        <CheckCircle2 size={44} color="var(--success-text)" />
        <h2>Fantastico! Sei un campione con gli Euro!</h2>
        <p>
          Hai completato tutte le {CASH_MISSIONS.length} missioni di pagamento e controllo del resto.
        </p>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", justifyContent: "center" }}>
          <SdgBadge number={4} />
          <SdgBadge number={8} />
          <SdgBadge number={10} />
        </div>
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          <button type="button" className="btn btn-outline" onClick={handleRestart}>
            <RotateCcw size={16} /> Rifai le missioni
          </button>
          <Link href="/super" className="btn btn-super">
            Torna all&apos;Angolo Super <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.gameContainer}>
      <AvatarGuide
        variant="super"
        stepLabel={`Missione ${missionIdx + 1} di ${CASH_MISSIONS.length}`}
        message={
          status === "correct"
            ? mission.successNote
            : mission.mode === "pay-exact"
            ? `Tocca le monete e le banconote qui sotto per comporre esattamente ${formatEuro(targetCents)}.`
            : `La spesa costa ${formatEuro(mission.priceCents)} e paghi con ${formatEuro(
                mission.paidCents ?? 0
              )}. Componi sul vassoio il resto giusto!`
        }
      />

      <div className={styles.stageBox}>
        <div className={styles.itemShowcase}>
          <span className={styles.bigEmoji} aria-hidden="true">
            {mission.itemEmoji}
          </span>
          <h2 style={{ fontSize: "1.35rem" }}>{mission.title}</h2>
          <p style={{ color: "var(--text-secondary)", fontWeight: 600 }}>{mission.itemName}</p>
          <span className={styles.priceBadge}>
            {mission.mode === "pay-exact"
              ? `Da pagare: ${formatEuro(mission.priceCents)}`
              : `Costo ${formatEuro(mission.priceCents)} · Paghi con ${formatEuro(mission.paidCents ?? 0)}`}
          </span>
        </div>

        <div>
          <p style={{ fontWeight: 800, marginBottom: "0.75rem", textAlign: "center" }}>
            Tocca monete e banconote per aggiungerle al vassoio:
          </p>
          <div className={styles.walletGrid}>
            {EURO_DENOMS.map((d) =>
              d.kind === "coin" ? (
                <button
                  key={d.label}
                  type="button"
                  className={styles.euroCoin}
                  onClick={() => addDenom(d)}
                  aria-label={`Aggiungi moneta da ${d.label}`}
                >
                  {d.label}
                </button>
              ) : (
                <button
                  key={d.label}
                  type="button"
                  className={styles.euroNote}
                  style={{ background: d.bg, color: d.color }}
                  onClick={() => addDenom(d)}
                  aria-label={`Aggiungi banconota da ${d.label}`}
                >
                  {d.label}
                </button>
              )
            )}
          </div>
        </div>

        <div className={styles.trayBox} aria-live="polite">
          <div style={{ fontSize: "1.15rem", fontWeight: 800 }}>
            Sul vassoio ci sono: <span style={{ color: "var(--super-primary)" }}>{formatEuro(currentCents)}</span>
          </div>
          {tray.length > 0 ? (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem", justifyContent: "center" }}>
              {tray.map((item, i) => (
                <span key={`${item.label}-${i}`} className="tag tag-super">
                  {item.label}
                </span>
              ))}
            </div>
          ) : (
            <span style={{ fontSize: "0.9rem", color: "var(--text-secondary)" }}>
              Il vassoio è vuoto. Tocca una moneta o una banconota!
            </span>
          )}

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", marginTop: "0.35rem" }}>
            <button type="button" className="btn btn-super" onClick={handleCheck} disabled={tray.length === 0 || status === "correct"}>
              Controlla
            </button>
            <button type="button" className="btn btn-soft" onClick={removeLast} disabled={tray.length === 0 || status === "correct"}>
              Togli l&apos;ultima
            </button>
            <button type="button" className="btn btn-outline" onClick={clearTray} disabled={tray.length === 0 || status === "correct"}>
              <Trash2 size={15} /> Svuota
            </button>
            <button type="button" className="btn btn-soft" onClick={() => setShowHint((h) => !h)}>
              <Lightbulb size={15} /> Aiuto
            </button>
          </div>
        </div>

        {showHint && (
          <div className={`${styles.feedbackBox} ${styles.feedbackWarn}`}>
            <strong>Suggerimento dell&apos;avatar:</strong> {mission.hint}
          </div>
        )}

        {status === "too-low" && (
          <div className={`${styles.feedbackBox} ${styles.feedbackWarn}`}>
            Manca ancora qualcosina! Sul vassoio hai {formatEuro(currentCents)}: aggiungi un&apos;altra moneta.
          </div>
        )}

        {status === "too-high" && (
          <div className={`${styles.feedbackBox} ${styles.feedbackWarn}`}>
            Hai messo un po&apos; troppo ({formatEuro(currentCents)})! Prova a togliere una moneta o banconota.
          </div>
        )}

        {status === "correct" && (
          <div className={`${styles.feedbackBox} ${styles.feedbackSuccess}`}>
            <strong>{mission.successNote}</strong>
            <div>
              <button type="button" className="btn btn-super" onClick={handleNext}>
                {missionIdx + 1 >= CASH_MISSIONS.length ? "Completa la sfida" : "Prossima missione"}
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
