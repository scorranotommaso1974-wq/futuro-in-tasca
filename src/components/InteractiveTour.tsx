"use client";

import React, { useState, useMemo } from "react";
import {
  Info,
  HelpCircle,
  Globe2,
  DoorOpen,
  CheckCircle2,
  Volume2,
  Square,
  List,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { TourScene, TourHotspot } from "@/data/tours";
import { useApp } from "@/context/AppContext";
import { AvatarGuide } from "./AvatarGuide";
import { SdgBadge } from "./SdgBadge";
import styles from "./InteractiveTour.module.css";

interface InteractiveTourProps {
  scenes: TourScene[];
  track: "super" | "teen";
  tourActivityId: string;
}

export function InteractiveTour({ scenes, track, tourActivityId }: InteractiveTourProps) {
  const {
    progress,
    accessibility,
    recordHotspotVisit,
    completeActivity,
    speak,
    stopSpeaking,
    isSpeaking,
    ttsSupported,
  } = useApp();

  const [activeSceneId, setActiveSceneId] = useState(scenes[0].id);
  const [selectedHotspotId, setSelectedHotspotId] = useState<string | null>(
    scenes[0].hotspots[0]?.id ?? null
  );
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [showListView, setShowListView] = useState(false);

  const currentScene = useMemo(
    () => scenes.find((s) => s.id === activeSceneId) ?? scenes[0],
    [scenes, activeSceneId]
  );

  const selectedHotspot: TourHotspot | undefined = useMemo(
    () => currentScene.hotspots.find((h) => h.id === selectedHotspotId) ?? currentScene.hotspots[0],
    [currentScene, selectedHotspotId]
  );

  const allHotspots = useMemo(() => scenes.flatMap((s) => s.hotspots), [scenes]);
  const visitedCount = allHotspots.filter((h) => progress.visitedHotspots.includes(h.id)).length;
  const totalCount = allHotspots.length;
  const percent = Math.round((visitedCount / totalCount) * 100);

  const handleSelectHotspot = (hotspot: TourHotspot) => {
    setSelectedHotspotId(hotspot.id);
    recordHotspotVisit(hotspot.id, hotspot.sdgs);

    const nextVisitedCount = progress.visitedHotspots.includes(hotspot.id)
      ? visitedCount
      : visitedCount + 1;

    if (nextVisitedCount >= Math.ceil(totalCount * 0.6)) {
      const allSdgs = Array.from(new Set(allHotspots.flatMap((h) => h.sdgs)));
      completeActivity(tourActivityId, allSdgs, 4);
    }
  };

  const handleSwitchScene = (sceneId: string) => {
    stopSpeaking();
    const target = scenes.find((s) => s.id === sceneId);
    if (!target) return;
    setActiveSceneId(sceneId);
    setSelectedHotspotId(target.hotspots[0]?.id ?? null);
  };

  const renderIcon = (hotspot: TourHotspot, visited: boolean) => {
    if (visited && hotspot.kind !== "portal") return <CheckCircle2 size={15} aria-hidden="true" />;
    switch (hotspot.kind) {
      case "quiz":
        return <HelpCircle size={15} aria-hidden="true" />;
      case "sdg":
        return <Globe2 size={15} aria-hidden="true" />;
      case "portal":
        return <DoorOpen size={15} aria-hidden="true" />;
      default:
        return <Info size={15} aria-hidden="true" />;
    }
  };

  const getHotspotClass = (hotspot: TourHotspot, visited: boolean, isSelected: boolean) => {
    const classes = [styles.hotspotBtn];
    if (hotspot.kind === "portal") {
      classes.push(styles.hotspotPortal);
    } else if (visited) {
      classes.push(styles.hotspotVisited);
    } else if (hotspot.kind === "sdg") {
      classes.push(styles.hotspotSdg);
    } else {
      classes.push(track === "super" ? styles.hotspotSuper : styles.hotspotTeen);
    }
    if (isSelected) classes.push(styles.hotspotSelected);
    return classes.join(" ");
  };

  const selectedOptionId = selectedHotspot ? quizAnswers[selectedHotspot.id] : undefined;
  const selectedOption = selectedHotspot?.quiz?.options.find((o) => o.id === selectedOptionId);

  return (
    <div className={styles.wrapper}>
      <AvatarGuide
        message={currentScene.avatarIntro}
        variant={track}
        stepLabel={`${visitedCount} di ${totalCount} punti scoperti`}
      />

      <div className={styles.topBar}>
        <div className={styles.sceneTabs} role="tablist" aria-label="Ambienti del tour">
          {scenes.map((scene) => {
            const active = scene.id === currentScene.id;
            return (
              <button
                key={scene.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`${styles.sceneTab} ${
                  active
                    ? track === "super"
                      ? styles.sceneTabActiveSuper
                      : styles.sceneTabActiveTeen
                    : ""
                }`}
                onClick={() => handleSwitchScene(scene.id)}
              >
                {scene.title}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          className="btn btn-soft"
          onClick={() => setShowListView((v) => !v)}
          aria-pressed={showListView}
        >
          <List size={16} aria-hidden="true" />
          {showListView ? "Nascondi lista punti" : "Vista lista accessibile"}
        </button>
      </div>

      <div className={styles.tourGrid}>
        <div className={styles.stageCard}>
          <div className={styles.stageFrame}>
            {scenes.map((scene) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={scene.id}
                src={scene.image}
                alt={scene.imageAlt}
                className={styles.stageImage}
                style={{ display: scene.id === currentScene.id ? "block" : "none" }}
              />
            ))}

            {currentScene.hotspots.map((hotspot) => {
              const visited = progress.visitedHotspots.includes(hotspot.id);
              const isSelected = selectedHotspot?.id === hotspot.id;
              return (
                <button
                  key={hotspot.id}
                  id={`hotspot-${hotspot.id}`}
                  type="button"
                  style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
                  className={getHotspotClass(hotspot, visited, isSelected)}
                  onClick={() => handleSelectHotspot(hotspot)}
                  aria-label={`${hotspot.label}${visited ? " (già scoperto)" : ""}`}
                  aria-pressed={isSelected}
                >
                  <span className={styles.hotspotIcon}>{renderIcon(hotspot, visited)}</span>
                  <span className={styles.hotspotLabel}>{hotspot.label}</span>
                </button>
              );
            })}
          </div>

          <div className={styles.stageFooter}>
            <span>
              <strong>{currentScene.title}:</strong> {currentScene.subtitle}
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", minWidth: 180 }}>
              <div className="progress-track" style={{ width: 120 }}>
                <div
                  className={`progress-fill ${track === "super" ? "progress-fill-super" : "progress-fill-teen"}`}
                  style={{ width: `${percent}%` }}
                />
              </div>
              <strong>{percent}%</strong>
            </div>
          </div>
        </div>

        {selectedHotspot && (
          <aside className={styles.detailCard} aria-live="polite">
            <div className={styles.detailHeader}>
              <div>
                <span className={`tag ${track === "super" ? "tag-super" : "tag-teen"}`} style={{ marginBottom: 6 }}>
                  {selectedHotspot.kind === "portal"
                    ? "Portale verso un'altra stanza"
                    : selectedHotspot.kind === "quiz"
                    ? "Punto con Micro-Quiz"
                    : selectedHotspot.kind === "sdg"
                    ? "Focus Agenda 2030"
                    : "Scheda Esplorazione"}
                </span>
                <h2 className={styles.detailTitle}>{selectedHotspot.title}</h2>
              </div>

              {ttsSupported && accessibility.ttsEnabled && (
                <button
                  type="button"
                  className="btn btn-soft"
                  style={{ padding: "0.45rem 0.75rem", minHeight: 38 }}
                  onClick={() =>
                    isSpeaking
                      ? stopSpeaking()
                      : speak(`${selectedHotspot.title}. ${selectedHotspot.body}`)
                  }
                  aria-label="Ascolta scheda"
                >
                  {isSpeaking ? <Square size={15} /> : <Volume2 size={16} />}
                </button>
              )}
            </div>

            <p className={styles.detailBody}>{selectedHotspot.body}</p>

            {selectedHotspot.tip && (
              <div className={styles.tipBox}>
                <strong>Consiglio pratico:</strong> {selectedHotspot.tip}
              </div>
            )}

            {selectedHotspot.quiz && (
              <div className={styles.quizBox}>
                <div style={{ fontWeight: 800, fontSize: "0.95rem" }}>
                  <Sparkles size={15} style={{ verticalAlign: "-2px", marginRight: 6 }} />
                  {selectedHotspot.quiz.question}
                </div>
                {selectedHotspot.quiz.options.map((opt) => {
                  const chosen = selectedOptionId === opt.id;
                  const stateClass = chosen
                    ? opt.isCorrect
                      ? styles.quizCorrect
                      : styles.quizWrong
                    : "";
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      className={`${styles.quizOption} ${stateClass}`}
                      onClick={() => {
                        setQuizAnswers((prev) => ({ ...prev, [selectedHotspot.id]: opt.id }));
                        recordHotspotVisit(selectedHotspot.id, selectedHotspot.sdgs);
                      }}
                    >
                      {opt.label}
                    </button>
                  );
                })}
                {selectedOption && (
                  <div
                    className={styles.feedbackBanner}
                    style={{
                      background: selectedOption.isCorrect ? "var(--success-bg)" : "var(--warning-bg)",
                      color: selectedOption.isCorrect ? "var(--success-text)" : "var(--warning-text)",
                      border: `1.5px solid ${
                        selectedOption.isCorrect ? "var(--success-border)" : "var(--warning-border)"
                      }`,
                    }}
                  >
                    {selectedOption.feedback}
                  </div>
                )}
              </div>
            )}

            {selectedHotspot.targetSceneId && (
              <button
                type="button"
                className={`btn ${track === "super" ? "btn-super" : "btn-teen"}`}
                onClick={() => handleSwitchScene(selectedHotspot.targetSceneId!)}
              >
                <span>
                  {selectedHotspot.targetSceneId === "super-supermercato"
                    ? "Entra nel Supermercato"
                    : selectedHotspot.targetSceneId === "super-piazza"
                    ? "Torna alla Piazza del Quartiere"
                    : selectedHotspot.targetSceneId === "teen-ufficio"
                    ? "Vai alla Scrivania Digitale"
                    : "Torna alla Città dell'Economia"}
                </span>
                <ArrowRight size={17} />
              </button>
            )}

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem", paddingTop: "0.35rem" }}>
              {selectedHotspot.sdgs.map((num) => (
                <SdgBadge key={num} number={num} />
              ))}
            </div>
          </aside>
        )}
      </div>

      {showListView && (
        <section className="surface-card" style={{ padding: "1.15rem" }} aria-label="Elenco testuale dei punti interattivi">
          <h3 style={{ fontSize: "1rem", marginBottom: "0.75rem" }}>
            Tutti i punti di &ldquo;{currentScene.title}&rdquo; (navigazione lineare)
          </h3>
          <div className={styles.listView}>
            {currentScene.hotspots.map((h) => {
              const visited = progress.visitedHotspots.includes(h.id);
              const active = selectedHotspot?.id === h.id;
              return (
                <button
                  key={h.id}
                  type="button"
                  className={`${styles.listBtn} ${active ? styles.listBtnActive : ""}`}
                  onClick={() => handleSelectHotspot(h)}
                >
                  <span>{h.label}</span>
                  {visited ? (
                    <CheckCircle2 size={17} color="var(--success-text)" />
                  ) : (
                    <ArrowRight size={16} color="var(--text-muted)" />
                  )}
                </button>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
