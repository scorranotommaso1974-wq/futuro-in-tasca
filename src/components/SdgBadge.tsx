import React from "react";
import { getSdgByNumber } from "@/data/sdgs";

interface SdgBadgeProps {
  number: number;
  compact?: boolean;
}

export function SdgBadge({ number, compact = false }: SdgBadgeProps) {
  const goal = getSdgByNumber(number);
  if (!goal) return null;

  return (
    <span
      title={`Agenda 2030 — Obiettivo ${goal.number}: ${goal.title}`}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0.35rem",
        padding: compact ? "0.2rem 0.55rem" : "0.32rem 0.75rem",
        borderRadius: "999px",
        backgroundColor: goal.color,
        color: goal.textColor,
        fontWeight: 800,
        fontSize: compact ? "0.75rem" : "0.82rem",
        lineHeight: 1.2,
        whiteSpace: "nowrap",
      }}
    >
      <span>SDG {goal.number}</span>
      {!compact && <span style={{ fontWeight: 600, opacity: 0.96 }}>· {goal.shortTitle}</span>}
    </span>
  );
}
