import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { TEEN_TOUR_SCENES } from "@/data/tours";
import { InteractiveTour } from "@/components/InteractiveTour";

export default function TeenTourPage() {
  return (
    <div className="container page-section">
      <div style={{ marginBottom: "1.15rem", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "0.75rem" }}>
        <div>
          <Link href="/teen" style={{ display: "inline-flex", alignItems: "center", gap: 6, fontWeight: 700, color: "var(--teen-ink)", marginBottom: "0.35rem" }}>
            <ArrowLeft size={16} /> Torna all&apos;Angolo Teen
          </Link>
          <h1 style={{ fontSize: "clamp(1.6rem, 2.8vw, 2.15rem)" }}>
            Tour Interattivo: La Città dell&apos;Economia &amp; Scrivania Digitale
          </h1>
        </div>
        <span className="tag tag-teen">Stile ThingLink · 2 Ambienti ITE</span>
      </div>

      <InteractiveTour
        scenes={TEEN_TOUR_SCENES}
        track="teen"
        tourActivityId="teen-tour"
      />
    </div>
  );
}
