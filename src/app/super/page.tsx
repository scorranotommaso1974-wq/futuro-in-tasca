"use client";

import React from "react";
import Link from "next/link";
import {
  MapPin,
  ArrowRight,
  CheckCircle2,
  SlidersHorizontal,
  Coins,
  Scale,
  PiggyBank,
  ShieldCheck,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getAvatarById } from "@/data/avatars";
import { AvatarGuide } from "@/components/AvatarGuide";
import { SdgBadge } from "@/components/SdgBadge";

const SUPER_GAMES = [
  {
    slug: "bisogni-desideri",
    activityId: "super-bisogni-desideri",
    title: "Bisogno o Desiderio?",
    description: "Guarda 8 oggetti di tutti i giorni e scegli se ci servono davvero oppure se sono un piacere per cui possiamo aspettare.",
    icon: Scale,
    sdgs: [1, 12, 13],
  },
  {
    slug: "resto-spesa",
    activityId: "super-resto-spesa",
    title: "Caccia al Resto & Spesa",
    description: "Tocca monete e banconote Euro per pagare il prezzo giusto e controllare il resto in negozio, senza nessuna fretta.",
    icon: Coins,
    sdgs: [4, 8, 10],
  },
  {
    slug: "tre-barattoli",
    activityId: "super-tre-barattoli",
    title: "I 3 Barattoli dei Sogni",
    description: "Dividi la tua paghetta tra Spendo Ora, Risparmio e Condivido e guarda crescere il salvadanaio settimana dopo settimana.",
    icon: PiggyBank,
    sdgs: [1, 10, 12],
  },
  {
    slug: "scudo-sicuro",
    activityId: "super-scudo-sicuro",
    title: "Scudo Sicuro",
    description: "Allenati a riconoscere messaggi gentili e sicuri rispetto a richieste sospette di password, PIN o finti premi.",
    icon: ShieldCheck,
    sdgs: [4, 10],
  },
];

export default function SuperHubPage() {
  const { progress, accessibility, applyNeuroPreset } = useApp();
  const avatar = getAvatarById(progress.avatarId);

  const completedSuperCount =
    SUPER_GAMES.filter((g) => progress.completedActivities.includes(g.activityId)).length +
    (progress.completedActivities.includes("super-tour") ? 1 : 0);

  return (
    <div className="container page-section">
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem", marginBottom: "1.25rem" }}>
        <div>
          <span className="tag tag-super" style={{ marginBottom: "0.5rem" }}>🌟 Angolo Super · Neurodivergenza &amp; Autonomia</span>
          <h1 style={{ fontSize: "clamp(1.75rem, 3vw, 2.4rem)" }}>
            Imparo a usare gli Euro con calma
          </h1>
          <p style={{ color: "var(--text-secondary)", marginTop: "0.35rem", maxWidth: "60ch" }}>
            Qui trovi attività chiare, un passo alla volta, senza cronometri e con lettura vocale. Scegli da dove iniziare!
          </p>
        </div>

        {accessibility.theme !== "calm" && (
          <button type="button" className="btn btn-outline" onClick={applyNeuroPreset}>
            <SlidersHorizontal size={16} />
            Attiva Tema Calma &amp; Font DSA
          </button>
        )}
      </div>

      <div style={{ marginBottom: "1.5rem" }}>
        <AvatarGuide
          variant="super"
          stepLabel={`${completedSuperCount} di 5 attività completate`}
          message={avatar.greetingSuper}
        />
      </div>

      {/* Featured ThingLink-Style Tour */}
      <section
        className="surface-card"
        style={{
          padding: "1.5rem",
          marginBottom: "1.75rem",
          borderColor: "var(--super-border)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "1.5rem",
          alignItems: "center",
        }}
      >
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/tours/tour-super-piazza.svg"
            alt="Tour interattivo La Piazza del Quartiere"
            style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover", borderRadius: "14px", border: "1px solid var(--border-subtle)" }}
          />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
            <span className="tag tag-super">
              <MapPin size={14} /> Tour Interattivo stile ThingLink
            </span>
            {progress.completedActivities.includes("super-tour") && (
              <span className="tag tag-success">
                <CheckCircle2 size={14} /> Esplorato
              </span>
            )}
          </div>
          <h2 style={{ fontSize: "1.45rem" }}>La Piazza del Quartiere &amp; Il Supermercato</h2>
          <p style={{ color: "var(--text-secondary)" }}>
            Esplora due ambienti illustrati toccando i punti colorati: scopri lo sportello bancomat, i prezzi della frutta, le offerte &ldquo;-50%&rdquo;, il resto alla cassa e la raccolta differenziata.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
            <SdgBadge number={1} compact />
            <SdgBadge number={4} compact />
            <SdgBadge number={8} compact />
            <SdgBadge number={12} compact />
            <SdgBadge number={13} compact />
          </div>
          <div>
            <Link href="/super/tour" className="btn btn-super">
              Inizia il Tour Interattivo <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Mini-Games Grid */}
      <h2 style={{ fontSize: "1.35rem", marginBottom: "1rem" }}>I 4 Mini-Giochi dell&apos;Angolo Super</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.15rem" }}>
        {SUPER_GAMES.map((game) => {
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
                    background: "var(--super-soft)",
                    color: "var(--super-primary)",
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

              <Link href={`/super/giochi/${game.slug}`} className="btn btn-super" style={{ width: "100%" }}>
                {done ? "Gioca di nuovo" : "Apri gioco"} <ArrowRight size={16} />
              </Link>
            </article>
          );
        })}
      </div>
    </div>
  );
}
