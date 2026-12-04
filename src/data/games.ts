/* ==========================================================================
   Dataset dei Mini-Giochi per Angolo Super & Angolo Teen (ITE)
   ========================================================================== */

export interface NeedWantItem {
  id: string;
  name: string;
  emoji: string;
  price: string;
  category: "need" | "want";
  explanation: string;
  sdg: number;
}

export const NEEDS_VS_WANTS_ITEMS: NeedWantItem[] = [
  {
    id: "scarpe-pioggia",
    name: "Scarpe comode per andare a scuola",
    emoji: "👟",
    price: "35€",
    category: "need",
    explanation: "Le scarpe buone proteggono i piedi tutti i giorni: sono un bisogno importante!",
    sdg: 1
  },
  {
    id: "skin-videogioco",
    name: "Costume luminoso per un videogioco",
    emoji: "🎮",
    price: "12€",
    category: "want",
    explanation: "Può essere divertente, ma puoi giocare lo stesso senza comprarlo: è un desiderio.",
    sdg: 12
  },
  {
    id: "frutta-merenda",
    name: "Frutta fresca e pane per la merenda",
    emoji: "🍎",
    price: "4€",
    category: "need",
    explanation: "Mangiare cibo sano ci dà energia per studiare e stare bene: è un bisogno!",
    sdg: 12
  },
  {
    id: "borraccia",
    name: "Borraccia riutilizzabile per l'acqua",
    emoji: "🧴",
    price: "10€",
    category: "need",
    explanation: "Bere acqua ogni giorno è un bisogno e la borraccia evita tanta plastica (Agenda 2030)!",
    sdg: 13
  },
  {
    id: "peluche-gigante",
    name: "Quarto peluche da collezione",
    emoji: "🧸",
    price: "24€",
    category: "want",
    explanation: "È carino, ma ne hai già altri a casa: è un desiderio per cui puoi risparmiare se lo vuoi davvero.",
    sdg: 12
  },
  {
    id: "abbonamento-bus",
    name: "Biglietto o abbonamento autobus",
    emoji: "🚌",
    price: "18€",
    category: "need",
    explanation: "Spostarsi in autonomia per andare a scuola o agli incontri è un bisogno concreto.",
    sdg: 13
  },
  {
    id: "bibita-extra",
    name: "Bevanda zuccherata alla moda",
    emoji: "🥤",
    price: "5€",
    category: "want",
    explanation: "Non è necessaria per dissetarsi e costa molto di più dell'acqua: è un desiderio.",
    sdg: 12
  },
  {
    id: "quaderni",
    name: "Quaderni e penne per le lezioni",
    emoji: "📓",
    price: "6€",
    category: "need",
    explanation: "Il materiale scolastico ti aiuta a imparare bene ogni giorno: è un bisogno!",
    sdg: 4
  }
];

export interface CashMission {
  id: string;
  title: string;
  itemEmoji: string;
  itemName: string;
  priceCents: number; // e.g., 350 = 3,50€
  mode: "pay-exact" | "check-change";
  paidCents?: number; // for check-change
  hint: string;
  successNote: string;
}

export const CASH_MISSIONS: CashMission[] = [
  {
    id: "m1",
    title: "Merenda in bottega",
    itemEmoji: "🥐",
    itemName: "Un panino fresco e una mela",
    priceCents: 350,
    mode: "pay-exact",
    hint: "Prova con una moneta da 2€, una da 1€ e una da 50 centesimi.",
    successNote: "Bravissimo! Hai composto esattamente 3,50€!"
  },
  {
    id: "m2",
    title: "Quaderno per la scuola",
    itemEmoji: "📘",
    itemName: "Un quaderno e una matita",
    priceCents: 600,
    mode: "pay-exact",
    hint: "Puoi usare una banconota da 5€ e una moneta da 1€.",
    successNote: "Perfetto! 5€ + 1€ fa esattamente 6,00€."
  },
  {
    id: "m3",
    title: "Controlliamo il resto!",
    itemEmoji: "🎟️",
    itemName: "Biglietto del cinema (costa 7,00€, paghi con 10,00€)",
    priceCents: 700,
    paidCents: 1000,
    mode: "check-change",
    hint: "Da 7€ per arrivare a 10€ quanti Euro mancano? Componi il resto giusto!",
    successNote: "Esatto! Il cassiere deve darti 3,00€ di resto."
  },
  {
    id: "m4",
    title: "Spesa completa con borraccia",
    itemEmoji: "🎒",
    itemName: "Borraccia eco e frutta (costa 12,50€, paghi con 20,00€)",
    priceCents: 1250,
    paidCents: 2000,
    mode: "check-change",
    hint: "Da 12,50€ a 13€ sono 50 centesimi. Poi da 13€ a 20€ sono 7€!",
    successNote: "Super! Il resto corretto è proprio 7,50€!"
  }
];

export interface DreamGoal {
  id: string;
  name: string;
  emoji: string;
  cost: number;
  note: string;
}

export const DREAM_GOALS: DreamGoal[] = [
  { id: "cuffie", name: "Cuffie comode anti-rumore", emoji: "🎧", cost: 40, note: "Utili per studiare e rilassarsi" },
  { id: "kit-arte", name: "Kit disegno e colori", emoji: "🎨", cost: 24, note: "Per creare e rilassarsi" },
  { id: "gioco-tavolo", name: "Gioco da tavolo con amici", emoji: "🎲", cost: 30, note: "Divertimento da condividere" }
];

export interface ScamCase {
  id: string;
  level: "super" | "teen";
  channel: string;
  sender: string;
  subject: string;
  message: string;
  isScam: boolean;
  redFlags: string[];
  explanation: string;
  sdg: number;
}

export const SCAM_CASES: ScamCase[] = [
  // MODALITÀ SUPER
  {
    id: "sc-s1",
    level: "super",
    channel: "Messaggio sul telefono",
    sender: "Numero sconosciuto (+39 399...)",
    subject: "HAI VINTO UNO SMARTPHONE GRATIS!!",
    message: "Complimenti!! Sei il vincitore di oggi! Clicca subito qui e scrivi il numero della carta di mamma o papà entro 5 minuti!",
    isScam: true,
    redFlags: ["Premio gratis mai richiesto", "Richiesta dati della carta", "Fretta ('entro 5 minuti')"],
    explanation: "Nessuno regala telefoni chiedendo i numeri della carta di credito. È una truffa: chiudi il messaggio e avvisa un adulto.",
    sdg: 10
  },
  {
    id: "sc-s2",
    level: "super",
    channel: "Avviso della scuola",
    sender: "Segreteria Scolastica (Registro Elettronico)",
    subject: "Gita al Museo della Scienza",
    message: "Gentili famiglie, la quota per il biglietto della gita è di 8€ e si paga tramite PagoPA sul portale ufficiale della scuola entro venerdì.",
    isScam: false,
    redFlags: [],
    explanation: "Questo avviso è sicuro: arriva sul registro ufficiale della scuola, non chiede password e usa un canale trasparente (PagoPA).",
    sdg: 4
  },
  {
    id: "sc-s3",
    level: "super",
    channel: "Chat di un videogioco",
    sender: "SuperGamer999",
    subject: "10.000 gemme gratis per te!",
    message: "Ciao amico! Dammi la tua password e il PIN della tua carta prepagata così ti carico subito 10.000 gemme gratis!",
    isScam: true,
    redFlags: ["Chiede password e PIN", "Promessa troppo bella per essere vera"],
    explanation: "Le password e il PIN non si condividono MAI, nemmeno nelle chat dei giochi. Blocca l'utente!",
    sdg: 10
  },
  {
    id: "sc-s4",
    level: "super",
    channel: "Negozio di quartiere",
    sender: "Scontrino alla cassa",
    subject: "Controllo del totale",
    message: "Hai comprato un libro da 10€ e hai pagato con 10€. Il commesso ti consegna lo scontrino e ti saluta.",
    isScam: false,
    redFlags: [],
    explanation: "Tutto regolare e trasparente! Controllare lo scontrino è sempre una buona abitudine.",
    sdg: 8
  },

  // MODALITÀ TEEN (ITE)
  {
    id: "sc-t1",
    level: "teen",
    channel: "SMS (Smishing)",
    sender: "Banca-Sicurezza-Alert",
    subject: "Accesso anomalo rilevato!",
    message: "Gentile cliente, abbiamo bloccato un bonifico di 890€. Conferma la tua identità entro 30 minuti su http://banca-verifica-sicura.xyz inserendo codice utente e OTP.",
    isScam: true,
    redFlags: ["Dominio non ufficiale (.xyz)", "Richiesta di codice OTP", "Urgenza estrema (30 minuti)"],
    explanation: "Tipico attacco di smishing bancario: il link imita la banca per rubare credenziali e OTP. Accedi sempre solo dall'app ufficiale.",
    sdg: 10
  },
  {
    id: "sc-t2",
    level: "teen",
    channel: "Social Media / Direct",
    sender: "CryptoKing_Official",
    subject: "Raddoppia i tuoi risparmi in 7 giorni!",
    message: "Investi 200€ oggi nel nostro bot AI crypto: rendimento GARANTITO del +100% a settimana, zero rischi! Posti limitati, entra ora!",
    isScam: true,
    redFlags: ["Rendimento garantito irreale", "Zero rischi non esiste in finanza", "Pressione FOMO ('posti limitati')"],
    explanation: "In finanza rendimento e rischio sono sempre legati: chi promette guadagni altissimi 'garantiti e senza rischi' propone una truffa (spesso uno schema Ponzi).",
    sdg: 8
  },
  {
    id: "sc-t3",
    level: "teen",
    channel: "App Bancaria Ufficiale",
    sender: "Notifica push in-app",
    subject: "Estratto conto trimestrale disponibile",
    message: "Il documento di sintesi e l'estratto conto trimestrale con il riepilogo spese e TAEG sono disponibili nella sezione Documenti dell'app.",
    isScam: false,
    redFlags: [],
    explanation: "Notifica legittima: non contiene link esterni sospetti, non chiede dati sensibili e rimanda alla sezione interna dell'app ufficiale.",
    sdg: 8
  },
  {
    id: "sc-t4",
    level: "teen",
    channel: "E-Commerce Fast Fashion",
    sender: "UltraTrendyShop",
    subject: "Paga solo 19€ oggi (in 4 rate) — Tessuto 100% Eco!",
    message: "Offerta lampo scade tra 02:14! Nessuna informazione sulla composizione dei materiali, penale di 15€ per ogni giorno di ritardo rata nascosta nelle note in piccolo.",
    isScam: true,
    redFlags: ["Dark pattern del timer falso", "Greenwashing senza certificazioni", "Penali BNPL nascoste"],
    explanation: "Combina urgenza artificiale, greenwashing e condizioni BNPL poco trasparenti. Prima di acquistare online verifica sempre costi totali e trasparenza aziendale.",
    sdg: 12
  }
];

export interface TeenBudgetEvent {
  id: string;
  title: string;
  description: string;
  options: {
    id: string;
    label: string;
    costImpact: number; // negative = expense, positive = saving/income
    esgImpact: number; // -10 to +20
    feedback: string;
  }[];
}

export const TEEN_BUDGET_EVENTS: TeenBudgetEvent[] = [
  {
    id: "ev1",
    title: "Imprevisto: lo schermo dello smartphone si crepa",
    description: "Ripararlo in un centro locale costa 90€. Un negozio online ti propone invece un telefono nuovo a 600€ pagabili in 6 rate da 100€.",
    options: [
      {
        id: "repair",
        label: "Riparo lo schermo (90€) usando il fondo emergenze",
        costImpact: -90,
        esgImpact: 15,
        feedback: "Ottima scelta finanziaria ed ecologica (SDG 12)! Riparare riduce i rifiuti elettronici ed evita un debito inutile."
      },
      {
        id: "new-bnpl",
        label: "Compro il modello nuovo a rate (100€ subito + 500€ di debito futuro)",
        costImpact: -220,
        esgImpact: -10,
        feedback: "Attenzione: hai compromesso il budget dei prossimi mesi e aumentato i rifiuti RAEE per un danno riparabile."
      }
    ]
  },
  {
    id: "ev2",
    title: "Bolletta elettrica & scelta fornitore",
    description: "Arriva la bolletta bimestrale. Puoi mantenere la tariffa attuale (95€) oppure passare a un'offerta 100% energia rinnovabile trasparente che, riducendo gli sprechi in standby, ti porta a 75€.",
    options: [
      {
        id: "green-switch",
        label: "Analizzo la scheda di confrontabilità ARERA e passo a 100% rinnovabile (-75€)",
        costImpact: -75,
        esgImpact: 20,
        feedback: "Eccellente! Confrontare le tariffe con criterio riduce la spesa fissa e sostiene la transizione ecologica (SDG 13)."
      },
      {
        id: "ignore",
        label: "Non controllo e pago la tariffa standard (-95€)",
        costImpact: -95,
        esgImpact: 0,
        feedback: "Hai pagato 20€ in più per inerzia. Monitorare le spese fisse è una leva chiave del bilancio personale."
      }
    ]
  },
  {
    id: "ev3",
    title: "Bonus produzione / lavoretto extra di 150€",
    description: "Hai completato un progetto digitale extra e incassi 150€ netti. Come li gestisci?",
    options: [
      {
        id: "split-smart",
        label: "Metto 100€ nel piano di risparmio sostenibile e uso 50€ per una cena con amici",
        costImpact: 100,
        esgImpact: 15,
        feedback: "Equilibrio perfetto! Ti godi il risultato del tuo lavoro rafforzando al tempo stesso il tuo cuscinetto finanziario (SDG 1 e 8)."
      },
      {
        id: "spend-all",
        label: "Spendo subito tutti i 150€ in acquisti d'impulso online",
        costImpact: 0,
        esgImpact: -5,
        feedback: "È il cosiddetto 'lifestyle creep': quando le entrate salgono ma il risparmio resta a zero, non costruisci sicurezza."
      }
    ]
  }
];
