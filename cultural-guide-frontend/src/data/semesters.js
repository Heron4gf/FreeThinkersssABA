// Exchange periods for the profile form. Students on exchange pick a semester,
// not a number of days. The dates are approximate: the date inputs below the
// presets let each student adjust them to their own learning agreement.

export const SEMESTER_PRESETS = ["fall", "spring", "year"];

// Formats a Date as "YYYY-MM-DD" in local time (toISOString would shift it to UTC).
export const toDateInput = (date) => {
    const pad = (n) => String(n).padStart(2, "0");
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
};

// Builds a local Date from year, month (1-12) and day.
export const ymd = (year, month, day) => new Date(year, month - 1, day);

/**
 * Next occurrence of a semester at the host university.
 *
 * @param {"fall"|"spring"|"year"} presetKey
 * @param {"CH"|"IT"} country  CH = FHNW Olten, IT = UNICAM Camerino
 * @param {Date} today
 * @returns {{ start: Date, end: Date } | null}  null leaves the dates unchanged
 */
export function getSemesterRange(presetKey, country, today = new Date()) {
    // TODO(human): return the start and end Date of the next fall / spring /
    // full-year exchange period for the given country (use ymd(...) to build dates).
    return null;
}

// Length of the stay, rounded to whole weeks or months, for the summary badge.
export function stayLength(startDate, endDate) {
    const days = Math.max(1, Math.round((new Date(endDate) - new Date(startDate)) / 86400000));
    if (days < 60) {
        return { unit: "weeks", count: Math.max(1, Math.round(days / 7)) };
    }
    return { unit: "months", count: Math.round(days / 30.4) };
}
