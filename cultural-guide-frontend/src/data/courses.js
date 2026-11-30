// Course catalogue links for exchange students, per host university.
// Official pages checked in November 2026. Neither university publishes a single,
// current catalogue for incoming students, so these are the closest official pages.
// The university referee can post updated links through Announcements.

const tr = (it, en, de) => ({ it, en, de });

const COURSES = {
    CH: {
        university: "FHNW · Olten",
        verified: "2026-11",
        links: [
            {
                label: tr("Business: corsi Virtual Exchange aperti agli studenti in scambio", "Business: Virtual Exchange courses open to incoming students", "Wirtschaft: Virtual-Exchange-Kurse für Incoming-Studierende"),
                url: "https://www.fhnw.ch/en/degree-programmes/business/virtual-exchange",
            },
            {
                label: tr("Engineering: moduli insegnati in inglese", "Engineering: modules taught in English", "Technik: Module auf Englisch"),
                url: "https://www.fhnw.ch/en/degree-programmes/engineering/international/international-track-in-engineering",
            },
            {
                label: tr("Psicologia applicata (Olten): studenti in scambio", "Applied Psychology (Olten): incoming students", "Angewandte Psychologie (Olten): Incoming-Studierende"),
                url: "https://www.fhnw.ch/en/degree-programmes/applied-psychology/international-possibilities/incoming-students",
            },
            {
                label: tr("Tutti i corsi di laurea FHNW", "All FHNW degree programmes", "Alle FHNW-Studiengänge"),
                url: "https://www.fhnw.ch/en/degree-programmes",
            },
        ],
    },
    IT: {
        university: "UNICAM · Camerino",
        verified: "2026-11",
        links: [
            {
                label: tr("Informatica: corsi per studenti Erasmus in entrata", "Computer Science: courses for incoming Erasmus students", "Informatik: Kurse für Erasmus-Incomings"),
                url: "https://computerscience.unicam.it/topics/international",
            },
            {
                label: tr("Orari delle lezioni", "Lesson timetable", "Stundenplan"),
                url: "https://orarilezioni.unicam.it/index.php",
            },
            {
                label: tr("ESSE3: portale studenti (iscrizione ai moduli)", "ESSE3: student portal (module registration)", "ESSE3: Studierendenportal (Moduleinschreibung)"),
                url: "https://didattica.unicam.it/Root.do",
            },
            {
                label: tr("Ufficio Relazioni Internazionali (URI)", "International Relations Office (URI)", "Büro für internationale Beziehungen (URI)"),
                url: "https://segreteriastudenti.unicam.it/ufficio.php?id=54",
            },
            {
                label: tr("Sito UNICAM", "UNICAM website", "UNICAM-Website"),
                url: "https://www.unicam.it",
            },
        ],
    },
};

export function getCourseLinks(country, language = "it") {
    const entry = COURSES[country];
    if (!entry) return null;
    const lang = ["it", "en", "de"].includes(language?.slice(0, 2)) ? language.slice(0, 2) : "en";
    return {
        ...entry,
        links: entry.links.map((link) => ({ label: link.label[lang], url: link.url })),
    };
}
