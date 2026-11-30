import React, { useEffect, useState } from "react";
import { MessageSquare, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Chatbot } from "./Chatbot";

// Assistant button fixed in the bottom-right corner of every page.
// It opens the chat in a panel, so students keep the page they are reading.
export function FloatingAssistant({ user, activeCountry, onExpand }) {
    const { t } = useTranslation();
    const [open, setOpen] = useState(false);
    const isIt = activeCountry === "IT";
    const accent = isIt ? "bg-emerald-700 hover:bg-emerald-800" : "bg-red-800 hover:bg-red-900";

    // Escape closes the panel
    useEffect(() => {
        if (!open) return;
        const onKey = (e) => e.key === "Escape" && setOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open]);

    return (
        <>
            {open && (
                <div
                    role="dialog"
                    aria-label={t("dashboard_card3_title", "Assistente")}
                    className="fixed z-[60] inset-0 sm:inset-auto sm:bottom-24 sm:right-6 sm:w-[400px] sm:h-[600px] sm:max-h-[calc(100vh-8rem)] sm:rounded-2xl overflow-hidden shadow-2xl border border-gray-200 dark:border-gray-800"
                >
                    <Chatbot
                        compact
                        user={user}
                        onBack={() => setOpen(false)}
                        onExpand={() => {
                            setOpen(false);
                            onExpand();
                        }}
                    />
                </div>
            )}

            <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                title={open ? t("chat_close") : t("chat_open")}
                aria-label={open ? t("chat_close") : t("chat_open")}
                aria-expanded={open}
                className={`fixed z-[60] bottom-6 right-6 h-14 w-14 rounded-full text-white shadow-lg flex items-center justify-center transition-transform hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-offset-2 ${accent} ${open ? "hidden sm:flex" : "flex"}`}
            >
                {open ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6" />}
            </button>
        </>
    );
}

export default FloatingAssistant;
