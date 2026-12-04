"use client";

import React from "react";
import { Volume2, Square } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getAvatarById } from "@/data/avatars";
import styles from "./AvatarGuide.module.css";

interface AvatarGuideProps {
  message: string;
  variant?: "default" | "super" | "teen";
  stepLabel?: string;
}

export function AvatarGuide({ message, variant = "default", stepLabel }: AvatarGuideProps) {
  const { progress, accessibility, speak, stopSpeaking, isSpeaking, ttsSupported } = useApp();
  const avatar = getAvatarById(progress.avatarId);

  const variantClass =
    variant === "super" ? styles.cardSuper : variant === "teen" ? styles.cardTeen : "";

  return (
    <div className={`${styles.card} ${variantClass}`} role="region" aria-label={`Messaggio di ${avatar.name}`}>
      <div className={styles.avatarWrap}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={avatar.image} alt={`Avatar ${avatar.name}`} className={styles.portrait} />
        <span className={styles.avatarName}>{avatar.name}</span>
      </div>

      <div className={styles.content}>
        <div className={styles.topRow}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <strong style={{ fontSize: "0.9rem" }}>{avatar.name} · {avatar.role}</strong>
            {stepLabel && <span className={styles.stepBadge}>{stepLabel}</span>}
          </div>

          {ttsSupported && accessibility.ttsEnabled && (
            <button
              type="button"
              className={styles.speakBtn}
              onClick={() => (isSpeaking ? stopSpeaking() : speak(message))}
              aria-label={isSpeaking ? "Ferma lettura vocale" : "Ascolta il messaggio ad alta voce"}
            >
              {isSpeaking ? <Square size={14} aria-hidden="true" /> : <Volume2 size={15} aria-hidden="true" />}
              <span>{isSpeaking ? "Ferma" : "Ascolta"}</span>
            </button>
          )}
        </div>

        <p className={styles.message}>{message}</p>
      </div>
    </div>
  );
}
