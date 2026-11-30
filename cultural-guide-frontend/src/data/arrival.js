// shortcut: contenuti statici nel frontend, come data/transport.js; spostarli dietro un endpoint
// quando UNICAM / FHNW o gli studenti dovranno aggiornarli senza toccare il codice.
//
// Fonti: interview Sprint 1 (studenti ed ex studenti in scambio a Camerino) e Sprint 2 (International Office FHNW e HSLU),
// guide UNICAM / ERDIS, siti ufficiali linkati sotto. Le procedure legali restano generiche e rimandano
// sempre alla fonte ufficiale (requisito emerso dalle interview con gli International Office).

const LINKS = {
    visaIt: { label: "Visto per l'Italia", url: "https://vistoperitalia.esteri.it" },
    agenzia: { label: "Agenzia delle Entrate", url: "https://www.agenziaentrate.gov.it" },
    erdis: { label: "ERDIS Marche", url: "https://erdis.it" },
    unicamIntl: { label: "UNICAM International", url: "https://international.unicam.it" },
    immigrazione: { label: "Portale Immigrazione", url: "https://www.portaleimmigrazione.it" },
    sem: { label: "SEM", url: "https://www.sem.admin.ch" },
    fhnwHousing: { label: "FHNW Accommodation", url: "https://www.fhnw.ch/en/business/degree-programmes/international/accommodation" },
    fhnwInfo: { label: "FHNW Info Switzerland", url: "https://www.fhnw.ch/en/degree-programmes/international/incoming/info-switzerland" },
    olten: { label: "Stadt Olten", url: "https://www.olten.ch" },
    bag: { label: "BAG / FOPH", url: "https://www.bag.admin.ch" },
};

// Struttura comune a tutte le lingue: ordine, fase, prerequisiti, link. I testi stanno sotto, per lingua.
const CAMERINO_STEPS = [
    { id: "visa", phase: "before", needs: [], links: [LINKS.visaIt] },
    { id: "codice", phase: "before", needs: [], links: [LINKS.agenzia] },
    { id: "housing", phase: "before", needs: [], links: [LINKS.erdis, LINKS.unicamIntl] },
    { id: "health", phase: "before", needs: [], links: [] },
    { id: "enrol", phase: "first", needs: ["codice"], links: [LINKS.unicamIntl] },
    { id: "permit", phase: "first", needs: ["visa"], links: [LINKS.immigrazione] },
    { id: "bus", phase: "first", needs: ["codice", "enrol"], links: [], action: "transport" },
    { id: "canteen", phase: "first", needs: ["codice", "enrol"], links: [LINKS.erdis] },
    { id: "sports", phase: "later", needs: [], links: [] },
];

const CAMERINO_TEXT = {
    it: {
        steps: {
            visa: { title: "Visto di studio (solo fuori UE)", text: "Se non sei cittadino UE o Schengen ti serve un visto per studio (tipo D) dall'ambasciata o dal consolato italiano. Inizia presto: un visto in ritardo può farti perdere la scadenza per ritirare le chiavi dell'alloggio." },
            codice: { title: "Codice fiscale", text: "Quasi tutto dipende da questo codice: iscrizione, abbonamento bus gratuito, mensa. Puoi chiederlo al consolato italiano prima di partire o a un ufficio dell'Agenzia delle Entrate. Chiedi all'International Office UNICAM se possono aiutarti.", bring: ["Passaporto o carta d'identità"] },
            housing: { title: "Alloggio e ritiro chiavi", text: "Residenze e mensa sono gestite da ERDIS Marche. Chiedi in anticipo quando e dove ritirare le chiavi e se serve un certificato medico: alcuni studenti lo hanno dovuto presentare per la residenza." },
            health: { title: "Copertura sanitaria", text: "Studenti UE e svizzeri: porta la tessera europea di assicurazione malattia (TEAM / EHIC). Gli altri chiedano all'International Office se serve un'assicurazione privata o l'iscrizione al Servizio sanitario nazionale." },
            enrol: { title: "Iscrizione e numero di matricola", text: "Completa l'iscrizione con l'International Office o la segreteria studenti. Ricevi la matricola e il certificato di iscrizione, che serve per l'abbonamento bus.", bring: ["Codice fiscale", "Passaporto o carta d'identità", "Lettera di accettazione"] },
            permit: { title: "Permesso di soggiorno (fuori UE, oltre 90 giorni)", text: "Entro 8 giorni lavorativi dall'arrivo richiedi il permesso di soggiorno con il kit disponibile negli uffici postali abilitati (Sportello Amico). Conserva la ricevuta: dimostra che hai fatto domanda." },
            bus: { title: "Abbonamento bus gratuito", text: "Con codice fiscale e certificato di iscrizione attivi la tessera UNICAMMOBILITÀ alla biglietteria Contram. Tutti i passi sono nella guida ai trasporti." },
            canteen: { title: "Accesso alla mensa", text: "La mensa centrale ERDIS è a Colle Paradiso. Per le tariffe studenti servono codice fiscale e iscrizione. Nei festivi gli orari cambiano: controllali prima di andare." },
            sports: { title: "Centro sportivo", text: "Per iscriverti serve un certificato medico sportivo (non agonistico). Gli studenti l'hanno scoperto solo arrivati: procuratelo con calma." },
        },
        tips: [
            "Gli uffici chiudono per alcune settimane ad agosto: non lasciare nulla all'ultimo momento.",
            "Le richieste online possono restare senza risposta a lungo: quando puoi, vai di persona.",
            "Alcuni uffici rispondono solo in italiano: tieni pronta un'app di traduzione.",
        ],
    },
    en: {
        steps: {
            visa: { title: "Study visa (non-EU only)", text: "If you are not an EU or Schengen citizen you need a study visa (type D) from the Italian embassy or consulate. Start early: a late visa can make you miss the deadline to collect your room keys." },
            codice: { title: "Tax code (codice fiscale)", text: "Almost everything depends on it: enrolment, the free bus pass, the canteen. You can request it from the Italian consulate before you leave or at an Agenzia delle Entrate office. Ask the UNICAM International Office whether they can help.", bring: ["Passport or ID card"] },
            housing: { title: "Housing and key collection", text: "Residences and the canteen are run by ERDIS Marche. Ask in advance when and where to collect the keys and whether a medical certificate is needed: some students had to show one for the residence." },
            health: { title: "Health cover", text: "EU and Swiss students: bring your European Health Insurance Card (EHIC). Everyone else should ask the International Office whether you need private insurance or registration with the Italian health service (SSN)." },
            enrol: { title: "Enrolment and student number", text: "Complete your enrolment with the International Office or the student office. You get your student number (matricola) and the enrolment certificate you need for the bus pass.", bring: ["Tax code", "Passport or ID card", "Acceptance letter"] },
            permit: { title: "Residence permit (non-EU, over 90 days)", text: "Within 8 working days of arrival, apply for the residence permit (permesso di soggiorno) with the kit from an authorised post office (Sportello Amico). Keep the receipt: it proves you applied." },
            bus: { title: "Free bus pass", text: "With your tax code and enrolment certificate you activate the UNICAMMOBILITÀ card at the Contram ticket office. All the steps are in the transport guide." },
            canteen: { title: "Canteen access", text: "The main ERDIS canteen is at Colle Paradiso. Student prices need your tax code and enrolment. Opening hours change on public holidays: check before you go." },
            sports: { title: "Sports centre", text: "To join you need a sports medical certificate (certificato medico sportivo non agonistico). Students found out only after arriving: get it without rushing." },
        },
        tips: [
            "Offices close for a few weeks in August: do not leave anything to the last minute.",
            "Online requests can stay unanswered for a long time: go in person when you can.",
            "Some offices answer only in Italian: keep a translation app ready.",
        ],
    },
    de: {
        steps: {
            visa: { title: "Studienvisum (nur Nicht-EU)", text: "Wenn du nicht aus der EU oder dem Schengen-Raum kommst, brauchst du ein Studienvisum (Typ D) von der italienischen Botschaft oder dem Konsulat. Fang früh an: Ein verspätetes Visum kann dazu führen, dass du die Frist für die Schlüsselübergabe verpasst." },
            codice: { title: "Steuernummer (codice fiscale)", text: "Fast alles hängt davon ab: Einschreibung, Gratis-Busabo, Mensa. Du kannst sie vor der Abreise beim italienischen Konsulat oder bei einem Büro der Agenzia delle Entrate beantragen. Frag das UNICAM International Office, ob es dir helfen kann.", bring: ["Pass oder Identitätskarte"] },
            housing: { title: "Wohnen und Schlüsselübergabe", text: "Wohnheime und Mensa betreibt ERDIS Marche. Frag vorher, wann und wo du die Schlüssel abholst und ob ein Arztzeugnis nötig ist: Einige Studierende mussten eines für das Wohnheim vorlegen." },
            health: { title: "Krankenversicherung", text: "Studierende aus der EU und der Schweiz: Nimm die Europäische Krankenversicherungskarte (EHIC) mit. Alle anderen fragen das International Office, ob sie eine private Versicherung oder die Anmeldung beim italienischen Gesundheitsdienst (SSN) brauchen." },
            enrol: { title: "Einschreibung und Matrikelnummer", text: "Schliess die Einschreibung beim International Office oder im Studierendensekretariat ab. Du erhältst die Matrikelnummer (matricola) und die Immatrikulationsbestätigung, die du für das Busabo brauchst.", bring: ["Steuernummer", "Pass oder Identitätskarte", "Zulassungsschreiben"] },
            permit: { title: "Aufenthaltsbewilligung (Nicht-EU, über 90 Tage)", text: "Beantrage innerhalb von 8 Arbeitstagen nach der Ankunft die Aufenthaltsbewilligung (permesso di soggiorno) mit dem Formularset aus einer berechtigten Poststelle (Sportello Amico). Bewahre die Quittung auf: Sie beweist, dass du den Antrag gestellt hast." },
            bus: { title: "Gratis-Busabo", text: "Mit Steuernummer und Immatrikulationsbestätigung aktivierst du die UNICAMMOBILITÀ-Karte am Contram-Schalter. Alle Schritte stehen im Verkehrs-Guide." },
            canteen: { title: "Zugang zur Mensa", text: "Die ERDIS-Hauptmensa ist in Colle Paradiso. Für Studierendenpreise brauchst du Steuernummer und Einschreibung. An Feiertagen ändern sich die Öffnungszeiten: prüfe sie vorher." },
            sports: { title: "Sportzentrum", text: "Für die Anmeldung brauchst du ein sportärztliches Zeugnis (certificato medico sportivo non agonistico). Studierende haben das erst vor Ort erfahren: besorg es dir in Ruhe." },
        },
        tips: [
            "Im August schliessen die Büros für einige Wochen: lass nichts auf den letzten Moment.",
            "Online-Anfragen bleiben oft lange unbeantwortet: geh wenn möglich persönlich hin.",
            "Manche Büros antworten nur auf Italienisch: halte eine Übersetzungs-App bereit.",
        ],
    },
};

const OLTEN_STEPS = [
    { id: "visa", phase: "before", needs: [], links: [LINKS.sem] },
    { id: "housing", phase: "before", needs: [], links: [LINKS.fhnwHousing] },
    { id: "register", phase: "first", needs: [], links: [LINKS.olten, LINKS.fhnwInfo] },
    { id: "insurance", phase: "first", needs: ["register"], links: [LINKS.bag] },
    { id: "transport", phase: "first", needs: [], links: [], action: "transport" },
];

const OLTEN_TEXT = {
    it: {
        steps: {
            visa: { title: "Visto (solo fuori UE/AELS)", text: "Se non sei cittadino UE o AELS controlla sul sito della Segreteria di Stato della migrazione se ti serve un visto e richiedilo per tempo." },
            housing: { title: "Cerca casa presto", text: "Trovare casa in Svizzera è difficile e caro. L'Accommodation Office della FHNW aiuta gli studenti in scambio e a Olten ci sono poche stanze a prezzi accessibili: chiedi subito." },
            register: { title: "Registrati in comune entro 14 giorni", text: "Annunciati all'ufficio controllo abitanti (Einwohnerkontrolle) del comune dove vivi entro 14 giorni dall'arrivo. Riceverai il permesso di soggiorno." },
            insurance: { title: "Assicurazione malattia", text: "In Svizzera è obbligatoria entro 3 mesi dall'arrivo. Gli studenti UE con tessera europea (EHIC) possono chiedere l'esonero al cantone." },
            transport: { title: "Treni e bus", text: "Trasporti e account della scuola vengono spiegati solo nella prima settimana: guarda prima la guida ai trasporti." },
        },
        tips: ["Alla FHNW non c'è una settimana di introduzione: molte informazioni pratiche arrivano solo dopo l'inizio."],
    },
    en: {
        steps: {
            visa: { title: "Visa (non-EU/EFTA only)", text: "If you are not an EU or EFTA citizen, check on the State Secretariat for Migration website whether you need a visa and apply in good time." },
            housing: { title: "Look for housing early", text: "Housing in Switzerland is hard to find and expensive. The FHNW Accommodation Office helps exchange students, and Olten has only a few affordable rooms: ask right away." },
            register: { title: "Register with the municipality within 14 days", text: "Register at the residents' office (Einwohnerkontrolle) of the town where you live within 14 days of arrival. You will receive your residence permit." },
            insurance: { title: "Health insurance", text: "It is compulsory in Switzerland within 3 months of arrival. EU students with a European Health Insurance Card (EHIC) can ask the canton for an exemption." },
            transport: { title: "Trains and buses", text: "Transport and school accounts are explained only in the first week: read the transport guide first." },
        },
        tips: ["FHNW has no introduction week: a lot of practical information arrives only after the start."],
    },
    de: {
        steps: {
            visa: { title: "Visum (nur Nicht-EU/EFTA)", text: "Wenn du nicht aus der EU oder EFTA kommst, prüfe auf der Website des Staatssekretariats für Migration, ob du ein Visum brauchst, und beantrage es rechtzeitig." },
            housing: { title: "Früh eine Wohnung suchen", text: "Wohnen in der Schweiz ist schwierig und teuer. Das Accommodation Office der FHNW hilft Austauschstudierenden, und in Olten gibt es nur wenige günstige Zimmer: frag sofort." },
            register: { title: "Innerhalb von 14 Tagen anmelden", text: "Melde dich innerhalb von 14 Tagen nach der Ankunft bei der Einwohnerkontrolle deines Wohnorts an. Du erhältst deine Aufenthaltsbewilligung." },
            insurance: { title: "Krankenversicherung", text: "In der Schweiz ist sie innerhalb von 3 Monaten nach der Ankunft obligatorisch. EU-Studierende mit Europäischer Krankenversicherungskarte (EHIC) können beim Kanton eine Befreiung beantragen." },
            transport: { title: "Züge und Busse", text: "Verkehr und Schul-Accounts werden erst in der ersten Woche erklärt: lies zuerst den Verkehrs-Guide." },
        },
        tips: ["An der FHNW gibt es keine Einführungswoche: Viele praktische Infos kommen erst nach dem Start."],
    },
};

// Studenti FHNW (double degree) a Camerino. Fonte: guida studenti FHNW "Stay at Università di Camerino"
// (v1.00, 2023), link ricontrollati a novembre 2026. Ruoli al posto dei nomi: i referenti cambiano ogni anno.
const FHNW_LINKS = {
    semp: { label: "Movetia (SEMP)", url: "https://www.movetia.ch/en/programmes/international/swiss-programme-for-erasmus/higher-education/mobility" },
    a1: { label: "EAK / CSC (A1)", url: "https://www.eak.admin.ch" },
    esse3: { label: "ESSE3 (UNICAM)", url: "https://didattica.unicam.it/Root.do" },
    timetable: { label: "Orari lezioni UNICAM", url: "https://orarilezioni.unicam.it/index.php" },
    csCourses: { label: "Computer Science UNICAM", url: "http://didattica.cs.unicam.it/doku.php?id=didattica:mscs" },
    contram: { label: "Contram UNICAM", url: "https://www.contram.it/index.php/unicam-mobilita-2/" },
    telegram: { label: "Telegram", url: "https://telegram.org/" },
};

// Passi in più nella checklist di Camerino. only: "FHNW" = solo per chi arriva dalla FHNW;
// after = id del passo dopo cui inserirlo.
const CAMERINO_EXTRA_STEPS = [
    { id: "learning", phase: "before", needs: [], links: [FHNW_LINKS.csCourses, FHNW_LINKS.timetable], only: "FHNW", after: "health" },
    { id: "semp", phase: "before", needs: [], links: [FHNW_LINKS.semp], only: "FHNW", after: "learning" },
    { id: "a1", phase: "before", needs: [], links: [FHNW_LINKS.a1], only: "FHNW", after: "semp" },
    { id: "apps", phase: "first", needs: [], links: [FHNW_LINKS.contram, FHNW_LINKS.telegram], after: "canteen" },
    { id: "modules", phase: "first", needs: ["enrol"], links: [FHNW_LINKS.esse3, FHNW_LINKS.timetable], only: "FHNW", after: "apps" },
    { id: "exams", phase: "later", needs: [], links: [], only: "FHNW", after: "modules" },
];

const CAMERINO_EXTRA_TEXT = {
    it: {
        steps: {
            learning: { title: "Learning Agreement con la FHNW", text: "Prima di partire comunica alla FHNW i moduli che vuoi seguire. Puoi cambiarli dopo, rimandando il documento: conviene seguire le prime lezioni di tutti i moduli che ti interessano e poi decidere." },
            semp: { title: "Borsa SEMP", text: "Puoi chiedere un contributo dello Swiss-European Mobility Programme. La domanda passa dall'amministrazione double degree della FHNW, che ti manda il modulo e lo controlla con l'agenzia." },
            a1: { title: "Certificato A1 (se lavori per la tua azienda)", text: "Se studi part-time e continui a lavorare per la tua azienda durante il soggiorno, ti serve il certificato A1 per la sicurezza sociale. Senza, rischi problemi." },
            apps: { title: "Scarica le app utili", text: "Contram Mobilità (orari bus), Telegram (lo usano studenti e alcuni professori), YOUNICAM (info sulle lezioni) e Cashless Laundry (lavanderia delle residenze Mattei)." },
            modules: { title: "Iscriviti ai moduli", text: "Con la matricola registrati ai moduli sul portale ESSE3. Le lezioni di Informatica sono al Polo Carla Lodovici, edificio A (aule Ab1 e Lb1), in presenza e su Webex. Chiedi ai professori quando iniziano: non tutti seguono il calendario ufficiale." },
            exams: { title: "Esami", text: "I voti vanno da 18 (sufficiente, circa un 4 svizzero) a 30 (circa un 6). Di solito puoi scegliere tra più date e ripetere un esame non superato. Se segui il semestre autunnale puoi scrivere gli esami alla FHNW a gennaio/febbraio: accordati con la FHNW e con ogni professore UNICAM." },
        },
        fhnwNotes: {
            codice: "Dalla FHNW: vai all'Agenzia delle Entrate di Camerino (l'ufficio è un po' nascosto, a volte serve appuntamento). Ti danno subito una copia del codice; la tessera arriva dopo settimane. Ordine: codice fiscale → iscrizione UNICAM → tessera mensa.",
            housing: "Dalla FHNW: l'alloggio lo assegna ERDIS Marche; Mattei 1 e 2 sono vicino alla mensa grande e ospitano molti studenti internazionali. All'arrivo porta il certificato medico svizzero e un documento d'identità. L'alloggio si paga dopo il soggiorno, con istruzioni via email.",
            enrol: "Dalla FHNW: la segreteria studenti è vicino al Dipartimento di Informatica; non serve appuntamento, ma controlla gli orari. Ricevi email UNICAM e matricola.",
            canteen: "Si paga con la tessera ERDIS: niente carte di credito, contanti solo con l'importo esatto (menù completo circa 5,50 € nel 2022/23). La ricarica si fa di persona all'ufficio ERDIS sotto la mensa vicino a Mattei.",
            sports: "Per la palestra del CUS serve una visita da un medico locale (circa 40 €): il certificato svizzero non vale. Gli studenti UNICAM hanno un piccolo sconto.",
        },
        fhnwTips: [
            "Le ricette svizzere non valgono in Italia: porta abbastanza farmaci o falle convertire in ospedale (senza appuntamento).",
            "Chiedi al tutor UNICAM per gli studenti svizzeri la data del welcome day.",
            "Tutto è sparso: l'auto aiuta, ma si vive bene anche senza. Adattatori per le prese in un negozietto di elettronica vicino al kebab Da Safi.",
        ],
    },
    en: {
        steps: {
            learning: { title: "Learning Agreement with FHNW", text: "Before you leave, tell FHNW which modules you plan to take. You can change them later by sending the document again: attend the first lessons of every module you are interested in, then decide." },
            semp: { title: "SEMP grant", text: "You can apply for a Swiss-European Mobility Programme grant. The application goes through FHNW's double-degree administration, which sends you the form and checks it with the agency." },
            a1: { title: "A1 certificate (if you work for your company)", text: "If you study part-time and keep working for your company during the stay, you need the A1 social security certificate. Without it you can run into trouble." },
            apps: { title: "Install the useful apps", text: "Contram Mobilità (bus times), Telegram (students and some professors use it), YOUNICAM (lesson info) and Cashless Laundry (the laundry in the Mattei residences)." },
            modules: { title: "Register for your modules", text: "With your student number, register for modules on the ESSE3 portal. Computer Science classes are at Polo Carla Lodovici, building A (rooms Ab1 and Lb1), on site and on Webex. Ask professors when they start: not all of them follow the official calendar." },
            exams: { title: "Exams", text: "Grades go from 18 (pass, about a Swiss 4) to 30 (about a Swiss 6). You can usually choose between several dates and retake a failed exam. If you attend the autumn semester you can write the exams at FHNW in January/February: agree on it with FHNW and with each UNICAM professor." },
        },
        fhnwNotes: {
            codice: "From FHNW: go to the Agenzia delle Entrate office in Camerino (it is a bit hidden; you may need an appointment). You get a copy of the code right away; the card arrives weeks later. Order: tax code → UNICAM registration → canteen card.",
            housing: "From FHNW: ERDIS Marche assigns the rooms; Mattei 1 and 2 are next to the large canteen and host many international students. Bring your Swiss medical certificate and an ID when you arrive. You pay for the room after the stay, following instructions sent by email.",
            enrol: "From FHNW: the student office is near the Computer Science department; no appointment needed, but check the opening hours. You get your UNICAM email and student number.",
            canteen: "You pay with the ERDIS card: no credit cards, and cash only with the exact amount (full menu about €5.50 in 2022/23). Top it up in person at the ERDIS office below the canteen near Mattei.",
            sports: "The CUS gym needs a check-up by a local doctor (about €40): Swiss certificates are not accepted. UNICAM students get a small discount.",
        },
        fhnwTips: [
            "Swiss prescriptions are not valid in Italy: bring enough medication or have the prescription converted at the hospital (no appointment).",
            "Ask the UNICAM tutor for Swiss students when the welcome day is.",
            "Everything is spread out: a car helps, but you can manage without one. Plug adapters: a small electrical shop next to Da Safi kebab.",
        ],
    },
    de: {
        steps: {
            learning: { title: "Learning Agreement mit der FHNW", text: "Teile der FHNW vor der Abreise mit, welche Module du besuchen willst. Du kannst sie später ändern, indem du das Dokument nochmals schickst: Besuch die ersten Lektionen aller interessanten Module und entscheide dann." },
            semp: { title: "SEMP-Stipendium", text: "Du kannst einen Beitrag des Swiss-European Mobility Programme beantragen. Der Antrag läuft über die Double-Degree-Administration der FHNW, die dir das Formular schickt und es mit der Agentur prüft." },
            a1: { title: "A1-Bescheinigung (wenn du für deine Firma arbeitest)", text: "Wenn du Teilzeit studierst und während des Aufenthalts weiter für deine Firma arbeitest, brauchst du die A1-Bescheinigung für die Sozialversicherung. Ohne sie kann es Probleme geben." },
            apps: { title: "Nützliche Apps installieren", text: "Contram Mobilità (Busfahrpläne), Telegram (nutzen Studierende und einige Dozierende), YOUNICAM (Infos zu Lektionen) und Cashless Laundry (Waschküche der Mattei-Wohnheime)." },
            modules: { title: "Für Module einschreiben", text: "Mit der Matrikelnummer schreibst du dich im ESSE3-Portal für Module ein. Informatik findet im Polo Carla Lodovici, Gebäude A (Räume Ab1 und Lb1) statt, vor Ort und über Webex. Frag die Dozierenden, wann sie beginnen: Nicht alle halten sich an den offiziellen Kalender." },
            exams: { title: "Prüfungen", text: "Die Noten gehen von 18 (bestanden, etwa eine Schweizer 4) bis 30 (etwa eine 6). Meist kannst du zwischen mehreren Terminen wählen und eine nicht bestandene Prüfung wiederholen. Im Herbstsemester kannst du die Prüfungen im Januar/Februar an der FHNW schreiben: Sprich das mit der FHNW und jeder UNICAM-Lehrperson ab." },
        },
        fhnwNotes: {
            codice: "Von der FHNW: Geh zur Agenzia delle Entrate in Camerino (etwas versteckt, eventuell mit Termin). Du bekommst sofort eine Kopie des Codes, die Karte kommt erst nach Wochen. Reihenfolge: Steuernummer → UNICAM-Einschreibung → Mensakarte.",
            housing: "Von der FHNW: Die Zimmer vergibt ERDIS Marche; Mattei 1 und 2 liegen neben der grossen Mensa und haben viele internationale Studierende. Bring bei der Ankunft dein Schweizer Arztzeugnis und einen Ausweis mit. Bezahlt wird nach dem Aufenthalt, mit Anweisungen per E-Mail.",
            enrol: "Von der FHNW: Das Studierendensekretariat ist beim Informatik-Departement; kein Termin nötig, aber prüf die Öffnungszeiten. Du erhältst UNICAM-E-Mail und Matrikelnummer.",
            canteen: "Bezahlt wird mit der ERDIS-Karte: keine Kreditkarten, Bargeld nur passend (volles Menü etwa 5.50 € in 2022/23). Aufladen nur persönlich im ERDIS-Büro unter der Mensa bei Mattei.",
            sports: "Für das CUS-Fitnesscenter brauchst du eine Untersuchung bei einem lokalen Arzt (etwa 40 €): Schweizer Zeugnisse gelten nicht. UNICAM-Studierende erhalten einen kleinen Rabatt.",
        },
        fhnwTips: [
            "Schweizer Rezepte gelten in Italien nicht: Nimm genug Medikamente mit oder lass das Rezept im Spital umschreiben (ohne Termin).",
            "Frag die UNICAM-Tutorin oder den Tutor für Schweizer Studierende nach dem Datum des Welcome Day.",
            "Alles ist verstreut: Ein Auto hilft, es geht aber auch ohne. Steckeradapter: kleiner Elektroladen neben dem Kebab Da Safi.",
        ],
    },
};

const GUIDES = {
    camerino: { steps: CAMERINO_STEPS, text: CAMERINO_TEXT, extra: { steps: CAMERINO_EXTRA_STEPS, text: CAMERINO_EXTRA_TEXT }, verified: "2026-11", validated: false, draft: false },
    olten: { steps: OLTEN_STEPS, text: OLTEN_TEXT, verified: "2026-11", validated: false, draft: true },
};

// Inserts each extra step right after the step named in its "after" field
function withExtraSteps(steps, extra) {
    const out = [...steps];
    for (const step of extra) {
        const at = out.findIndex((s) => s.id === step.after);
        out.splice(at < 0 ? out.length : at + 1, 0, step);
    }
    return out;
}

// Checklist per città, lingua e università di provenienza ("FHNW" o "OTHER"), oppure null se la città non è coperta.
// Dalla FHNW: passi in più (only: "FHNW"), una nota in più su alcuni passi (fhnwNote) e consigli dalla guida studenti FHNW.
export function getArrivalGuide(city, lang, home = "OTHER") {
    const guide = GUIDES[(city || "").trim().toLowerCase()];
    if (!guide) return null;
    const code = (lang || "en").slice(0, 2);
    const text = guide.text[code] || guide.text.en;
    const extraText = guide.extra && (guide.extra.text[code] || guide.extra.text.en);
    const fromFhnw = home === "FHNW";

    const steps = (guide.extra ? withExtraSteps(guide.steps, guide.extra.steps) : guide.steps)
        .filter((s) => !s.only || s.only === home)
        .map((s) => ({
            ...s,
            ...text.steps[s.id],
            ...(extraText?.steps[s.id] || {}),
            fhnwNote: fromFhnw ? extraText?.fhnwNotes?.[s.id] : undefined,
        }));

    return {
        steps,
        tips: fromFhnw && extraText ? [...extraText.fhnwTips, ...text.tips] : text.tips,
        verified: guide.verified,
        validated: guide.validated,
        draft: guide.draft,
    };
}

// shortcut: avanzamento salvato solo nel browser; spostarlo nel profilo utente sul backend se serve tra dispositivi.
const key = (city) => `arrival_done_${(city || "").trim().toLowerCase()}`;

export function loadDone(city) {
    try {
        return JSON.parse(localStorage.getItem(key(city))) || [];
    } catch {
        return [];
    }
}

export function saveDone(city, ids) {
    try {
        localStorage.setItem(key(city), JSON.stringify(ids));
    } catch {
        // storage bloccato (navigazione privata): la checklist funziona lo stesso per questa visita
    }
}
