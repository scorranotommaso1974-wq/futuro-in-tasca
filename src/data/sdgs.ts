export interface SdgGoal {
  number: number;
  title: string;
  shortTitle: string;
  color: string;
  textColor: string;
  financialLink: string;
  superExplanation: string;
  teenExplanation: string;
  civicEducationNote: string;
  unlockSources: string[];
}

export const SDG_GOALS: SdgGoal[] = [
  {
    number: 1,
    title: "Sconfiggere la povertà",
    shortTitle: "Zero Povertà",
    color: "#E5243B",
    textColor: "#FFFFFF",
    financialLink: "Prevenzione del sovraindebitamento e creazione di un fondo di emergenza.",
    superExplanation: "Imparare a mettere da parte un po' di soldi ci aiuta a stare tranquilli quando serve qualcosa di importante.",
    teenExplanation: "L'alfabetizzazione finanziaria e la pianificazione del risparmio riducono la vulnerabilità economica e il rischio di debito insostenibile.",
    civicEducationNote: "Nucleo Costituzione e Cittadinanza Economica: autonomia personale e gestione responsabile delle risorse.",
    unlockSources: ["I 3 Barattoli dei Sogni", "Sfida Busta Paga & 50/30/20", "Tour Scrivania Digitale"]
  },
  {
    number: 4,
    title: "Istruzione di qualità",
    shortTitle: "Istruzione",
    color: "#C5192D",
    textColor: "#FFFFFF",
    financialLink: "Accesso equo e inclusivo alle competenze finanziarie per studenti neurodivergenti e ITE (Target 4.5 e 4.7).",
    superExplanation: "Tutti hanno il diritto di imparare a usare bene i soldi, nel modo più chiaro e sereno per ognuno.",
    teenExplanation: "Target 4.5 e 4.7: eliminare le disparità nell'istruzione e formare cittadini con competenze pratiche per lo sviluppo sostenibile.",
    civicEducationNote: "Universal Design for Learning (UDL) e competenze chiave europee di cittadinanza.",
    unlockSources: ["Tour La Piazza del Quartiere", "Caccia al Resto & Spesa", "Tour La Città dell'Economia"]
  },
  {
    number: 5,
    title: "Parità di genere",
    shortTitle: "Parità di Genere",
    color: "#FF3A21",
    textColor: "#FFFFFF",
    financialLink: "Indipendenza economica, consapevolezza salariale e pari accesso agli strumenti finanziari.",
    superExplanation: "Ragazze e ragazzi possono imparare allo stesso modo a gestire il proprio denaro e realizzare i propri progetti.",
    teenExplanation: "Conoscere busta paga, contratti e investimenti è essenziale per l'autonomia finanziaria e per superare il divario retributivo (gender pay gap).",
    civicEducationNote: "Educazione all'autonomia economica e parità di opportunità nel mondo del lavoro.",
    unlockSources: ["Sfida Busta Paga & 50/30/20", "Tour Scrivania Digitale"]
  },
  {
    number: 8,
    title: "Lavoro dignitoso e crescita economica",
    shortTitle: "Lavoro e Crescita",
    color: "#A21942",
    textColor: "#FFFFFF",
    financialLink: "Target 8.10: accesso consapevole ai servizi bancari, lettura busta paga e imprenditorialità giovanile.",
    superExplanation: "Usare la banca, la carta prepagata e il bancomat in sicurezza ci rende più grandi e indipendenti.",
    teenExplanation: "Target 8.10: rafforzare l'accesso ai servizi finanziari e promuovere l'imprenditorialità innovativa e il lavoro regolare.",
    civicEducationNote: "Raccordo diretto con Economia Aziendale, Diritto e PCTO degli Istituti Tecnici Economici.",
    unlockSources: ["Tour La Piazza del Quartiere", "Tour La Città dell'Economia", "Macchina del Tempo Finanziaria"]
  },
  {
    number: 10,
    title: "Ridurre le disuguaglianze",
    shortTitle: "Meno Disuguaglianze",
    color: "#DD1367",
    textColor: "#FFFFFF",
    financialLink: "Inclusione finanziaria e autonomia decisionale per persone neurodivergenti e fasce giovani.",
    superExplanation: "Con strumenti chiari e accessibili, nessuno resta escluso dalla possibilità di gestire i propri soldi.",
    teenExplanation: "L'inclusione finanziaria e la difesa dalle frodi digitali tutelano i cittadini più esposti e rafforzano l'equità sociale.",
    civicEducationNote: "Inclusione sociale, accessibilità digitale e tutela del consumatore.",
    unlockSources: ["Scudo Sicuro (Super)", "Scam Buster (Teen)", "Caccia al Resto & Spesa"]
  },
  {
    number: 12,
    title: "Consumo e produzione responsabili",
    shortTitle: "Consumo Responsabile",
    color: "#BF8B2E",
    textColor: "#FFFFFF",
    financialLink: "Distinguere bisogni e desideri, evitare sprechi, smascherare il greenwashing e scegliere l'economia circolare.",
    superExplanation: "Prima di comprare chiediamoci: mi serve davvero? Così risparmiamo soldi e rispettiamo la natura!",
    teenExplanation: "Ogni acquisto è un voto economico: confrontare qualità, durata, impatto ambientale e rifiutare il consumo impulsivo da BNPL.",
    civicEducationNote: "Sviluppo sostenibile, lotta allo spreco alimentare ed economia circolare.",
    unlockSources: ["Bisogno o Desiderio?", "Tour Il Supermercato", "Tour La Città dell'Economia"]
  },
  {
    number: 13,
    title: "Lotta contro il cambiamento climatico",
    shortTitle: "Azione per il Clima",
    color: "#3F7E44",
    textColor: "#FFFFFF",
    financialLink: "Finanza verde, investimenti ESG e mobilità sostenibile nella gestione del risparmio.",
    superExplanation: "Scegliere la borsa riutilizzabile, l'autobus e i prodotti locali fa bene al portafoglio e al pianeta.",
    teenExplanation: "La finanza sostenibile orienta i capitali verso energie rinnovabili e imprese responsabili (criteri Environmental, Social, Governance).",
    civicEducationNote: "Transizione ecologica e ruolo della finanza sostenibile nell'Unione Europea.",
    unlockSources: ["Macchina del Tempo Finanziaria", "Tour La Città dell'Economia", "Tour Scrivania Digitale"]
  }
];

export function getSdgByNumber(num: number): SdgGoal | undefined {
  return SDG_GOALS.find((g) => g.number === num);
}
