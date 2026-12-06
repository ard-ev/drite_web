const SUPPORTED_LANGUAGES = ["sq", "en", "de", "es", "fr", "it"];
const DEFAULT_LANGUAGE = "sq";
const LANGUAGE_STORAGE_KEY = "drite-language";
const TRANSLATED_ATTRIBUTES = ["placeholder", "aria-label", "title"];

let activeDictionary = {};

function detectLanguage() {
    const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (SUPPORTED_LANGUAGES.includes(stored)) return stored;

    const browserLanguages = navigator.languages || [navigator.language || ""];
    for (const entry of browserLanguages) {
        const code = String(entry).slice(0, 2).toLowerCase();
        if (SUPPORTED_LANGUAGES.includes(code)) return code;
    }
    return DEFAULT_LANGUAGE;
}

function t(key) {
    return activeDictionary[key] !== undefined ? activeDictionary[key] : key;
}

function initI18n(translations) {
    const languageSelect = document.querySelector("[data-lang-select]");

    function setLanguage(language) {
        if (!translations[language]) language = DEFAULT_LANGUAGE;
        const dictionary = translations[language];
        activeDictionary = dictionary;

        document.documentElement.lang = language;
        document.querySelectorAll("[data-i18n]").forEach((element) => {
            const value = dictionary[element.dataset.i18n];
            if (value !== undefined) element.textContent = value;
        });

        TRANSLATED_ATTRIBUTES.forEach((attribute) => {
            const dataName = `data-i18n-${attribute}`;
            document.querySelectorAll(`[${dataName}]`).forEach((element) => {
                const value = dictionary[element.getAttribute(dataName)];
                if (value !== undefined) element.setAttribute(attribute, value);
            });
        });

        if (dictionary.docTitle) document.title = dictionary.docTitle;
        const description = document.querySelector('meta[name="description"]');
        if (description && dictionary.docDescription) description.setAttribute("content", dictionary.docDescription);

        if (languageSelect) {
            languageSelect.value = language;
            if (dictionary.languageLabel) languageSelect.setAttribute("aria-label", dictionary.languageLabel);
        }
        localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
        document.dispatchEvent(new CustomEvent("drite:languagechange", { detail: { language } }));
    }

    if (languageSelect) {
        languageSelect.addEventListener("change", (event) => setLanguage(event.target.value));
    }

    setLanguage(detectLanguage());
}
