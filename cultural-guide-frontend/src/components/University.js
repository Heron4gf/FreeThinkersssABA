import React, { useEffect, useState } from "react";
import { ArrowLeft, BookOpen, ExternalLink, Megaphone, Pin, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { countryTheme } from "../theme";
import { getCourseLinks } from "../data/courses";
import {
    createAnnouncement,
    deleteAnnouncement,
    fetchAnnouncements,
    fetchRefereeCountry,
} from "../services/AnnouncementsService";

const EMPTY_FORM = { title: "", body: "", url: "", pinned: false };

// University page: course catalogue links and the referee's announcements.
// The referee of the active country also sees a form to post and delete.
export function University({ activeCountry, onBack }) {
    const { t, i18n } = useTranslation();
    const theme = countryTheme(activeCountry);
    const courses = getCourseLinks(activeCountry, i18n.language);

    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refereeCountry, setRefereeCountry] = useState(null);
    const [form, setForm] = useState(EMPTY_FORM);
    const [posting, setPosting] = useState(false);

    const canPost = refereeCountry === activeCountry;

    useEffect(() => {
        let alive = true;
        setLoading(true);
        Promise.all([fetchAnnouncements(activeCountry), fetchRefereeCountry()]).then(([list, referee]) => {
            if (!alive) return;
            setItems(list);
            setRefereeCountry(referee);
            setLoading(false);
        });
        return () => { alive = false; };
    }, [activeCountry]);

    const explain = (err) => {
        if (err.status === 401) return t("uni_err_session");
        if (err.status === 403) return t("uni_err_forbidden");
        return t("uni_err_generic");
    };

    const submit = async (e) => {
        e.preventDefault();
        if (!form.title.trim() || !form.body.trim()) return;
        setPosting(true);
        try {
            const created = await createAnnouncement({ ...form, country: activeCountry });
            setItems((prev) => [created, ...prev].sort((a, b) => (b.pinned - a.pinned) || (new Date(b.createdAt) - new Date(a.createdAt))));
            setForm(EMPTY_FORM);
            toast.success(t("uni_posted"));
        } catch (err) {
            toast.error(explain(err));
        } finally {
            setPosting(false);
        }
    };

    const remove = async (id) => {
        if (!window.confirm(t("uni_confirm_delete"))) return;
        try {
            await deleteAnnouncement(id);
            setItems((prev) => prev.filter((a) => a.id !== id));
        } catch (err) {
            toast.error(explain(err));
        }
    };

    const input = "w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2";

    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
            <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
            >
                <ArrowLeft className="w-4 h-4" />
                {t("home_back", "Torna alla home")}
            </button>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                {courses?.university || theme.label}
            </h1>
            <p className="mt-2 text-base text-gray-600 dark:text-gray-300">{t("uni_intro")}</p>

            {/* ANNOUNCEMENTS */}
            <section className="mt-8">
                <h2 className="flex items-center gap-3 text-xl font-semibold text-gray-900 dark:text-white">
                    <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${theme.soft}`}>
                        <Megaphone className="w-5 h-5" />
                    </span>
                    {t("uni_announcements")}
                </h2>

                {canPost && (
                    <form onSubmit={submit} className={`mt-4 space-y-3 rounded-2xl border p-5 ${theme.border} bg-white dark:bg-gray-900`}>
                        <p className="text-sm font-semibold text-gray-900 dark:text-white">{t("uni_new_title")}</p>
                        <input className={`${input} ${theme.ring}`} maxLength={200} required placeholder={t("uni_field_title")}
                            value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
                        <textarea className={`${input} ${theme.ring}`} rows={4} maxLength={4000} required placeholder={t("uni_field_body")}
                            value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} />
                        <input className={`${input} ${theme.ring}`} type="url" maxLength={1000} placeholder={t("uni_field_url")}
                            value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} />
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <label className="inline-flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                                <input type="checkbox" checked={form.pinned} onChange={(e) => setForm({ ...form, pinned: e.target.checked })} />
                                {t("uni_field_pinned")}
                            </label>
                            <button type="submit" disabled={posting}
                                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold disabled:opacity-60 ${theme.solid}`}>
                                <Plus className="w-4 h-4" />
                                {t("uni_publish")}
                            </button>
                        </div>
                    </form>
                )}

                {loading ? (
                    <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">{t("uni_loading")}</p>
                ) : items.length === 0 ? (
                    <p className="mt-4 text-base text-gray-600 dark:text-gray-300">{t("uni_none")}</p>
                ) : (
                    <ul className="mt-4 space-y-3">
                        {items.map((a) => (
                            <li key={a.id} className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
                                <div className="flex items-start justify-between gap-3">
                                    <div>
                                        <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900 dark:text-white">
                                            {a.pinned && <Pin className={`w-4 h-4 ${theme.text}`} aria-label={t("uni_pinned")} />}
                                            {a.title}
                                        </h3>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">
                                            {new Date(a.createdAt).toLocaleDateString(i18n.language, { day: "numeric", month: "long", year: "numeric" })}
                                        </p>
                                    </div>
                                    {canPost && (
                                        <button type="button" onClick={() => remove(a.id)} title={t("uni_delete")} aria-label={t("uni_delete")}
                                            className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    )}
                                </div>
                                <p className="mt-2 whitespace-pre-line text-base text-gray-700 dark:text-gray-300">{a.body}</p>
                                {a.url && (
                                    <a href={a.url} target="_blank" rel="noopener noreferrer"
                                        className={`mt-3 inline-flex items-center gap-1.5 text-sm font-medium underline underline-offset-4 ${theme.text}`}>
                                        {t("uni_open_link")}
                                        <ExternalLink className="w-4 h-4" />
                                    </a>
                                )}
                            </li>
                        ))}
                    </ul>
                )}
            </section>

            {/* COURSES */}
            {courses && (
                <section className="mt-10 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 sm:p-6">
                    <h2 className="flex items-center gap-3 text-xl font-semibold text-gray-900 dark:text-white">
                        <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${theme.soft}`}>
                            <BookOpen className="w-5 h-5" />
                        </span>
                        {t("uni_courses")}
                    </h2>
                    <p className="mt-3 text-base text-gray-600 dark:text-gray-300">{t("uni_courses_desc")}</p>
                    <ul className="mt-4 space-y-2">
                        {courses.links.map((link) => (
                            <li key={link.url}>
                                <a href={link.url} target="_blank" rel="noopener noreferrer"
                                    className={`flex items-center justify-between gap-3 rounded-xl border border-gray-200 dark:border-gray-700 px-4 py-3 text-sm font-medium text-gray-800 dark:text-gray-200 transition-colors ${theme.hoverBorder}`}>
                                    {link.label}
                                    <ExternalLink className="w-4 h-4 flex-shrink-0" />
                                </a>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
                        {t("transport_verified", { date: new Date(`${courses.verified}-01`).toLocaleDateString(i18n.language, { month: "long", year: "numeric" }) })}
                    </p>
                </section>
            )}
        </div>
    );
}

export default University;
