"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Plus, Minus, Sparkles } from "lucide-react";
import { DREAM_GOALS } from "@/data/games";
import { useApp } from "@/context/AppContext";
import { AvatarGuide } from "@/components/AvatarGuide";
import { SdgBadge } from "@/components/SdgBadge";
import styles from "./Games.module.css";

const WEEKLY_ALLOWANCE = 10; // 10€ a settimana

export function ThreeJarsGame() {
  const { completeActivity } = useApp();
  const [selectedGoalId, setSelectedGoalId] = useState(DREAM_GOALS[0].id);
  const [spend, setSpend] = useState(4);
  const [save, setSave] = useState(4);
  const [share, setShare] = useState(2);
  const [weeksSimulated, setWeeksSimulated] = useState(0);
  const [savedTotal, setSavedTotal] = useState(0);
  const [sharedTotal, setSharedTotal] = useState(0);

  const goal = DREAM_GOALS.find((g) => g.id === selectedGoalId) ?? DREAM_GOALS[0];
  const allocated = spend + save + share;
  const remaining = WEEKLY_ALLOWANCE - allocated;
  const reached = savedTotal >= goal.cost;
  const progressPct = Math.min(100, Math.round((savedTotal / goal.cost) * 100));

  const adjustJar = (jar: "spend" | "save" | "share", delta: number) => {
    if (delta > 0 && remaining <= 0) return;
    if (jar === "spend") setSpend((v) => Math.max(0, v + delta));
    if (jar === "save") setSave((v) => Math.max(0, v + delta));
    if (jar === "share") setShare((v) => Math.max(0, v + delta));
  };

  const simulateWeek = () => {
    if (allocated !== WEEKLY_ALLOWANCE) return;
    const nextSaved = savedTotal + save;
    const nextShared = sharedTotal + share;
    setWeeksSimulated((w) => w + 1);
    setSavedTotal(nextSaved);
    setSharedTotal(nextShared);

    if (nextSaved >= goal.cost) {
      completeActivity("super-tre-barattoli", [1, 10, 12], 4);
    }
  };

  const resetSim = (newGoalId?: string) => {
    if (newGoalId) setSelectedGoalId(newGoalId);
    setWeeksSimulated(0);
    setSavedTotal(0);
    setSharedTotal(0);
  };

  return (
    <div className={styles.gameContainer}>
      <AvatarGuide
        variant="super"
        stepLabel={reached ? "Sogno raggiunto!" : `Settimana ${weeksSimulated}`}
        message={
          reached
            ? `Evviva! In ${weeksSimulated} settimane hai risparmiato ${savedTotal}€ per "${goal.name}" e hai messo da parte ${sharedTotal}€ per aiutare o fare un regalo!`
            : `Hai ${WEEKLY_ALLOWANCE}€ di paghetta ogni settimana. Decidi quanti Euro mettere nei 3 Barattoli Magici e poi premi "Passa una settimana" per vedere crescere il tuo sogno!`
        }
      />

      <div className={styles.stageBox}>
        <div>
          <h2 style={{ fontSize: "1.15rem", marginBottom: "0.65rem" }}>1. Scegli il tuo sogno da raggiungere:</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "0.75rem" }}>
            {DREAM_GOALS.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => resetSim(g.id)}
                className="surface-card"
                style={{
                  padding: "0.95rem",
                  textAlign: "left",
                  cursor: "pointer",
                  borderColor: g.id === selectedGoalId ? "var(--super-primary)" : "var(--border-subtle)",
                  background: g.id === selectedGoalId ? "var(--super-soft)" : "var(--bg-surface)",
                }}
              >
                <div style={{ fontSize: "1.8rem" }}>{g.emoji}</div>
                <div style={{ fontWeight: 800, marginTop: 4 }}>{g.name}</div>
                <div style={{ fontSize: "0.86rem", color: "var(--text-secondary)" }}>
                  Obiettivo: <strong>{g.cost}€</strong> · {g.note}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
            <h2 style={{ fontSize: "1.15rem" }}>2. Dividi la tua paghetta settimanale ({WEEKLY_ALLOWANCE}€):</h2>
            <span className={remaining === 0 ? "tag tag-success" : "tag tag-super"}>
              {remaining === 0 ? "Tutti i 10€ sono nei barattoli!" : `Restano ${remaining}€ da mettere`}
            </span>
          </div>

          <div className={styles.jarsGrid}>
            {[
              { id: "spend" as const, title: "Spendo Ora", desc: "Piccole spese della settimana", val: spend, color: "#F59E0B" },
              { id: "save" as const, title: "Risparmio", desc: `Per: ${goal.name}`, val: save, color: "#0F766E" },
              { id: "share" as const, title: "Condivido", desc: "Regali o gesti gentili", val: share, color: "#2563EB" },
            ].map((jar) => (
              <div key={jar.id} className={styles.jarCard}>
                <div className={styles.jarVisual} aria-hidden="true">
                  <div
                    className={styles.jarFill}
                    style={{ height: `${(jar.val / WEEKLY_ALLOWANCE) * 100}%`, background: jar.color }}
                  />
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: "1.05rem" }}>{jar.title}</div>
                  <div style={{ fontSize: "0.82rem", color: "var(--text-secondary)" }}>{jar.desc}</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
                  <button
                    type="button"
                    className="btn btn-outline"
                    style={{ padding: "0.35rem", minWidth: 38, minHeight: 38 }}
                    onClick={() => adjustJar(jar.id, -1)}
                    disabled={jar.val <= 0}
                    aria-label={`Togli 1 euro da ${jar.title}`}
                  >
                    <Minus size={16} />
                  </button>
                  <strong style={{ fontSize: "1.2rem", minWidth: 42 }}>{jar.val}€</strong>
                  <button
                    type="button"
                    className="btn btn-outline"
                    style={{ padding: "0.35rem", minWidth: 38, minHeight: 38 }}
                    onClick={() => adjustJar(jar.id, 1)}
                    disabled={remaining <= 0}
                    aria-label={`Aggiungi 1 euro a ${jar.title}`}
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="surface-card" style={{ padding: "1.15rem", background: "var(--bg-subtle)" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.5rem", marginBottom: "0.6rem" }}>
            <strong>
              {goal.emoji} Salvadanaio per {goal.name}: {savedTotal}€ / {goal.cost}€
            </strong>
            <span style={{ fontWeight: 800, color: "var(--brand-primary)" }}>{progressPct}%</span>
          </div>
          <div className="progress-track" style={{ height: 16 }}>
            <div className="progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.75rem", marginTop: "1rem" }}>
            <div style={{ fontSize: "0.9rem", color: "var(--text-secondary)" }}>
              Settimane trascorse: <strong>{weeksSimulated}</strong> · Barattolo Condivido: <strong>{sharedTotal}€</strong>
            </div>
            <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
              <button
                type="button"
                className="btn btn-super"
                onClick={simulateWeek}
                disabled={remaining !== 0 || save === 0 || reached}
              >
                <Sparkles size={16} />
                Passa una settimana (+{save}€)
              </button>
              <button type="button" className="btn btn-outline" onClick={() => resetSim()}>
                Ricomincia
              </button>
            </div>
          </div>
          {save === 0 && (
            <p style={{ marginTop: "0.55rem", fontSize: "0.88rem", color: "var(--warning-text)", fontWeight: 700 }}>
              Suggerimento: metti almeno 1€ nel barattolo Risparmio per avvicinarti al tuo sogno!
            </p>
          )}
        </div>

        {reached && (
          <div className={styles.summaryBanner}>
            <CheckCircle2 size={40} color="var(--success-text)" />
            <h3>Traguardo raggiunto con pazienza e costanza!</h3>
            <p>Hai sbloccato i badge dell&apos;Agenda 2030 legati al risparmio e alla solidarietà.</p>
            <div style={{ display: "flex", gap: "0.45rem", flexWrap: "wrap", justifyContent: "center" }}>
              <SdgBadge number={1} />
              <SdgBadge number={10} />
              <SdgBadge number={12} />
            </div>
            <Link href="/super" className="btn btn-super">
              Torna all&apos;Angolo Super <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
