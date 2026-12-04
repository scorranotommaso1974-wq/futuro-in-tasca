export type HotspotKind = "info" | "quiz" | "sdg" | "portal";

export interface HotspotQuiz {
  question: string;
  options: {
    id: string;
    label: string;
    isCorrect: boolean;
    feedback: string;
  }[];
}

export interface TourHotspot {
  id: string;
  x: number; // percent 0..100
  y: number; // percent 0..100
  label: string;
  kind: HotspotKind;
  title: string;
  body: string;
  tip?: string;
  sdgs: number[];
  quiz?: HotspotQuiz;
  targetSceneId?: string;
}

export interface TourScene {
  id: string;
  track: "super" | "teen";
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  avatarIntro: string;
  hotspots: TourHotspot[];
}

export const SUPER_TOUR_SCENES: TourScene[] = [
  {
    id: "super-piazza",
    track: "super",
    title: "La Piazza del Quartiere",
    subtitle: "Tocca i cerchi colorati sull'immagine per scoprire come usare i soldi vicino a casa.",
    image: "/images/tours/tour-super-piazza.svg",
    imageAlt:
      "Illustrazione della Piazza del Quartiere con la bottega alimentare a sinistra, la banca con lo sportello bancomat al centro, la libreria a destra e la fermata dell'autobus con la raccolta differenziata in basso a destra.",
    avatarIntro:
      "Benvenuto nella Piazza del Quartiere! Tocca i punti luminosi uno alla volta, senza fretta. Puoi anche entrare dentro il Supermercato!",
    hotspots: [
      {
        id: "sp-bottega",
        x: 16,
        y: 56,
        label: "Bottega",
        kind: "portal",
        title: "Entra nel Supermercato e nella Bottega",
        body: "Qui compriamo il cibo per tutti i giorni: frutta, pane, verdura. Prima di entrare è utile avere una lista semplice e sapere quanti Euro abbiamo in tasca.",
        tip: "Guarda sempre il cartellino del prezzo prima di mettere un prodotto nel carrello.",
        sdgs: [4, 12],
        targetSceneId: "super-supermercato"
      },
      {
        id: "sp-bancomat",
        x: 49,
        y: 52,
        label: "Bancomat",
        kind: "quiz",
        title: "Lo Sportello Bancomat (ATM)",
        body: "Con la carta e un codice segreto di 4 o 5 numeri chiamato PIN puoi prelevare contanti. Il PIN è personale come la chiave di casa: va tenuto segreto!",
        sdgs: [8, 10],
        quiz: {
          question: "Sei al bancomat e uno sconosciuto guarda la tastiera. Cosa fai?",
          options: [
            {
              id: "a",
              label: "Copro la tastiera con la mano o chiedo aiuto a un adulto di fiducia",
              isCorrect: true,
              feedback: "Bravissimo! Coprire la tastiera protegge il tuo PIN e i tuoi soldi."
            },
            {
              id: "b",
              label: "Gli dico il mio codice ad alta voce per fare prima",
              isCorrect: false,
              feedback: "Attenzione: il PIN non si dice mai agli sconosciuti. Riprova, ci sei quasi!"
            }
          ]
        }
      },
      {
        id: "sp-libreria",
        x: 75,
        y: 50,
        label: "Libreria",
        kind: "quiz",
        title: "La Vetrina della Libreria e dei Giochi",
        body: "Le vetrine sono belle e ci fanno venire voglia di comprare subito. Fermarsi 10 secondi e respirare ci aiuta a capire se è un bisogno oppure un desiderio.",
        sdgs: [12],
        quiz: {
          question: "Vedi un gioco nuovo da 25€, ma hai solo 10€ nel portafoglio. Cosa puoi fare?",
          options: [
            {
              id: "a",
              label: "Lo metto tra i miei obiettivi e inizio a risparmiare nel salvadanaio",
              isCorrect: true,
              feedback: "Ottima scelta! Risparmiare un po' alla volta rende il traguardo ancora più bello."
            },
            {
              id: "b",
              label: "Spendo tutti i 10€ in una cosa che non mi piace solo per comprare qualcosa",
              isCorrect: false,
              feedback: "Così resti senza soldi e senza il gioco che volevi! Meglio conservare i 10€."
            }
          ]
        }
      },
      {
        id: "sp-panchina",
        x: 30,
        y: 78,
        label: "Zaino",
        kind: "info",
        title: "Lo Zaino e la Paghetta Settimanale",
        body: "Quando ricevi una piccola paghetta (per esempio 5€ o 10€), puoi dividerla in tre parti: un po' per le spese di oggi, un po' per risparmiare e un po' per un gesto gentile o condiviso.",
        tip: "Tenere le monete in un portafoglio con cerniera ti aiuta a non perderle.",
        sdgs: [1, 4]
      },
      {
        id: "sp-bus",
        x: 84,
        y: 76,
        label: "Bus & Riciclo",
        kind: "sdg",
        title: "Autobus e Raccolta Differenziata",
        body: "Prendere l'autobus, usare la borraccia invece di comprare bottigliette ogni giorno e differenziare i rifiuti fa risparmiare soldi e protegge il pianeta!",
        tip: "Agenda 2030: una borraccia usata a scuola può farti risparmiare oltre 100€ in un anno.",
        sdgs: [12, 13]
      }
    ]
  },
  {
    id: "super-supermercato",
    track: "super",
    title: "Il Supermercato",
    subtitle: "Esplora i reparti: confronta i prezzi, riconosci le offerte trappola e controlla il resto.",
    image: "/images/tours/tour-super-supermercato.svg",
    imageAlt:
      "Interno di un supermercato con frutta e verdura a sinistra, scaffale snack e cartello offerta -50% al centro, cassa con pos contactless e borsa verde riutilizzabile a destra.",
    avatarIntro:
      "Siamo entrati nel Supermercato! Qui alleniamo lo sguardo sui prezzi, sui bisogni veri e sul momento del pagamento alla cassa.",
    hotspots: [
      {
        id: "sm-frutta",
        x: 18,
        y: 52,
        label: "Frutta",
        kind: "sdg",
        title: "Frutta e Verdura di Stagione",
        body: "Scegliere frutta di stagione e comprare solo la quantità che mangeremo davvero evita lo spreco di cibo e ci fa spendere meno.",
        tip: "Controlla sempre il prezzo al chilo (al kg) per confrontare due confezioni.",
        sdgs: [12, 13]
      },
      {
        id: "sm-offerte",
        x: 56,
        y: 49,
        label: "Offerta -50%",
        kind: "quiz",
        title: "Attenzione ai Cartelli -50%!",
        body: "I colori accesi e le scritte grandi come '-50% OGGI!' servono ad attirare la nostra attenzione. Ma uno sconto conviene solo se quell'oggetto ci serve davvero.",
        sdgs: [12],
        quiz: {
          question: "Vedi 4 pacchi di merendine in offerta, ma non sono sulla tua lista della spesa. Conviene comprarli?",
          options: [
            {
              id: "a",
              label: "No: se non mi servono, spendo soldi in più invece di risparmiare",
              isCorrect: true,
              feedback: "Esatto! Comprare ciò che non serve non è mai un vero risparmio."
            },
            {
              id: "b",
              label: "Sì, tutto ciò che è scontato va preso subito",
              isCorrect: false,
              feedback: "Ricorda: il vero risparmio è tenere i soldi per quello che ti serve davvero!"
            }
          ]
        }
      },
      {
        id: "sm-cassa",
        x: 86,
        y: 48,
        label: "Cassa & Resto",
        kind: "quiz",
        title: "Pagare alla Cassa e Controllare lo Scontrino",
        body: "Alla cassa puoi pagare in contanti oppure avvicinando la carta prepagata (contactless). Ricorda di controllare il totale sul display e il resto con calma.",
        sdgs: [4, 8],
        quiz: {
          question: "La spesa costa 7€ e paghi con una banconota da 10€. Quanto resto devi ricevere?",
          options: [
            {
              id: "a",
              label: "3€",
              isCorrect: true,
              feedback: "Perfetto! 10€ meno 7€ fa esattamente 3€ di resto."
            },
            {
              id: "b",
              label: "5€",
              isCorrect: false,
              feedback: "Contiamo insieme: da 7 per arrivare a 10 mancano 3 (8, 9, 10). Riprova!"
            }
          ]
        }
      },
      {
        id: "sm-borsa",
        x: 76,
        y: 79,
        label: "Borsa Eco & Esci",
        kind: "portal",
        title: "Borsa Riutilizzabile — Torna in Piazza",
        body: "Portare da casa una borsa di tela fa risparmiare il costo del sacchetto e riduce la plastica nell'ambiente. Pronto a tornare in Piazza?",
        sdgs: [12, 13],
        targetSceneId: "super-piazza"
      }
    ]
  }
];

export const TEEN_TOUR_SCENES: TourScene[] = [
  {
    id: "teen-citta",
    track: "teen",
    title: "La Città dell'Economia",
    subtitle: "Esplora banca digitale, startup ESG, e-commerce e mobilità condivisa con occhi da studente ITE.",
    image: "/images/tours/tour-teen-citta.svg",
    imageAlt:
      "Illustrazione della Città dell'Economia con la banca Fintech a sinistra, la Green Startup Hub con pannelli solari al centro, l'E-Commerce Store a destra e il bike sharing in primo piano.",
    avatarIntro:
      "Benvenuto nella Città dell'Economia! Qui ogni edificio racchiude un concetto chiave del percorso ITE (AFM, SIA, RIM) collegato all'Agenda 2030.",
    hotspots: [
      {
        id: "tc-fintech",
        x: 16,
        y: 44,
        label: "Fintech & TAEG",
        kind: "quiz",
        title: "Banca Digitale, Conto Corrente e TAEG",
        body: "Quando valuti un conto giovani o un finanziamento, non fermarti al TAN (tasso nominale): controlla sempre il TAEG (Tasso Annuo Effettivo Globale), che include spese di istruttoria, incasso rata e commissioni.",
        sdgs: [4, 8],
        quiz: {
          question: "Quale indicatore esprime il costo reale e complessivo di un prestito su base annua?",
          options: [
            {
              id: "a",
              label: "Il TAEG (Tasso Annuo Effettivo Globale)",
              isCorrect: true,
              feedback: "Corretto! Il TAEG consente di confrontare in modo trasparente offerte bancarie diverse."
            },
            {
              id: "b",
              label: "Solo il TAN senza commissioni",
              isCorrect: false,
              feedback: "Il TAN non include le spese accessorie: per il costo totale guarda sempre il TAEG."
            }
          ]
        }
      },
      {
        id: "tc-startup",
        x: 49,
        y: 42,
        label: "Startup ESG",
        kind: "quiz",
        title: "Green Startup Hub & Finanza Sostenibile (ESG)",
        body: "Le imprese moderne vengono valutate non solo sul profitto, ma anche sui criteri ESG: Environmental (ambiente), Social (lavoratori e comunità) e Governance (trasparenza etica). La finanza sostenibile premia modelli circolari.",
        sdgs: [8, 12, 13],
        quiz: {
          question: "Un'azienda dichiara di essere '100% green' in pubblicità senza dati verificabili né bilancio di sostenibilità. Come si chiama questa pratica?",
          options: [
            {
              id: "a",
              label: "Greenwashing",
              isCorrect: true,
              feedback: "Esatto! Saper riconoscere il greenwashing è fondamentale per consumatori e investitori responsabili."
            },
            {
              id: "b",
              label: "Economia circolare certificata",
              isCorrect: false,
              feedback: "Senza metriche trasparenti e verificabili si tratta di greenwashing, non di economia circolare."
            }
          ]
        }
      },
      {
        id: "tc-ecommerce",
        x: 82,
        y: 48,
        label: "0% TAEG & BNPL",
        kind: "quiz",
        title: "E-Commerce e trappola 'Compra Ora, Paga Dopo' (BNPL)",
        body: "Dividere una spesa in 3 rate a tasso zero sembra innocuo, ma accumulare più micro-rate contemporaneamente altera la percezione del budget e, in caso di ritardo, genera penali e segnalazioni creditizie.",
        sdgs: [1, 12],
        quiz: {
          question: "Qual è il rischio principale nell'usare il BNPL (3 rate) per più acquisti ogni mese?",
          options: [
            {
              id: "a",
              label: "Perdere il controllo delle uscite future e ritrovarsi in sovraindebitamento",
              isCorrect: true,
              feedback: "Ottima analisi! Il frazionamento riduce il 'dolore del pagamento' e spinge a spendere oltre le proprie entrate."
            },
            {
              id: "b",
              label: "Aumentare automaticamente il proprio rendimento bancario",
              isCorrect: false,
              feedback: "Al contrario: impegna i redditi futuri e aumenta il rischio di scoperti o penali."
            }
          ]
        }
      },
      {
        id: "tc-bike",
        x: 66,
        y: 80,
        label: "Sharing Economy",
        kind: "sdg",
        title: "Costo Totale di Possesso (TCO) vs Sharing",
        body: "In economia aziendale e personale conviene calcolare il TCO (Total Cost of Ownership): un mezzo proprio non costa solo l'acquisto, ma assicurazione, manutenzione, carburante e svalutazione. Lo sharing può abbattere costi ed emissioni.",
        sdgs: [12, 13]
      },
      {
        id: "tc-portal",
        x: 34,
        y: 74,
        label: "Vai alla Scrivania",
        kind: "portal",
        title: "Entra nella Scrivania Digitale",
        body: "Passiamo alla scrivania operativa: analizziamo insieme una busta paga, il grafico dell'interesse composto e un tentativo reale di phishing bancario.",
        sdgs: [4, 8],
        targetSceneId: "teen-ufficio"
      }
    ]
  },
  {
    id: "teen-ufficio",
    track: "teen",
    title: "La Scrivania Digitale",
    subtitle: "Dalla busta paga alla sicurezza contro il phishing, fino alla crescita del risparmio sostenibile.",
    image: "/images/tours/tour-teen-ufficio.svg",
    imageAlt:
      "Scrivania digitale con smartphone che mostra un avviso SMS sospetto e carta a sinistra, laptop con grafico budget e interesse composto al centro, quaderno ESG e barattolo di monete a destra.",
    avatarIntro:
      "Ecco la tua Scrivania Digitale! Clicca su smartphone, laptop e quaderno ESG per scoprire i dettagli pratici che userai nella vita adulta.",
    hotspots: [
      {
        id: "tu-phishing",
        x: 15,
        y: 72,
        label: "SMS & Phishing",
        kind: "quiz",
        title: "Smishing Bancario e Sicurezza Carte",
        body: "Le banche non chiedono MAI di inserire PIN, OTP o credenziali cliccando su un link urgente via SMS. L'urgenza artificiale ('Conto bloccato entro 2 ore!') è il segnale numero uno di ingegneria sociale.",
        sdgs: [10],
        quiz: {
          question: "Ricevi un SMS apparentemente dalla tua banca: 'Carta sospesa, clicca qui per sbloccarla'. Come agisci?",
          options: [
            {
              id: "a",
              label: "Non clicco il link e controllo direttamente dall'app ufficiale della banca",
              isCorrect: true,
              feedback: "Perfetto! Accedere sempre dall'app ufficiale neutralizza il 99% dei tentativi di smishing."
            },
            {
              id: "b",
              label: "Apro il link e inserisco il codice OTP per verificare",
              isCorrect: false,
              feedback: "Mai condividere un codice OTP su link ricevuti via SMS: daresti accesso immediato al conto."
            }
          ]
        }
      },
      {
        id: "tu-laptop",
        x: 51,
        y: 52,
        label: "Busta Paga & 50/30/20",
        kind: "quiz",
        title: "Dal Lordo al Netto & Regola 50/30/20",
        body: "In busta paga la Retribuzione Lorda subisce le trattenute previdenziali (INPS) e fiscali (IRPEF) prima di diventare Netto in tasca. Sul netto mensile la regola 50/30/20 suggerisce: 50% bisogni essenziali, 30% desideri, 20% risparmio e investimenti.",
        sdgs: [1, 5, 8],
        quiz: {
          question: "Con uno stipendio netto di 1.500€ al mese, quanto destineresti al risparmio seguendo la regola 50/30/20?",
          options: [
            {
              id: "a",
              label: "300€ al mese (il 20%)",
              isCorrect: true,
              feedback: "Esatto! 20% di 1.500€ corrisponde a 300€ al mese: 3.600€ l'anno senza contare eventuali rendimenti."
            },
            {
              id: "b",
              label: "750€ al mese",
              isCorrect: false,
              feedback: "750€ è il 50% (la quota pensata per le spese essenziali come affitto, spesa e trasporti)."
            }
          ]
        }
      },
      {
        id: "tu-esg",
        x: 78,
        y: 74,
        label: "ESG & Risparmio",
        kind: "sdg",
        title: "Interesse Composto e Investimento Responsabile",
        body: "Investire presto piccole cifre in strumenti diversificati (es. ETF sostenibili o fondi pensione) attiva l'interesse composto: gli interessi maturati generano a loro volta nuovi interessi, proteggendo il capitale dall'inflazione.",
        tip: "Prova subito il simulatore 'Macchina del Tempo Finanziaria' per vedere le curve di crescita su 20 anni!",
        sdgs: [1, 13]
      },
      {
        id: "tu-portal",
        x: 20,
        y: 23,
        label: "Torna in Città",
        kind: "portal",
        title: "Torna alla Città dell'Economia",
        body: "Hai controllato la lavagna degli obiettivi! Vuoi rientrare nella piazza principale della Città dell'Economia per rivedere gli altri edifici?",
        sdgs: [4, 12],
        targetSceneId: "teen-citta"
      }
    ]
  }
];
