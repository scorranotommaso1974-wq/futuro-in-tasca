"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useSyncExternalStore,
} from "react";
import { AvatarId } from "@/data/avatars";

const emptySubscribe = () => () => {};
const getTtsSnapshot = () => typeof window !== "undefined" && "speechSynthesis" in window;
const getTtsServerSnapshot = () => false;

export type ThemeMode = "default" | "calm" | "high-contrast";
export type FontMode = "standard" | "lexend" | "atkinson";
export type TextScale = "normal" | "large" | "xlarge";

export interface AccessibilitySettings {
  theme: ThemeMode;
  font: FontMode;
  textScale: TextScale;
  wideSpacing: boolean;
  reducedMotion: boolean;
  ttsEnabled: boolean;
  ttsRate: number;
}

export interface UserProgress {
  studentName: string;
  avatarId: AvatarId;
  visitedHotspots: string[];
  completedActivities: string[];
  unlockedSdgs: number[];
  stars: number;
}

interface AppContextValue {
  accessibility: AccessibilitySettings;
  updateAccessibility: (patch: Partial<AccessibilitySettings>) => void;
  applyNeuroPreset: () => void;
  resetAccessibility: () => void;
  progress: UserProgress;
  setStudentName: (name: string) => void;
  setAvatarId: (id: AvatarId) => void;
  recordHotspotVisit: (hotspotId: string, sdgs: number[]) => void;
  completeActivity: (activityId: string, sdgs: number[], starsEarned?: number) => void;
  resetProgress: () => void;
  speak: (text: string) => void;
  stopSpeaking: () => void;
  isSpeaking: boolean;
  ttsSupported: boolean;
}

const DEFAULT_ACCESSIBILITY: AccessibilitySettings = {
  theme: "default",
  font: "standard",
  textScale: "normal",
  wideSpacing: false,
  reducedMotion: false,
  ttsEnabled: true,
  ttsRate: 0.95,
};

const DEFAULT_PROGRESS: UserProgress = {
  studentName: "",
  avatarId: "leo",
  visitedHotspots: [],
  completedActivities: [],
  unlockedSdgs: [],
  stars: 0,
};

const STORAGE_A11Y_KEY = "futurointasca_a11y_v1";
const STORAGE_PROGRESS_KEY = "futurointasca_progress_v1";

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [accessibility, setAccessibility] = useState<AccessibilitySettings>(DEFAULT_ACCESSIBILITY);
  const [progress, setProgress] = useState<UserProgress>(DEFAULT_PROGRESS);
  const [hydrated, setHydrated] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const ttsSupported = useSyncExternalStore(emptySubscribe, getTtsSnapshot, getTtsServerSnapshot);

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const savedA11y = localStorage.getItem(STORAGE_A11Y_KEY);
        if (savedA11y) {
          setAccessibility({ ...DEFAULT_ACCESSIBILITY, ...JSON.parse(savedA11y) });
        }
        const savedProg = localStorage.getItem(STORAGE_PROGRESS_KEY);
        if (savedProg) {
          setProgress({ ...DEFAULT_PROGRESS, ...JSON.parse(savedProg) });
        }
      } catch {
        // Ignore storage errors in restricted environments
      }
      setHydrated(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute("data-theme", accessibility.theme);
    html.setAttribute("data-font", accessibility.font);
    html.setAttribute("data-text-scale", accessibility.textScale);
    html.setAttribute("data-spacing", accessibility.wideSpacing ? "wide" : "normal");
    html.setAttribute("data-reduced-motion", accessibility.reducedMotion ? "true" : "false");

    if (hydrated) {
      try {
        localStorage.setItem(STORAGE_A11Y_KEY, JSON.stringify(accessibility));
      } catch {
        // Ignore
      }
    }
  }, [accessibility, hydrated]);

  useEffect(() => {
    if (hydrated) {
      try {
        localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(progress));
      } catch {
        // Ignore
      }
    }
  }, [progress, hydrated]);

  const updateAccessibility = useCallback((patch: Partial<AccessibilitySettings>) => {
    setAccessibility((prev) => ({ ...prev, ...patch }));
  }, []);

  const applyNeuroPreset = useCallback(() => {
    setAccessibility({
      theme: "calm",
      font: "lexend",
      textScale: "large",
      wideSpacing: true,
      reducedMotion: true,
      ttsEnabled: true,
      ttsRate: 0.88,
    });
  }, []);

  const resetAccessibility = useCallback(() => {
    setAccessibility(DEFAULT_ACCESSIBILITY);
  }, []);

  const setStudentName = useCallback((name: string) => {
    setProgress((prev) => ({ ...prev, studentName: name }));
  }, []);

  const setAvatarId = useCallback((avatarId: AvatarId) => {
    setProgress((prev) => ({ ...prev, avatarId }));
  }, []);

  const recordHotspotVisit = useCallback((hotspotId: string, sdgs: number[]) => {
    setProgress((prev) => {
      const already = prev.visitedHotspots.includes(hotspotId);
      const nextVisited = already ? prev.visitedHotspots : [...prev.visitedHotspots, hotspotId];
      const nextSdgs = Array.from(new Set([...prev.unlockedSdgs, ...sdgs])).sort((a, b) => a - b);
      return {
        ...prev,
        visitedHotspots: nextVisited,
        unlockedSdgs: nextSdgs,
        stars: already ? prev.stars : prev.stars + 1,
      };
    });
  }, []);

  const completeActivity = useCallback((activityId: string, sdgs: number[], starsEarned = 3) => {
    setProgress((prev) => {
      const already = prev.completedActivities.includes(activityId);
      const nextActivities = already ? prev.completedActivities : [...prev.completedActivities, activityId];
      const nextSdgs = Array.from(new Set([...prev.unlockedSdgs, ...sdgs])).sort((a, b) => a - b);
      return {
        ...prev,
        completedActivities: nextActivities,
        unlockedSdgs: nextSdgs,
        stars: already ? prev.stars : prev.stars + starsEarned,
      };
    });
  }, []);

  const resetProgress = useCallback(() => {
    setProgress((prev) => ({
      ...DEFAULT_PROGRESS,
      studentName: prev.studentName,
      avatarId: prev.avatarId,
    }));
  }, []);

  const stopSpeaking = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  const speak = useCallback(
    (text: string) => {
      if (!accessibility.ttsEnabled || typeof window === "undefined" || !("speechSynthesis" in window)) {
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "it-IT";
      utterance.rate = accessibility.ttsRate;
      const voices = window.speechSynthesis.getVoices();
      const italianVoice = voices.find((v) => v.lang.toLowerCase().startsWith("it"));
      if (italianVoice) {
        utterance.voice = italianVoice;
      }
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    },
    [accessibility.ttsEnabled, accessibility.ttsRate]
  );

  return (
    <AppContext.Provider
      value={{
        accessibility,
        updateAccessibility,
        applyNeuroPreset,
        resetAccessibility,
        progress,
        setStudentName,
        setAvatarId,
        recordHotspotVisit,
        completeActivity,
        resetProgress,
        speak,
        stopSpeaking,
        isSpeaking,
        ttsSupported,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp deve essere usato dentro AppProvider");
  }
  return ctx;
}
