"use client";

import React, { useEffect } from "react";
import { X, Sparkles, Volume2, Square, RotateCcw } from "lucide-react";
import { useApp, ThemeMode, FontMode, TextScale } from "@/context/AppContext";
import styles from "./AccessibilityDrawer.module.css";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export function AccessibilityDrawer({ isOpen, onClose }: Props) {
  const {
    accessibility,
    updateAccessibility,
    applyNeuroPreset,
    resetAccessibility,
    speak,
    stopSpeaking,
    isSpeaking,
    ttsSupported,
  } = useApp();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const themes: { id: ThemeMode; label: string }[] = [
    { id: "default", label: "Standard" },
    { id: "calm", label: "Calma" },
    { id: "high-contrast", label: "Alto Contrasto" },
  ];

  const fonts: { id: FontMode; label: string }[] = [
    { id: "standard", label: "Standard" },
    { id: "lexend", label: "Lexend (DSA)" },
    { id: "atkinson", label: "Atkinson" },
  ];

  const scales: { id: TextScale; label: string }[] = [
    { id: "normal", label: "100%" },
    { id: "large", label: "112%" },
    { id: "xlarge", label: "124%" },
  ];

  return (
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="a11y-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={styles.panel}>
        <div className={styles.header}>
          <div>
            <h2 id="a11y-drawer-title" className={styles.title}>
              Comfort Sensoriale &amp; Accessibilità
            </h2>
            <p className={styles.subtitle}>
              Personalizza colori, carattere e lettura vocale su entrambi i percorsi (UDL).
            </p>
          </div>
          <button
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Chiudi pannello accessibilità"
          >
            <X size={20} />
          </button>
        </div>

        <div className={styles.presetBox}>
          <div style={{ fontWeight: 800, color: "var(--super-ink)", display: "flex", alignItems: "center", gap: 6 }}>
            <Sparkles size={17} aria-hidden="true" />
            Profilo rapido Comfort Neurodivergente
          </div>
          <p style={{ fontSize: "0.88rem", color: "var(--text-secondary)" }}>
            Attiva in un clic: colori Calma, font Lexend DSA, spaziatura ampia, niente animazioni e voce guidata lenta.
          </p>
          <button
            type="button"
            id="btn-apply-neuro-preset"
            className="btn btn-super"
            onClick={applyNeuroPreset}
          >
            Attiva Profilo Comfort
          </button>
        </div>

        <div className={styles.section}>
          <span className={styles.sectionLabel}>Tema Visivo</span>
          <div className={styles.optionGrid}>
            {themes.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`${styles.choiceBtn} ${accessibility.theme === t.id ? styles.choiceBtnActive : ""}`}
                onClick={() => updateAccessibility({ theme: t.id })}
                aria-pressed={accessibility.theme === t.id}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.section}>
          <span className={styles.sectionLabel}>Carattere di Lettura</span>
          <div className={styles.optionGrid}>
            {fonts.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`${styles.choiceBtn} ${accessibility.font === f.id ? styles.choiceBtnActive : ""}`}
                onClick={() => updateAccessibility({ font: f.id })}
                aria-pressed={accessibility.font === f.id}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.section}>
          <span className={styles.sectionLabel}>Dimensione del Testo</span>
          <div className={styles.optionGrid}>
            {scales.map((s) => (
              <button
                key={s.id}
                type="button"
                className={`${styles.choiceBtn} ${accessibility.textScale === s.id ? styles.choiceBtnActive : ""}`}
                onClick={() => updateAccessibility({ textScale: s.id })}
                aria-pressed={accessibility.textScale === s.id}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.section}>
          <span className={styles.sectionLabel}>Lettura e Movimento</span>

          <div className={styles.toggleRow}>
            <div>
              <div className={styles.toggleTitle}>Spaziatura ampia (DSA)</div>
              <div className={styles.toggleHint}>Aumenta spazio tra lettere, parole e righe</div>
            </div>
            <button
              type="button"
              className={`${styles.switch} ${accessibility.wideSpacing ? styles.switchOn : ""}`}
              onClick={() => updateAccessibility({ wideSpacing: !accessibility.wideSpacing })}
              aria-pressed={accessibility.wideSpacing}
            >
              {accessibility.wideSpacing ? "ON" : "OFF"}
            </button>
          </div>

          <div className={styles.toggleRow}>
            <div>
              <div className={styles.toggleTitle}>Riduci animazioni</div>
              <div className={styles.toggleHint}>Blocca transizioni e movimenti visivi</div>
            </div>
            <button
              type="button"
              className={`${styles.switch} ${accessibility.reducedMotion ? styles.switchOn : ""}`}
              onClick={() => updateAccessibility({ reducedMotion: !accessibility.reducedMotion })}
              aria-pressed={accessibility.reducedMotion}
            >
              {accessibility.reducedMotion ? "ON" : "OFF"}
            </button>
          </div>

          <div className={styles.toggleRow}>
            <div>
              <div className={styles.toggleTitle}>Sintesi Vocale (Leggi ad alta voce)</div>
              <div className={styles.toggleHint}>
                {ttsSupported
                  ? "Mostra il pulsante Ascolta su avatar, tour e giochi"
                  : "Sintesi vocale non disponibile su questo browser"}
              </div>
            </div>
            <button
              type="button"
              className={`${styles.switch} ${accessibility.ttsEnabled ? styles.switchOn : ""}`}
              onClick={() => updateAccessibility({ ttsEnabled: !accessibility.ttsEnabled })}
              aria-pressed={accessibility.ttsEnabled}
              disabled={!ttsSupported}
            >
              {accessibility.ttsEnabled ? "ON" : "OFF"}
            </button>
          </div>

          {ttsSupported && accessibility.ttsEnabled && (
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.75rem" }}>
              <label htmlFor="tts-rate-select" style={{ fontWeight: 700, fontSize: "0.88rem" }}>
                Velocità voce:
              </label>
              <select
                id="tts-rate-select"
                value={accessibility.ttsRate}
                onChange={(e) => updateAccessibility({ ttsRate: Number(e.target.value) })}
                style={{
                  padding: "0.45rem 0.7rem",
                  borderRadius: "10px",
                  border: "1.5px solid var(--border-strong)",
                  background: "var(--bg-surface)",
                }}
              >
                <option value={0.8}>Lenta (0.8x)</option>
                <option value={0.95}>Normale (0.95x)</option>
                <option value={1.15}>Veloce (1.15x)</option>
              </select>
              <button
                type="button"
                className="btn btn-soft"
                onClick={() =>
                  isSpeaking
                    ? stopSpeaking()
                    : speak("Ciao! Questa è una prova della lettura vocale di Futuro in Tasca.")
                }
              >
                {isSpeaking ? <Square size={15} /> : <Volume2 size={15} />}
                {isSpeaking ? "Stop" : "Prova"}
              </button>
            </div>
          )}
        </div>

        <div className={styles.footerActions}>
          <button type="button" className="btn btn-outline" onClick={resetAccessibility} style={{ flex: 1 }}>
            <RotateCcw size={16} />
            Ripristina
          </button>
          <button type="button" className="btn btn-primary" onClick={onClose} style={{ flex: 1 }}>
            Fatto
          </button>
        </div>
      </div>
    </div>
  );
}
