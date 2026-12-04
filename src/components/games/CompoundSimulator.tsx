"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight, TrendingUp, Sparkles } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { AvatarGuide } from "@/components/AvatarGuide";
import { SdgBadge } from "@/components/SdgBadge";
import styles from "./Games.module.css";

interface YearPoint {
  year: number;
  contributed: number;
  realCash: number; // eroded by inflation
  compound: number;
}

export function CompoundSimulator() {
  const { completeActivity } = useApp();
  const [initial, setInitial] = useState(500);
  const [monthly, setMonthly] = useState(100);
  const [years, setYears] = useState(20);
  const [rate, setRate] = useState(5); // % annuale
  const [inflation, setInflation] = useState(2.5); // % annuale
  const [quizAnswer, setQuizAnswer] = useState<string | null>(null);

  const series: YearPoint[] = useMemo(() => {
    const pts: YearPoint[] = [];
    const rMonthly = rate / 100 / 12;
    const infAnnual = inflation / 100;

    for (let y = 0; y <= years; y++) {
      const contributed = initial + monthly * 12 * y;

      // Compound growth
      let compound = initial;
      if (y > 0) {
        const n = y * 12;
        if (rMonthly === 0) {
          compound = contributed;
        } else {
          compound =
            initial * Math.pow(1 + rMonthly, n) +
            monthly * ((Math.pow(1 + rMonthly, n) - 1) / rMonthly);
        }
      }

      // Real purchasing power of cash left idle (eroded by inflation)
      let realCash = initial / Math.pow(1 + infAnnual, y);
      for (let mYear = 1; mYear <= y; mYear++) {
        realCash += (monthly * 12) / Math.pow(1 + infAnnual, y - mYear + 0.5);
      }

      pts.push({
        year: y,
        contributed: Math.round(contributed),
        realCash: Math.round(realCash),
        compound: Math.round(compound),
      });
    }
    return pts;
  }, [initial, monthly, years, rate, inflation]);

  const last = series[series.length - 1];
  const interestEarned = Math.max(0, last.compound - last.contributed);
  const inflationLoss = Math.max(0, last.contributed - last.realCash);
  const maxY = Math.max(1000, last.compound * 1.08);

  // SVG Chart Geometry
  const W = 680;
  const H = 280;
  const padL = 62;
  const padR = 20;
  const padT = 20;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const toX = (year: number) => padL + (year / Math.max(1, years)) * plotW;
  const toY = (val: number) => padT + plotH - (val / maxY) * plotH;

  const pathFor = (getter: (p: YearPoint) => number) =>
    series.map((p, i) => `${i === 0 ? "M" : "L"} ${toX(p.year).toFixed(1)} ${toY(getter(p)).toFixed(1)}`).join(" ");

  const handleQuiz = (option: string) => {
    setQuizAnswer(option);
    if (option === "compound") {
      completeActivity("teen-interesse-composto", [1, 8, 13], 5);
    }
  };

  return (
    <div className={styles.gameContainer}>
      <AvatarGuide
        variant="teen"
        stepLabel="Laboratorio Quantitativo ITE"
        message="Muovi i cursori qui sotto per vedere l'effetto del tempo! Confronta i soldi lasciati fermi (erosi dall'inflazione) con un piano di risparmio diversificato sostenibile (ESG) a interesse composto."
      />

      <div className={styles.stageBox}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.1rem" }}>
          <div className={styles.sliderRow}>
            <div className={styles.sliderHeader}>
              <span>Capitale iniziale</span>
              <span>{initial.toLocaleString("it-IT")} €</span>
            </div>
            <input type="range" min={0} max={5000} step={100} value={initial} onChange={(e) => setInitial(Number(e.target.value))} className={styles.rangeInput} />
          </div>

          <div className={styles.sliderRow}>
            <div className={styles.sliderHeader}>
              <span>Risparmio mensile</span>
              <span>{monthly} € / mese</span>
            </div>
            <input type="range" min={20} max={400} step={10} value={monthly} onChange={(e) => setMonthly(Number(e.target.value))} className={styles.rangeInput} />
          </div>

          <div className={styles.sliderRow}>
            <div className={styles.sliderHeader}>
              <span>Orizzonte temporale</span>
              <span>{years} anni</span>
            </div>
            <input type="range" min={5} max={30} step={1} value={years} onChange={(e) => setYears(Number(e.target.value))} className={styles.rangeInput} />
          </div>

          <div className={styles.sliderRow}>
            <div className={styles.sliderHeader}>
              <span>Rendimento medio annuo (ETF ESG)</span>
              <span>{rate.toFixed(1)}%</span>
            </div>
            <input type="range" min={1} max={8} step={0.5} value={rate} onChange={(e) => setRate(Number(e.target.value))} className={styles.rangeInput} />
          </div>

          <div className={styles.sliderRow}>
            <div className={styles.sliderHeader}>
              <span>Inflazione media annua</span>
              <span>{inflation.toFixed(1)}%</span>
            </div>
            <input type="range" min={0.5} max={5} step={0.5} value={inflation} onChange={(e) => setInflation(Number(e.target.value))} className={styles.rangeInput} />
          </div>
        </div>

        <div className={styles.kpiGrid}>
          <div className={styles.kpiCard} style={{ background: "var(--brand-soft)", borderColor: "var(--brand-primary)" }}>
            <span className={styles.kpiLabel}>Valore con Interesse Composto</span>
            <span className={styles.kpiValue} style={{ color: "var(--brand-ink)" }}>
              {last.compound.toLocaleString("it-IT")} €
            </span>
            <span style={{ fontSize: "0.82rem", color: "var(--brand-ink)" }}>
              +{interestEarned.toLocaleString("it-IT")} € di interessi maturati
            </span>
          </div>

          <div className={styles.kpiCard}>
            <span className={styles.kpiLabel}>Totale Versato da te</span>
            <span className={styles.kpiValue}>{last.contributed.toLocaleString("it-IT")} €</span>
            <span style={{ fontSize: "0.82rem", color: "var(--text-secondary)" }}>Capitale nominale accantonato</span>
          </div>

          <div className={styles.kpiCard} style={{ background: "var(--warning-bg)", borderColor: "var(--warning-border)" }}>
            <span className={styles.kpiLabel}>Contanti fermi (potere d&apos;acquisto)</span>
            <span className={styles.kpiValue} style={{ color: "var(--warning-text)" }}>
              {last.realCash.toLocaleString("it-IT")} €
            </span>
            <span style={{ fontSize: "0.82rem", color: "var(--warning-text)" }}>
              -{inflationLoss.toLocaleString("it-IT")} € erosi dall&apos;inflazione
            </span>
          </div>
        </div>

        {/* Crisp Responsive SVG Chart */}
        <div style={{ background: "var(--bg-subtle)", borderRadius: "14px", padding: "1rem", border: "1.5px solid var(--border-subtle)" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.6rem", marginBottom: "0.65rem" }}>
            <strong style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <TrendingUp size={18} color="var(--brand-primary)" />
              Proiezione su {years} anni
            </strong>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", fontSize: "0.82rem", fontWeight: 700 }}>
              <span style={{ color: "#0F766E" }}>● Interesse Composto ESG</span>
              <span style={{ color: "#1D4ED8" }}>● Capitale Versato</span>
              <span style={{ color: "#C2410C" }}>● Contanti (potere reale)</span>
            </div>
          </div>

          <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={`Grafico proiezione finanziaria su ${years} anni: interesse composto finale ${last.compound} euro, versato ${last.contributed} euro, contanti reali ${last.realCash} euro`}>
            {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
              const val = Math.round(maxY * frac);
              const y = toY(val);
              return (
                <g key={frac}>
                  <line x1={padL} y1={y} x2={W - padR} y2={y} stroke="var(--border-subtle)" strokeWidth="1" />
                  <text x={padL - 8} y={y + 4} textAnchor="end" fontSize="11" fill="var(--text-muted)">
                    {val >= 1000 ? `${Math.round(val / 1000)}k€` : `${val}€`}
                  </text>
                </g>
              );
            })}

            <path d={pathFor((p) => p.realCash)} fill="none" stroke="#C2410C" strokeWidth="3" strokeDasharray="6 5" />
            <path d={pathFor((p) => p.contributed)} fill="none" stroke="#1D4ED8" strokeWidth="3" />
            <path d={pathFor((p) => p.compound)} fill="none" stroke="#0F766E" strokeWidth="4" />

            <circle cx={toX(last.year)} cy={toY(last.compound)} r="6" fill="#0F766E" />
            <circle cx={toX(last.year)} cy={toY(last.contributed)} r="5" fill="#1D4ED8" />
            <circle cx={toX(last.year)} cy={toY(last.realCash)} r="5" fill="#C2410C" />

            <text x={padL} y={H - 8} fontSize="11" fill="var(--text-muted)">Anno 0</text>
            <text x={toX(Math.round(years / 2))} y={H - 8} textAnchor="middle" fontSize="11" fill="var(--text-muted)">
              Anno {Math.round(years / 2)}
            </text>
            <text x={W - padR} y={H - 8} textAnchor="end" fontSize="11" fill="var(--text-muted)">
              Anno {years}
            </text>
          </svg>
        </div>

        {/* Mastery Check to unlock SDG badges */}
        <div style={{ padding: "1.15rem", borderRadius: "14px", background: "var(--teen-soft)", border: "1.5px solid var(--teen-border)", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <div style={{ fontWeight: 800, display: "flex", alignItems: "center", gap: 6, color: "var(--teen-ink)" }}>
            <Sparkles size={17} /> Verifica Rapida ITE (sblocca i badge Agenda 2030):
          </div>
          <p style={{ fontWeight: 600 }}>
            Perché iniziare a risparmiare e investire in modo diversificato a 18–20 anni è molto più efficace che aspettare i 40 anni?
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: "0.65rem" }}>
            <button
              type="button"
              className="btn btn-outline"
              style={{ borderRadius: "12px", textAlign: "left", justifyContent: "flex-start" }}
              onClick={() => handleQuiz("compound")}
            >
              Perché il tempo moltiplica gli interessi sugli interessi (capitalizzazione composta)
            </button>
            <button
              type="button"
              className="btn btn-outline"
              style={{ borderRadius: "12px", textAlign: "left", justifyContent: "flex-start" }}
              onClick={() => handleQuiz("cash")}
            >
              Perché tenere i soldi fermi in contanti elimina sempre l&apos;inflazione
            </button>
          </div>

          {quizAnswer === "compound" && (
            <div className={`${styles.feedbackBox} ${styles.feedbackSuccess}`}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 800 }}>
                <CheckCircle2 size={20} /> Risposta esatta! Badge Agenda 2030 sbloccati!
              </div>
              <p>
                Il fattore tempo è il miglior alleato dei giovani: grazie alla capitalizzazione composta, anche piccoli accantonamenti regolari crescono in modo esponenziale e possono finanziare progetti sostenibili (ESG).
              </p>
              <div style={{ display: "flex", gap: "0.45rem", flexWrap: "wrap", alignItems: "center", marginTop: "0.25rem" }}>
                <SdgBadge number={1} />
                <SdgBadge number={8} />
                <SdgBadge number={13} />
                <Link href="/teen" className="btn btn-teen" style={{ marginLeft: "auto" }}>
                  Torna all&apos;Angolo Teen <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          )}

          {quizAnswer === "cash" && (
            <div className={`${styles.feedbackBox} ${styles.feedbackWarn}`}>
              Attenzione: osserva la linea tratteggiata arancione nel grafico! I contanti fermi perdono potere d&apos;acquisto ogni anno a causa dell&apos;inflazione. Riprova!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
