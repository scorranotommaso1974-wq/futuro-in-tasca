import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { NeedsWantsGame } from "@/components/games/NeedsWantsGame";
import { CashChangeGame } from "@/components/games/CashChangeGame";
import { ThreeJarsGame } from "@/components/games/ThreeJarsGame";
import { ScamBusterGame } from "@/components/games/ScamBusterGame";

const TITLES: Record<string, string> = {
  "bisogni-desideri": "Bisogno o Desiderio?",
  "resto-spesa": "Caccia al Resto & Spesa",
  "tre-barattoli": "I 3 Barattoli dei Sogni",
  "scudo-sicuro": "Scudo Sicuro",
};

export function generateStaticParams() {
  return Object.keys(TITLES).map((slug) => ({ slug }));
}

export default async function SuperGamePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const title = TITLES[slug];
  if (!title) notFound();

  return (
    <div className="container page-section">
      <div style={{ marginBottom: "1.2rem" }}>
        <Link
          href="/super"
          style={{ display: "inline-flex", alignItems: "center", gap: 6, fontWeight: 700, color: "var(--super-ink)", marginBottom: "0.35rem" }}
        >
          <ArrowLeft size={16} /> Torna all&apos;Angolo Super
        </Link>
        <h1 style={{ fontSize: "clamp(1.6rem, 2.8vw, 2.2rem)" }}>{title}</h1>
      </div>

      {slug === "bisogni-desideri" && <NeedsWantsGame />}
      {slug === "resto-spesa" && <CashChangeGame />}
      {slug === "tre-barattoli" && <ThreeJarsGame />}
      {slug === "scudo-sicuro" && <ScamBusterGame level="super" />}
    </div>
  );
}
