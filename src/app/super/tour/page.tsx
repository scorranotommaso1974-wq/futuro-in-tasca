import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SUPER_TOUR_SCENES } from "@/data/tours";
import { InteractiveTour } from "@/components/InteractiveTour";

export default function SuperTourPage() {
  return (
    <div className="container page-section">
      <div style={{ marginBottom: "1.15rem", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "0.75rem" }}>
        <div>
          <Link href="/super" style={{ display: "inline-flex", alignItems: "center", gap: 6, fontWeight: 700, color: "var(--super-ink)", marginBottom: "0.35rem" }}>
            <ArrowLeft size={16} /> Torna all&apos;Angolo Super
          </Link>
          <h1 style={{ fontSize: "clamp(1.6rem, 2.8vw, 2.15rem)" }}>
            Tour Interattivo: La Piazza &amp; Il Supermercato
          </h1>
        </div>
        <span className="tag tag-super">Stile ThingLink · 2 Ambienti</span>
      </div>

      <InteractiveTour
        scenes={SUPER_TOUR_SCENES}
        track="super"
        tourActivityId="super-tour"
      />
    </div>
  );
}
