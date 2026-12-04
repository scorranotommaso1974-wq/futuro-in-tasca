"use client";

import React from "react";
import Link from "next/link";
import {
  MapPin,
  ArrowRight,
  CheckCircle2,
  Receipt,
  TrendingUp,
  ShieldAlert,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getAvatarById } from "@/data/avatars";
import { AvatarGuide } from "@/components/AvatarGuide";
import { SdgBadge } from "@/components/SdgBadge";

const TEEN_GAMES = [
  {
    slug: "budget-busta-paga",
    activityId: "teen-budget-busta-paga",
    title: "Sfida Busta Paga & 50/30/20",
    description: "Analizza un cedolino reale (Lordo, INPS, IRPEF, Netto), costruisci il tuo budget mensile e affronta 3 imprevisti bilanciando cassa e sostenibilità ESG.",
    icon: Receipt,
    sdgs: [1, 5, 8, 12, 13],
  },
  {
    slug: "interesse-composto",
    activityId: "teen-interesse-composto",
    title: "Macchina del Tempo Finanziaria",
    description: "Simulatore grafico interattivo: confronta l'erosione dell'inflazione sui contanti fermi con un piano di accumulo sostenibile a capitalizzazione composta.",
    icon: TrendingUp,
    sdgs: [1, 8, 13],
  },
  {
    slug: "scam-buster",
    activityId: "teen-scam-buster",
    title: "Scam Buster (Difesa Digitale)",
    description: "Smonta casi reali di smishing bancario, crypto-truffe con promesse FOMO, dark pattern BNPL e greenwashing nell'e-commerce.",
    icon: ShieldAlert,
    sdgs: [8, 10, 12],
  },
];

export default function TeenHubPage() {
  const { progress } = useApp();
  const avatar = getAvatarById(progress.avatarId);

  const completedTeenCount =
    TEEN_GAMES.filter((g) => progress.completedActivities.includes(g.activityId)).length +
    (progress.completedActivities.includes("teen-tour") ? 1 : 0);

  return (
    <div className="container page-section">
      <div style={{ marginBottom: "1.25rem" }}>
        <span className="tag tag-teen" style={{ marginBottom: "0.5rem" }}>🚀 Angolo Teen · Istituto Tecnico Economico (ITE)</span>
        <h1 style={{ fontSize: "clamp(1.75rem, 3vw, 2.4rem)" }}>
          Laboratorio di Finanza Personale &amp; Sostenibile
        </h1>
        <p style={{ color: "var(--text-secondary)", marginTop: "0.35rem", maxWidth: "66ch" }}>
          Percorso pensato per studenti ITE (AFM, SIA, RIM, Turismo): strumenti operativi, casi quantitativi e competenze trasversali per l&apos;Educazione Civica e il PCTO.
        </p>
      </div>

      <div style={{ marginBottom: "1.5rem" }}>
        <AvatarGuide
          variant="teen"
          stepLabel={`${completedTeenCount} di 4 moduli completati`}
          message={avatar.greetingTeen}
        />
      </div>

      {/* Featured ThingLink-Style Tour */}
      <section
        className="surface-card"
        style={{
          padding: "1.5rem",
          marginBottom: "1.75rem",
          borderColor: "var(--teen-border)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "1.5rem",
          alignItems: "center",
        }}
      >
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/tours/tour-teen-citta.svg"
            alt="Tour interattivo La Città dell'Economia"
            style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover", borderRadius: "14px", border: "1px solid var(--border-subtle)" }}
          />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
            <span className="tag tag-teen">
              <MapPin size={14} /> Tour Interattivo stile ThingLink
            </span>
            {progress.completedActivities.includes("teen-tour") && (
              <span className="tag tag-success">
                <CheckCircle2 size={14} /> Esplorato
              </span>
            )}
          </div>
          <h2 style={{ fontSize: "1.45rem" }}>La Città dell&apos;Economia &amp; La Scrivania Digitale</h2>
          <p style={{ color: "var(--text-secondary)" }}>
            Naviga tra banca Fintech (TAEG/TAN), Green Startup Hub (criteri ESG e greenwashing), store e-commerce (trappole BNPL) e la scrivania operativa con busta paga e smishing.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
            <SdgBadge number={1} compact />
            <SdgBadge number={5} compact />
            <SdgBadge number={8} compact />
            <SdgBadge number={10} compact />
            <SdgBadge number={12} compact />
            <SdgBadge number={13} compact />
          </div>
          <div>
            <Link href="/teen/tour" className="btn btn-teen">
              Avvia il Tour Interattivo <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Simulators & Games Grid */}
      <h2 style={{ fontSize: "1.35rem", marginBottom: "1rem" }}>Simulatori e Sfide ITE</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.15rem" }}>
        {TEEN_GAMES.map((game) => {
          const Icon = game.icon;
          const done = progress.completedActivities.includes(game.activityId);
          return (
            <article
              key={game.slug}
              className="surface-card"
              style={{ padding: "1.35rem", display: "flex", flexDirection: "column", gap: "0.85rem" }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: "var(--teen-soft)",
                    color: "var(--teen-primary)",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icon size={22} aria-hidden="true" />
                </span>
                {done && (
                  <span className="tag tag-success">
                    <CheckCircle2 size={14} /> Completato
                  </span>
                )}
              </div>

              <h3 style={{ fontSize: "1.18rem" }}>{game.title}</h3>
              <p style={{ fontSize: "0.93rem", color: "var(--text-secondary)", flex: 1 }}>
                {game.description}
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
                {game.sdgs.map((n) => (
                  <SdgBadge key={n} number={n} compact />
                ))}
              </div>

              <Link href={`/teen/giochi/${game.slug}`} className="btn btn-teen" style={{ width: "100%" }}>
                {done ? "Riapri simulatore" : "Avvia simulatore"} <ArrowRight size={16} />
              </Link>
            </article>
          );
        })}
      </div>
    </div>
  );
}
