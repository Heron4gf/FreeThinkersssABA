import React, { useState, useEffect } from "react";
import {
    User,
    MapPin,
    Calendar,
    Sparkles,
    Check,
    Search,
    ArrowLeft,
    ArrowRight,
    Compass,
    GraduationCap
} from "lucide-react";
import { toast } from "sonner";
import { CulturalGuideLogo } from "./CulturalGuideLogo";
import { useTranslation } from "react-i18next";
import { HOME_UNIVERSITIES } from "../data/homeUniversity";
import { SEMESTER_PRESETS, getSemesterRange, stayLength, toDateInput } from "../data/semesters";
import { API_ORIGIN } from "../services/apiUtils";

// Curated Category Definitions
const CATEGORY_ITEMS = [
    {
        id: "artculture",
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: "nature",
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: "eatanddrink",
        image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: "typicalproducts",
        image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: "routes",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: "events",
        image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: "sleep",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: "shopping",
        image: "https://images.unsplash.com/photo-1513094735237-8f2714d57c13?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: "entertainmentleisure",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&auto=format&fit=crop&q=80"
    }
];

export function ProfilePreferences({
    user,
    activeCountry = "CH",
    onSwitchCountry,
    onComplete,
    onBack,
    initialData = null
}) {
    const { t, i18n } = useTranslation();
    const isIt = activeCountry === "IT";

    // Country Theme Tokens: Bordeaux Red for CH vs Emerald Green for IT
    const themeBgBanner = isIt
        ? "bg-gradient-to-r from-emerald-700 via-green-800 to-emerald-900"
        : "bg-gradient-to-r from-red-800 via-rose-900 to-red-950";
    const themeBgBtn = isIt
        ? "bg-gradient-to-r from-emerald-700 to-green-800 hover:from-emerald-800 hover:to-green-900 shadow-emerald-500/20"
        : "bg-gradient-to-r from-red-800 to-rose-900 hover:from-red-900 hover:to-rose-950 shadow-red-500/20";
    const themeBadgeClass = isIt
        ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/80"
        : "bg-red-50 dark:bg-red-950/60 text-red-800 dark:text-red-300 border-red-200 dark:border-red-800/80";
    const themeIconClass = isIt ? "text-emerald-700 dark:text-emerald-400" : "text-red-800 dark:text-red-400";
    const themeNumberBg = isIt ? "bg-emerald-50 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300" : "bg-red-50 dark:bg-red-950/70 text-red-800 dark:text-red-300";
    const themeFocus = isIt ? "focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600" : "focus:ring-2 focus:ring-red-800 focus:border-red-800";
    const themeActiveCard = isIt
        ? "border-emerald-700 dark:border-emerald-500 ring-2 ring-emerald-200 dark:ring-emerald-900/60 bg-emerald-50/20 dark:bg-emerald-950/30"
        : "border-red-800 dark:border-red-500 ring-2 ring-red-200 dark:ring-red-900/60 bg-red-50/20 dark:bg-red-950/30";
    const themeCheckBg = isIt ? "bg-emerald-700 text-white" : "bg-red-800 text-white";
    const themePresetActive = isIt ? "bg-emerald-700 text-white border-emerald-700" : "bg-red-800 text-white border-red-800";
    const themeSummaryBadge = isIt ? "bg-emerald-700 text-white" : "bg-red-800 text-white";

    // 1. Profile: the name comes from registration ("Nome e Cognome"), not asked again
    const [registeredFirst, ...registeredRest] = (user?.name || "").trim().split(/\s+/);
    const [firstName, setFirstName] = useState(initialData?.firstName || registeredFirst || "");
    const [lastName, setLastName] = useState(initialData?.lastName || registeredRest.join(" "));
    const [homeUniversity, setHomeUniversity] = useState(initialData?.homeUniversity || "FHNW");

    // 2. City State
    const defaultCity = isIt ? "Camerino" : "Olten";
    const [selectedCity, setSelectedCity] = useState((initialData?.country === activeCountry && initialData?.municipality) || defaultCity);
    const [citySearch, setCitySearch] = useState("");
    const [cityOptions, setCityOptions] = useState([]);

    // 3. Exchange period (semester-based, no hours: students stay months, not days)
    const fallbackStart = new Date();
    const fallbackEnd = new Date(fallbackStart);
    fallbackEnd.setMonth(fallbackEnd.getMonth() + 5);

    const [startDate, setStartDate] = useState(
        initialData?.startTime ? toDateInput(new Date(initialData.startTime)) : toDateInput(fallbackStart)
    );
    const [endDate, setEndDate] = useState(
        initialData?.endTime ? toDateInput(new Date(initialData.endTime)) : toDateInput(fallbackEnd)
    );
    const [activePreset, setActivePreset] = useState(initialData?.semester || "custom");

    // 4. Categories State
    const [selectedCategories, setSelectedCategories] = useState(
        initialData?.selectedCategories || ["artculture", "nature", "eatanddrink"]
    );

    const [saving, setSaving] = useState(false);

    const stay = stayLength(startDate, endDate);

    // Apply a semester preset; if the calendar for it is unknown, keep the current dates
    const applyPreset = (presetKey) => {
        setActivePreset(presetKey);
        const range = getSemesterRange(presetKey, activeCountry, new Date());
        if (range) {
            setStartDate(toDateInput(range.start));
            setEndDate(toDateInput(range.end));
        }
    };

    // Load initial user data from DB if available
    useEffect(() => {
        const fetchUserData = async () => {
            if (!user) return;
            try {
                const userId = user.id || user.email;
                const res = await fetch(`${API_ORIGIN}/api/eppoiapi/profile-vector/${encodeURIComponent(userId)}`);
                if (res.ok) {
                    const data = await res.json();
                    if (data) {
                        if (data.firstName) setFirstName(data.firstName);
                        if (data.lastName) setLastName(data.lastName);
                        if (data.homeUniversity) setHomeUniversity(data.homeUniversity);
                        if (data.municipality && data.country === activeCountry) setSelectedCity(data.municipality);
                        if (data.selectedCategories?.length) setSelectedCategories(data.selectedCategories);
                        if (data.startTime) setStartDate(toDateInput(new Date(data.startTime)));
                        if (data.endTime) setEndDate(toDateInput(new Date(data.endTime)));
                    }
                }
            } catch (err) {
                console.log("Existing profile vector check:", err);
            }
        };

        fetchUserData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [user]);

    // Load municipalities list for active country
    useEffect(() => {
        const fetchCities = async () => {
            try {
                const query = citySearch.trim() ? `&search=${encodeURIComponent(citySearch.trim())}` : "";
                const res = await fetch(`${API_ORIGIN}/api/EppoiApi/municipalities?country=${activeCountry}${query}`);
                if (res.ok) {
                    const data = await res.json();
                    setCityOptions(data);
                }
            } catch (err) {
                console.warn("Cities list fetch error:", err);
            }
        };

        fetchCities();
    }, [activeCountry, citySearch]);

    const toggleCategory = (categoryId) => {
        setSelectedCategories((prev) =>
            prev.includes(categoryId)
                ? prev.filter((id) => id !== categoryId)
                : [...prev, categoryId]
        );
    };

    const selectAllCategories = () => {
        if (selectedCategories.length === CATEGORY_ITEMS.length) {
            setSelectedCategories([]);
        } else {
            setSelectedCategories(CATEGORY_ITEMS.map((item) => item.id));
        }
    };

    // Handle Form Submit
    const handleSave = async (e) => {
        e.preventDefault();

        if (selectedCategories.length === 0) {
            toast.error(t('profile_err_category'));
            return;
        }

        // Whole days: the stay starts at midnight and ends late on the last day
        const startDateTime = new Date(`${startDate}T00:00:00`);
        const endDateTime = new Date(`${endDate}T23:00:00`);

        if (endDateTime <= startDateTime) {
            toast.error(t('profile_err_dates'));
            return;
        }

        setSaving(true);

        const profileVectorData = {
            userId: (user?.id || user?.email || "guest").toString(),
            firstName: firstName.trim(),
            lastName: lastName.trim(),
            homeUniversity,
            country: activeCountry,
            municipality: selectedCity,
            startTime: startDateTime.toISOString(),
            endTime: endDateTime.toISOString(),
            semester: activePreset,
            selectedCategories: selectedCategories,
        };

        try {
            const response = await fetch(`${API_ORIGIN}/api/EppoiApi/save-profile-vector`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(profileVectorData),
            });

            if (response.ok) {
                toast.success(t('profile_saved', { city: selectedCity }));
                localStorage.setItem("cultural_guide_country", activeCountry);
                localStorage.setItem("cultural_guide_city", selectedCity);
                localStorage.setItem("cultural_guide_preferences", JSON.stringify(profileVectorData));

                if (onComplete) {
                    onComplete({
                        country: activeCountry,
                        municipality: selectedCity,
                        profileVector: profileVectorData,
                    });
                }
            } else {
                throw new Error("Salvataggio fallito sul server.");
            }
        } catch (err) {
            console.warn("Salvando localmente in fallback:", err);
            localStorage.setItem("cultural_guide_country", activeCountry);
            localStorage.setItem("cultural_guide_city", selectedCity);
            localStorage.setItem("cultural_guide_preferences", JSON.stringify(profileVectorData));
            toast.info(t('profile_saved_locally'));

            if (onComplete) {
                onComplete({
                    country: activeCountry,
                    municipality: selectedCity,
                    profileVector: profileVectorData,
                });
            }
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6">

            {/* Top Navigation */}
            <div className="flex items-center justify-between mb-6">
                {onBack && (
                    <button
                        type="button"
                        onClick={onBack}
                        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 font-bold text-xs hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 shadow-xs transition"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        <span>{t('carousel_back_dashboard', 'Torna alla Dashboard')}</span>
                    </button>
                )}

                <div className={`inline-flex items-center gap-3 px-4 py-2 bg-white dark:bg-gray-800 rounded-full shadow-xs border ${themeBadgeClass}`}>
                    <span className="text-xs font-bold">
                        {isIt ? "🇮🇹" : "🇨🇭"} {isIt ? t('country_italy') : t('country_switzerland')} ({isIt ? "UNICAM · Camerino" : "FHNW · Olten"})
                    </span>
                    {onSwitchCountry && (
                        <button
                            type="button"
                            onClick={onSwitchCountry}
                            className={`text-xs font-bold underline ml-1 ${themeIconClass}`}
                        >
                            {t('home_change_destination')}
                        </button>
                    )}
                </div>
            </div>

            {/* Main Container Card */}
            <form onSubmit={handleSave} className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-800 overflow-hidden">

                {/* Card Banner Header */}
                <div className={`p-8 text-white relative ${themeBgBanner}`}>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-wider mb-2">
                                <Sparkles className="w-3.5 h-3.5" />
                                <span>{t('profile_onboarding_title', 'Configurazione Profilo & Preferenze di Viaggio')}</span>
                            </div>
                            <h2 className="text-2xl sm:text-3xl font-black">
                                {t('profile_headline')}
                            </h2>
                            <p className="text-white/80 text-sm mt-1 max-w-xl">
                                {t('profile_onboarding_subtitle', 'Imposta il tuo profilo, la data del tuo soggiorno e seleziona le categorie di interesse.')}
                            </p>
                        </div>

                        <div className="hidden lg:block">
                            <CulturalGuideLogo size="md" showText={false} />
                        </div>
                    </div>
                </div>

                <div className="p-6 sm:p-10 space-y-10">

                    {/* SECTION 1: UNIVERSITÀ DI PROVENIENZA (il nome arriva dalla registrazione) */}
                    <div>
                        <div className="flex items-center gap-2.5 mb-4">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${themeNumberBg}`}>
                                1
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                                <GraduationCap className={`w-5 h-5 ${themeIconClass}`} />
                                <span>{t('profile_home_title')}</span>
                            </h3>
                        </div>

                        <div className="bg-gray-50/70 dark:bg-gray-800/50 p-5 rounded-2xl border border-gray-100 dark:border-gray-800 space-y-4">
                            <p className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                                <User className={`w-4 h-4 ${themeIconClass}`} />
                                {t('profile_signed_in_as', { name: [firstName, lastName].filter(Boolean).join(" ") || user?.email })}
                            </p>
                            <div>
                                <p className="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-2">
                                    {t('profile_home_question')}
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                    {HOME_UNIVERSITIES.map((code) => (
                                        <button
                                            type="button"
                                            key={code}
                                            onClick={() => setHomeUniversity(code)}
                                            aria-pressed={homeUniversity === code}
                                            className={`py-2.5 px-3 rounded-xl text-sm font-bold transition-all border text-left ${
                                                homeUniversity === code
                                                    ? themePresetActive
                                                    : "bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800"
                                            }`}
                                        >
                                            {t(`profile_home_${code.toLowerCase()}`)}
                                        </button>
                                    ))}
                                </div>
                                <p className="mt-2 text-[11px] text-gray-500 dark:text-gray-400">{t('profile_home_hint')}</p>
                            </div>
                        </div>
                    </div>

                    {/* SECTION 2: DESTINAZIONE / COMUNE */}
                    <div>
                        <div className="flex items-center gap-2.5 mb-4">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${themeNumberBg}`}>
                                2
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                                <MapPin className={`w-5 h-5 ${themeIconClass}`} />
                                <span>{t('profile_destination', 'Città di Destinazione')} ({isIt ? t('country_italy', 'Italia') : t('country_switzerland', 'Svizzera')})</span>
                            </h3>
                        </div>

                        <div className="bg-gray-50/70 dark:bg-gray-800/50 p-5 rounded-2xl border border-gray-100 dark:border-gray-800 space-y-4">
                            {/* Search input */}
                            <div className="relative">
                                <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder={t('profile_search_city')}
                                    value={citySearch}
                                    onChange={(e) => setCitySearch(e.target.value)}
                                    className={`w-full pl-10 pr-4 py-2.5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-medium text-gray-900 dark:text-white ${themeFocus} focus:outline-none shadow-xs`}
                                />
                            </div>

                            {/* Popular / Searched City Chips */}
                            <div>
                                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-2.5">
                                    {citySearch ? t('profile_results') : t('profile_suggested')}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {cityOptions.slice(0, 10).map((city) => {
                                        const cleanName = city.legalName.replace(/\s*\(.*?\)\s*/g, "").trim();
                                        const isSelected = selectedCity.toLowerCase() === cleanName.toLowerCase();
                                        const isPartner = cleanName.toLowerCase() === "olten" || cleanName.toLowerCase() === "camerino";

                                        return (
                                            <button
                                                type="button"
                                                key={city.legalName}
                                                onClick={() => setSelectedCity(cleanName)}
                                                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-xs ${
                                                    isSelected
                                                        ? `${themeBgBtn} text-white shadow-md scale-105`
                                                        : "bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-700"
                                                }`}
                                            >
                                                <span>{cleanName}</span>
                                                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                                                    isSelected ? "bg-white/20 text-white" : "bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400"
                                                }`}>
                                                    {city.canton || activeCountry}
                                                </span>
                                                {isPartner && (
                                                    <span className="text-[10px] font-black text-amber-500">
                                                        ★ {t("profile_host_university", "Università")}
                                                    </span>
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Selected City Confirm Pill */}
                            <div className="pt-2 flex items-center justify-between text-xs text-gray-600 dark:text-gray-400 border-t border-gray-200/60 dark:border-gray-800">
                                <span>{t('citySelection_selectCity', 'Destinazione selezionata:')}</span>
                                <span className={`font-bold px-3 py-1 rounded-lg border shadow-xs ${themeBadgeClass}`}>
                                    📍 {selectedCity} ({activeCountry})
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* SECTION 3: PERIODO DI SCAMBIO (SEMESTRE) */}
                    <div>
                        <div className="flex items-center gap-2.5 mb-4">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${themeNumberBg}`}>
                                3
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                                <Calendar className={`w-5 h-5 ${themeIconClass}`} />
                                <span>{t('profile_dates_title', 'Periodo e Date di Viaggio')}</span>
                            </h3>
                        </div>

                        <div className="bg-gray-50/70 dark:bg-gray-800/50 p-5 rounded-2xl border border-gray-100 dark:border-gray-800 space-y-5">

                            {/* Semester presets */}
                            <div>
                                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-2">
                                    {t('profile_quick_duration')}
                                </label>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                    {[...SEMESTER_PRESETS, "custom"].map((key) => (
                                        <button
                                            type="button"
                                            key={key}
                                            onClick={() => (key === "custom" ? setActivePreset("custom") : applyPreset(key))}
                                            className={`py-2 px-3 rounded-xl text-xs font-bold transition-all border ${
                                                activePreset === key
                                                    ? themePresetActive
                                                    : "bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800"
                                            }`}
                                        >
                                            {t(`profile_semester_${key}`)}
                                        </button>
                                    ))}
                                </div>
                                <p className="mt-2 text-[11px] text-gray-500 dark:text-gray-400">
                                    {t('profile_semester_hint')}
                                </p>
                            </div>

                            {/* Arrival and departure dates */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {[
                                    { label: t('profile_start_date', 'Data Inizio'), value: startDate, set: setStartDate, min: undefined },
                                    { label: t('profile_end_date', 'Data Fine'), value: endDate, set: setEndDate, min: startDate },
                                ].map((field) => (
                                    <label key={field.label} className="block bg-white dark:bg-gray-900 p-4 rounded-xl border border-gray-200 dark:border-gray-700 shadow-xs">
                                        <span className="flex items-center gap-2 text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-2">
                                            <Calendar className={`w-4 h-4 ${themeIconClass}`} />
                                            {field.label}
                                        </span>
                                        <input
                                            type="date"
                                            value={field.value}
                                            min={field.min}
                                            onChange={(e) => {
                                                field.set(e.target.value);
                                                setActivePreset("custom");
                                            }}
                                            className={`w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-medium text-gray-900 dark:text-white ${themeFocus} focus:outline-none`}
                                        />
                                    </label>
                                ))}
                            </div>

                            {/* Stay summary */}
                            <div className={`p-3.5 rounded-xl border flex items-center justify-between text-xs font-medium ${themeBadgeClass}`}>
                                <div className="flex items-center gap-2">
                                    <Calendar className={`w-4 h-4 ${themeIconClass}`} />
                                    <span>
                                        <strong>{new Date(startDate).toLocaleDateString(i18n.language, { day: "numeric", month: "long", year: "numeric" })}</strong> → <strong>{new Date(endDate).toLocaleDateString(i18n.language, { day: "numeric", month: "long", year: "numeric" })}</strong>
                                    </span>
                                </div>
                                <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold shadow-xs ${themeSummaryBadge}`}>
                                    {t(`profile_${stay.unit}`, { count: stay.count })}
                                </span>
                            </div>

                        </div>
                    </div>

                    {/* SECTION 4: CATEGORIE DI INTERESSE */}
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2.5">
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${themeNumberBg}`}>
                                    4
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                                    <Compass className={`w-5 h-5 ${themeIconClass}`} />
                                    <span>{t('profile_categories_title', 'I Tuoi Interessi Culturali')}</span>
                                </h3>
                            </div>

                            <button
                                type="button"
                                onClick={selectAllCategories}
                                className={`text-xs font-bold underline ${themeIconClass}`}
                            >
                                {selectedCategories.length === CATEGORY_ITEMS.length ? t('profile_deselect_all') : t('profile_select_all')}
                            </button>
                        </div>

                        {/* Category Cards Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            {CATEGORY_ITEMS.map((item) => {
                                const isSelected = selectedCategories.includes(item.id);

                                return (
                                    <div
                                        key={item.id}
                                        onClick={() => toggleCategory(item.id)}
                                        className={`group relative rounded-2xl overflow-hidden cursor-pointer border-2 transition-all duration-200 flex flex-col justify-between ${
                                            isSelected
                                                ? `${themeActiveCard} shadow-md transform -translate-y-0.5`
                                                : "border-gray-200/80 dark:border-gray-700 bg-white dark:bg-gray-900 hover:border-gray-300 dark:hover:border-gray-600 opacity-80 hover:opacity-100"
                                        }`}
                                    >
                                        {/* Card Thumbnail */}
                                        <div className="relative h-28 overflow-hidden">
                                            <img
                                                src={item.image}
                                                alt=""
                                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                                            {/* Checkbox indicator */}
                                            <div className={`absolute top-2.5 right-2.5 w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                                                isSelected
                                                    ? themeCheckBg
                                                    : "bg-white/80 dark:bg-gray-800/80 text-transparent border border-white dark:border-gray-600"
                                            }`}>
                                                <Check className="w-3.5 h-3.5 stroke-[3]" />
                                            </div>

                                            <div className="absolute bottom-2 left-2.5 right-2.5 text-white">
                                                <h4 className="text-xs font-bold leading-snug line-clamp-1">
                                                    {t(`cat_${item.id}`)}
                                                </h4>
                                            </div>
                                        </div>

                                        {/* Description */}
                                        <div className="p-3 bg-white dark:bg-gray-900">
                                            <p className="text-[11px] text-gray-500 dark:text-gray-400 line-clamp-2">
                                                {t(`cat_${item.id}_desc`)}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Selected counter */}
                        <div className="mt-3 text-right">
                            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                                {t('profile_selected_count', { n: selectedCategories.length, total: CATEGORY_ITEMS.length })}
                            </span>
                        </div>
                    </div>

                    {/* SUBMIT BUTTON */}
                    <div className="pt-6 border-t border-gray-100 dark:border-gray-800">
                        <button
                            type="submit"
                            disabled={saving}
                            className={`w-full py-4 px-6 rounded-2xl font-black text-base text-white flex items-center justify-center gap-3 shadow-lg transition-all duration-200 ${themeBgBtn} ${
                                saving ? "opacity-75 cursor-not-allowed" : "hover:shadow-xl hover:scale-[1.01]"
                            }`}
                        >
                            {saving ? (
                                <span>{t('profile_saving', 'Salvataggio in corso...')}</span>
                            ) : (
                                <>
                                    <span>{t('profile_save_btn', 'Salva Preferenze ed Entra nella Guida')}</span>
                                    <ArrowRight className="w-5 h-5" />
                                </>
                            )}
                        </button>
                    </div>

                </div>

            </form>

        </div>
    );
}

export default ProfilePreferences;
