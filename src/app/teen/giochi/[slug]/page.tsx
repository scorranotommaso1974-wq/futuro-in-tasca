import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { TeenBudgetGame } from "@/components/games/TeenBudgetGame";
import { CompoundSimulator } from "@/components/games/CompoundSimulator";
import { ScamBusterGame } from "@/components/games/ScamBusterGame";

const TITLES: Record<string, string> = {
  "budget-busta-paga": "Sfida Busta Paga & 50/30/20",
  "interesse-composto": "Macchina del Tempo Finanziaria",
  "scam-buster": "Scam Buster (Difesa Digitale)",
};

export function generateStaticParams() {
  return Object.keys(TITLES).map((slug) => ({ slug }));
}

export default async function TeenGamePage({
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
          href="/teen"
          style={{ display: "inline-flex", alignItems: "center", gap: 6, fontWeight: 700, color: "var(--teen-ink)", marginBottom: "0.35rem" }}
        >
          <ArrowLeft size={16} /> Torna all&apos;Angolo Teen
        </Link>
        <h1 style={{ fontSize: "clamp(1.6rem, 2.8vw, 2.2rem)" }}>{title}</h1>
      </div>

      {slug === "budget-busta-paga" && <TeenBudgetGame />}
      {slug === "interesse-composto" && <CompoundSimulator />}
      {slug === "scam-buster" && <ScamBusterGame level="teen" />}
    </div>
  );
}
