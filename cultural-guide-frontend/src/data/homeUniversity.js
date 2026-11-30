// The student's home university. It changes which steps and tips they see:
// FHNW students going to Camerino are double-degree students with their own
// paperwork (learning agreement, SEMP grant, exams back at FHNW...).
export const HOME_UNIVERSITIES = ["FHNW", "OTHER"];

export const getHomeUniversity = () => {
    try {
        const prefs = JSON.parse(localStorage.getItem("cultural_guide_preferences") || "null");
        return prefs?.homeUniversity === "FHNW" ? "FHNW" : "OTHER";
    } catch {
        return "OTHER";
    }
};
