"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Compass,
  SlidersHorizontal,
  Menu,
  X,
  Star,
  Globe2,
  GraduationCap,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getAvatarById } from "@/data/avatars";
import { AccessibilityDrawer } from "./AccessibilityDrawer";
import styles from "./SiteShell.module.css";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { progress } = useApp();
  const avatar = getAvatarById(progress.avatarId);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Home", match: (p: string) => p === "", kind: "brand" },
    { href: "/super", label: "Angolo Super", match: (p: string) => p.startsWith("/super"), kind: "super", icon: Sparkles },
    { href: "/teen", label: "Angolo Teen", match: (p: string) => p.startsWith("/teen"), kind: "teen", icon: TrendingUp },
    { href: "/agenda-2030", label: "Agenda 2030", match: (p: string) => p.startsWith("/agenda-2030"), kind: "brand", icon: Globe2 },
    { href: "/docenti", label: "Docenti", match: (p: string) => p.startsWith("/docenti"), kind: "brand", icon: GraduationCap },
  ];

  const getLinkClass = (item: (typeof navItems)[number]) => {
    const isActive = item.href === "/" ? pathname === "/" : item.match(pathname);
    if (!isActive) return styles.navLink;
    if (item.kind === "super") return `${styles.navLink} ${styles.navLinkSuperActive}`;
    if (item.kind === "teen") return `${styles.navLink} ${styles.navLinkTeenActive}`;
    return `${styles.navLink} ${styles.navLinkActive}`;
  };

  return (
    <>
      <header className={`${styles.header} no-print`}>
        <div className={`container ${styles.headerInner}`}>
          <Link href="/" className={styles.brand} aria-label="FuturoInTasca - Torna alla Home">
            <span className={styles.brandMark} aria-hidden="true">
              <Compass size={22} />
            </span>
            <span>FuturoInTasca</span>
          </Link>

          <nav className={styles.nav} aria-label="Navigazione principale">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className={getLinkClass(item)}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className={styles.actions}>
            <Link
              href="/agenda-2030"
              className={styles.avatarPill}
              title={`Avatar: ${avatar.name} — ${progress.stars} stelle raccolte`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={avatar.image} alt={`Avatar ${avatar.name}`} className={styles.avatarImg} />
              <span className={styles.avatarName}>{progress.studentName || avatar.name}</span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 3, color: "var(--super-primary)" }}>
                <Star size={14} fill="currentColor" aria-hidden="true" />
                {progress.stars}
              </span>
            </Link>

            <button
              type="button"
              id="open-accessibility-drawer"
              className={styles.a11yButton}
              onClick={() => setDrawerOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={drawerOpen}
            >
              <SlidersHorizontal size={17} aria-hidden="true" />
              <span>Accessibilità</span>
            </button>

            <button
              type="button"
              className={styles.mobileMenuBtn}
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Chiudi menu" : "Apri menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className={styles.mobileNav} aria-label="Navigazione mobile">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={getLinkClass(item)}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </header>

      <main id="main-content" className={styles.main}>
        {children}
      </main>

      <footer className={`${styles.footer} no-print`}>
        <div className={`container ${styles.footerInner}`}>
          <div>
            <strong>FuturoInTasca</strong> — Educazione Finanziaria Inclusiva (Angolo Super &amp; Angolo Teen ITE) · Agenda 2030 · Privacy-first (dati salvati solo sul tuo dispositivo).
          </div>
          <div className={styles.footerLinks}>
            <Link href="/super">Angolo Super</Link>
            <Link href="/teen">Angolo Teen</Link>
            <Link href="/agenda-2030">Passaporto Agenda 2030</Link>
            <Link href="/docenti">Guida Docenti</Link>
          </div>
        </div>
      </footer>

      <AccessibilityDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
