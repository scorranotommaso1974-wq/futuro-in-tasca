export type AvatarId = "leo" | "maya" | "nora" | "sam";

export interface AvatarProfile {
  id: AvatarId;
  name: string;
  role: string;
  image: string;
  accentBg: string;
  styleNote: string;
  greetingSuper: string;
  greetingTeen: string;
  encouragements: string[];
}

export const AVATARS: AvatarProfile[] = [
  {
    id: "leo",
    name: "Leo",
    role: "Esploratore Pratico",
    image: "/images/avatars/leo.jpg",
    accentBg: "#FEF3DC",
    styleNote: "Spiega passo dopo passo con esempi semplici della vita di tutti i giorni.",
    greetingSuper: "Ciao! Sono Leo. Facciamo un passo alla volta: qui non c'è nessuna fretta e puoi riprovare quanto vuoi.",
    greetingTeen: "Ciao! Sono Leo. Pronti a trasformare buste paga, budget e investimenti in strumenti concreti per il tuo futuro?",
    encouragements: [
      "Ottimo passo! Stai costruendo una grande sicurezza.",
      "Bravo! Ogni scelta consapevole vale doppio.",
      "Nessun problema se sbagli: proviamo insieme con calma!"
    ]
  },
  {
    id: "maya",
    name: "Maya",
    role: "Coach Strategica",
    image: "/images/avatars/maya.jpg",
    accentBg: "#DFF4F1",
    styleNote: "Chiara, diretta e attenta al comfort sensoriale: porta sempre le sue cuffie!",
    greetingSuper: "Ciao! Sono Maya. Se ti serve silenzio o testo più grande, apri subito il pulsante Accessibilità in alto.",
    greetingTeen: "Ciao! Sono Maya, appassionata di economia sostenibile e fintech. Analizziamo insieme numeri, rischi e scelte ESG.",
    encouragements: [
      "Ottima analisi! Hai individuato subito il punto chiave.",
      "Perfetto! Stai ragionando come un vero esperto di finanza.",
      "Prendiamoci un attimo per rileggere l'indizio con calma."
    ]
  },
  {
    id: "nora",
    name: "Nora",
    role: "Guida Serena",
    image: "/images/avatars/nora.jpg",
    accentBg: "#FDECE0",
    styleNote: "Tono calmo e rassicurante, ideale per leggere insieme ad alta voce.",
    greetingSuper: "Benvenuto! Sono Nora. Premi il tasto Ascolta quando vuoi che legga io le frasi ad alta voce per te.",
    greetingTeen: "Benvenuto! Sono Nora. Ti accompagno a collegare le competenze dell'Istituto Tecnico Economico agli obiettivi dell'Agenda 2030.",
    encouragements: [
      "Hai fatto un lavoro davvero attento e sereno.",
      "Benissimo! Ricorda che imparare richiede tempo e curiosità.",
      "Riproviamoci insieme: ogni tentativo ci insegna qualcosa."
    ]
  },
  {
    id: "sam",
    name: "Sam",
    role: "Gufo-Bot Compagno",
    image: "/images/avatars/sam.jpg",
    accentBg: "#E3F2FD",
    styleNote: "Simpatico compagno visivo che trasforma i soldi in piccole missioni giocose.",
    greetingSuper: "Bip-bop! Ciao, sono Sam! Esploriamo insieme negozi, monete e salvadanai come in un'avventura.",
    greetingTeen: "Ciao! Sono Sam, il tuo assistente digitale. Ti aiuto a smascherare truffe online e simulare la macchina del tempo finanziaria!",
    encouragements: [
      "Missione riuscita! Un altro tassello nel tuo Passaporto!",
      "Fantastico! Il tuo scudo finanziario è sempre più forte.",
      "Ops, quasi! Proviamo un'altra strada insieme."
    ]
  }
];

export function getAvatarById(id: AvatarId): AvatarProfile {
  return AVATARS.find((a) => a.id === id) ?? AVATARS[0];
}
