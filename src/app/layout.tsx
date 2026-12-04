import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Lexend, Atkinson_Hyperlegible } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import { SiteShell } from "@/components/SiteShell";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const lexend = Lexend({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-lexend",
  display: "swap",
});

const atkinson = Atkinson_Hyperlegible({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-atkinson",
  display: "swap",
});

export const metadata: Metadata = {
  title: "FuturoInTasca — Educazione Finanziaria Inclusiva & Agenda 2030",
  description:
    "Piattaforma web interattiva di educazione finanziaria con avatar parlanti, tour interattivi stile ThingLink e mini-giochi per l'Angolo Super (neurodivergenza) e l'Angolo Teen (Istituto Tecnico Economico).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="it"
      className={`${jakarta.variable} ${lexend.variable} ${atkinson.variable}`}
      data-theme="default"
      data-font="standard"
      data-text-scale="normal"
      data-spacing="normal"
      data-reduced-motion="false"
    >
      <body>
        <a href="#main-content" className="skip-link">
          Salta al contenuto principale
        </a>
        <AppProvider>
          <SiteShell>{children}</SiteShell>
        </AppProvider>
      </body>
    </html>
  );
}
