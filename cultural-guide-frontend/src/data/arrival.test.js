import { getArrivalGuide, loadDone, saveDone } from "./arrival";

test("every step has text in each language and its prerequisites come first", () => {
    for (const city of ["Camerino", "Olten"]) {
        for (const lang of ["it", "en", "de", "fr"]) {
            for (const home of ["FHNW", "OTHER"]) {
                const { steps } = getArrivalGuide(city, lang, home);
                steps.forEach((step, i) => {
                    expect(step.title).toBeTruthy();
                    expect(step.text).toBeTruthy();
                    for (const need of step.needs) {
                        const at = steps.findIndex((s) => s.id === need);
                        expect(at).toBeGreaterThanOrEqual(0);
                        expect(at).toBeLessThan(i);
                    }
                });
            }
        }
    }
});

test("FHNW students in Camerino get their own steps, notes and tips", () => {
    const fhnw = getArrivalGuide("Camerino", "en", "FHNW");
    const other = getArrivalGuide("Camerino", "en", "OTHER");
    const ids = (g) => g.steps.map((s) => s.id);

    expect(ids(fhnw)).toEqual(expect.arrayContaining(["learning", "semp", "a1", "modules", "exams"]));
    expect(ids(other)).not.toContain("semp");
    expect(ids(other)).toContain("apps"); // useful for everyone
    expect(fhnw.steps.find((s) => s.id === "codice").fhnwNote).toBeTruthy();
    expect(other.steps.find((s) => s.id === "codice").fhnwNote).toBeUndefined();
    expect(fhnw.tips.length).toBeGreaterThan(other.tips.length);
});

test("French falls back to English; unknown city; saved progress", () => {
    expect(getArrivalGuide("Camerino", "fr").steps[0].title).toBe(getArrivalGuide("Camerino", "en").steps[0].title);
    expect(getArrivalGuide("Urbino", "it")).toBeNull();
    saveDone("Camerino", ["codice"]);
    expect(loadDone(" camerino ")).toEqual(["codice"]);
    expect(loadDone("Olten")).toEqual([]);
});
