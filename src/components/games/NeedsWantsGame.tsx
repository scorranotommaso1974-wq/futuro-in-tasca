"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, RotateCcw, ArrowRight, Sparkles } from "lucide-react";
import { NEEDS_VS_WANTS_ITEMS } from "@/data/games";
import { useApp } from "@/context/AppContext";
import { AvatarGuide } from "@/components/AvatarGuide";
import { SdgBadge } from "@/components/SdgBadge";
import styles from "./Games.module.css";

export function NeedsWantsGame() {
  const { completeActivity } = useApp();
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<"need" | "want" | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const item = NEEDS_VS_WANTS_ITEMS[index];
  const isCorrect = choice !== null && choice === item.category;

  const handleSelect = (selected: "need" | "want") => {
    if (choice !== null) return;
    setChoice(selected);
    if (selected === item.category) {
      setCorrectCount((c) => c + 1);
    }
  };

  const handleNext = () => {
    if (index + 1 >= NEEDS_VS_WANTS_ITEMS.length) {
      setFinished(true);
      completeActivity("super-bisogni-desideri", [1, 4, 12, 13], 4);
    } else {
      setIndex((i) => i + 1);
      setChoice(null);
    }
  };

  const handleRestart = () => {
    setIndex(0);
    setChoice(null);
    setCorrectCount(0);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className={styles.gameContainer}>
        <div className={styles.summaryBanner}>
          <CheckCircle2 size={44} color="var(--success-text)" />
          <h2>Ottimo lavoro! Hai completato &ldquo;Bisogno o Desiderio?&rdquo;</h2>
          <p>
            Hai riconosciuto <strong>{correctCount} oggetti su {NEEDS_VS_WANTS_ITEMS.length}</strong> con calma e attenzione.
            Hai sbloccato i badge dell&apos;Agenda 2030 nel tuo Passaporto!
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", justifyContent: "center" }}>
            <SdgBadge number={1} />
            <SdgBadge number={12} />
            <SdgBadge number={13} />
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "0.5rem" }}>
            <button type="button" className="btn btn-outline" onClick={handleRestart}>
              <RotateCcw size={16} /> Gioca di nuovo
            </button>
            <Link href="/super" className="btn btn-super">
              Torna all&apos;Angolo Super <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.gameContainer}>
      <AvatarGuide
        variant="super"
        stepLabel={`Carta ${index + 1} di ${NEEDS_VS_WANTS_ITEMS.length}`}
        message={
          choice === null
            ? "Guarda bene questo oggetto. Ci serve davvero ogni giorno (Bisogno) oppure è un piacere in più (Desiderio)? Prenditi il tuo tempo!"
            : item.explanation
        }
      />

      <div className={styles.stageBox}>
        <div className="progress-track">
          <div
            className="progress-fill progress-fill-super"
            style={{ width: `${((index + (choice ? 1 : 0)) / NEEDS_VS_WANTS_ITEMS.length) * 100}%` }}
          />
        </div>

        <div className={styles.itemShowcase}>
          <span className={styles.bigEmoji} aria-hidden="true">
            {item.emoji}
          </span>
          <h2 style={{ fontSize: "1.4rem" }}>{item.name}</h2>
          <span className={styles.priceBadge}>Prezzo indicativo: {item.price}</span>
          <SdgBadge number={item.sdg} compact />
        </div>

        <div className={styles.choiceRow}>
          <button
            type="button"
            className={styles.bigChoiceBtn}
            onClick={() => handleSelect("need")}
            disabled={choice !== null}
            style={
              choice === "need"
                ? { borderColor: "var(--brand-primary)", background: "var(--brand-soft)" }
                : undefined
            }
          >
            <span style={{ fontSize: "1.5rem" }} aria-hidden="true">🛡️</span>
            <span>È un BISOGNO</span>
            <span style={{ fontSize: "0.84rem", fontWeight: 500, color: "var(--text-secondary)" }}>
              Mi serve davvero per stare bene
            </span>
          </button>

          <button
            type="button"
            className={styles.bigChoiceBtn}
            onClick={() => handleSelect("want")}
            disabled={choice !== null}
            style={
              choice === "want"
                ? { borderColor: "var(--super-primary)", background: "var(--super-soft)" }
                : undefined
            }
          >
            <span style={{ fontSize: "1.5rem" }} aria-hidden="true">✨</span>
            <span>È un DESIDERIO</span>
            <span style={{ fontSize: "0.84rem", fontWeight: 500, color: "var(--text-secondary)" }}>
              È bello, ma posso aspettare
            </span>
          </button>
        </div>

        {choice !== null && (
          <div className={`${styles.feedbackBox} ${isCorrect ? styles.feedbackSuccess : styles.feedbackWarn}`}>
            <div style={{ fontWeight: 800, display: "flex", alignItems: "center", gap: 6 }}>
              <Sparkles size={17} />
              {isCorrect
                ? "Esatto! Ottima osservazione."
                : `Quasi! Questo in realtà è un ${item.category === "need" ? "BISOGNO" : "DESIDERIO"}.`}
            </div>
            <p>{item.explanation}</p>
            <div style={{ marginTop: "0.35rem" }}>
              <button type="button" className="btn btn-super" onClick={handleNext}>
                {index + 1 >= NEEDS_VS_WANTS_ITEMS.length ? "Vedi il traguardo" : "Prossima carta"}
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
