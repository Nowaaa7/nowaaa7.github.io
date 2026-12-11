import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";

const STORAGE_KEY = "portfolio:lang";

const TRANSLATIONS = {
  fr: {
    cvUrl: "./assets/CV_Noa_Jodry.pdf",
    cvLabel: "CV PDF",
    cvTitle: "CV PDF — Noa Jodry",
    nav: {
      home: "accueil",
      about: "profil",
      projects: "projets",
      brandAria: "Noa Jodry — Retour à l'accueil",
      primaryAria: "Navigation principale",
      sectionsAria: "Sections",
      mobileMenuAria: "Menu de navigation",
      copyEmail: "Copier l'email",
      emailCopied: "Email copié",
      emailCopiedShort: "Email copié !",
      emailCopiedToast: "Email copié",
      langSwitchAria: "Passer le site en anglais",
    },
    about: {
      sectionTitle: "profil",
      photoAlt: "Portrait de Noa Jodry",
      photoFallbackLabel: "photo_noa.jpg",
      photoFallbackHint: "Déposez public/assets/photo_noa.jpg",
      stackAria: "Stack technique",
      bio: [
        [
          { text: "Je" },
          { text: "suis" },
          { text: "Noa", highlight: true },
          { text: "Jodry", highlight: true, trailing: "," },
          { text: "étudiant" },
          { text: "en" },
          { text: "BUT" },
          { text: "Réseaux", highlight: true },
          { text: "&" },
          { text: "Télécommunications", highlight: true, trailing: "." },
        ],
        [
          { text: "Je" },
          { text: "conçois," },
          { text: "sécurise", highlight: true },
          { text: "et" },
          { text: "automatise", highlight: true },
          { text: "des" },
          { text: "infrastructures" },
          { text: "Linux,", highlight: true },
          { text: "réseaux" },
          { text: "et" },
          { text: "virtualisées." },
        ],
        [
          { text: "En" },
          { text: "recherche" },
          { text: "d'une" },
          { text: "alternance", highlight: true },
          { text: "2026–2028", highlight: true },
          { text: "(2" },
          { text: "sem." },
          { text: "école" },
          { text: "/" },
          { text: "2" },
          { text: "sem." },
          { text: "entreprise)." },
        ],
      ],
      categories: {
        networks: "Réseaux & Sécurité",
        systems: "Systèmes & Cloud",
        dev: "Dev & Automatisation",
      },
    },
    projects: {
      sectionTitle: "projets",
      paginationAria: "Pagination projets",
      goToProject: "Aller au projet",
    },
    article: {
      back: "← Retour",
      edit: "Éditer",
      newArticle: "+ Nouvel article",
      readTimeUnit: "min de lecture",
      projectLabel: "PROJET",
      visit: "Visiter",
      otherProjectsAria: "Autres projets",
      prev: "← Précédent",
      next: "Suivant →",
      emptyHint: "Aucun contenu pour le moment.",
    },
    credits: {
      builtBy: "Conçu & développé par",
    },
  },
  en: {
    cvUrl: "./assets/CV_Noa_Jodry_EN.pdf",
    cvLabel: "Resume PDF",
    cvTitle: "Resume PDF — Noa Jodry",
    nav: {
      home: "home",
      about: "profile",
      projects: "projects",
      brandAria: "Noa Jodry — Back to top",
      primaryAria: "Primary navigation",
      sectionsAria: "Sections",
      mobileMenuAria: "Navigation menu",
      copyEmail: "Copy email",
      emailCopied: "Email copied",
      emailCopiedShort: "Email copied!",
      emailCopiedToast: "Email copied",
      langSwitchAria: "Switch site language to French",
    },
    about: {
      sectionTitle: "profile",
      photoAlt: "Portrait of Noa Jodry",
      photoFallbackLabel: "photo_noa.jpg",
      photoFallbackHint: "Add public/assets/photo_noa.jpg",
      stackAria: "Technical stack",
      bio: [
        [
          { text: "I'm" },
          { text: "Noa", highlight: true },
          { text: "Jodry", highlight: true, trailing: "," },
          { text: "a" },
          { text: "Networks", highlight: true },
          { text: "&" },
          { text: "Telecommunications", highlight: true },
          { text: "student" },
          { text: "(BUT)." },
        ],
        [
          { text: "I" },
          { text: "design," },
          { text: "secure", highlight: true },
          { text: "and" },
          { text: "automate", highlight: true },
          { text: "Linux,", highlight: true },
          { text: "networking," },
          { text: "and" },
          { text: "virtualized" },
          { text: "infrastructures." },
        ],
        [
          { text: "Seeking" },
          { text: "a" },
          { text: "2026–2028", highlight: true },
          { text: "apprenticeship", highlight: true },
          { text: "(2" },
          { text: "weeks" },
          { text: "school" },
          { text: "/" },
          { text: "2" },
          { text: "weeks" },
          { text: "company)." },
        ],
      ],
      categories: {
        networks: "Networks & Security",
        systems: "Systems & Cloud",
        dev: "Dev & Automation",
      },
    },
    projects: {
      sectionTitle: "projects",
      paginationAria: "Projects pagination",
      goToProject: "Go to project",
    },
    article: {
      back: "← Back",
      edit: "Edit",
      newArticle: "+ New article",
      readTimeUnit: "min read",
      projectLabel: "PROJECT",
      visit: "Visit",
      otherProjectsAria: "Other projects",
      prev: "← Previous",
      next: "Next →",
      emptyHint: "No content yet.",
    },
    credits: {
      builtBy: "Designed & built by",
    },
  },
};

const LanguageContext = createContext({
  lang: "fr",
  setLang: () => {},
  toggleLang: () => {},
  t: TRANSLATIONS.fr,
});

export const LanguageProvider = ({ children }) => {
  const [lang, setLangState] = useState(() => {
    if (typeof window === "undefined") return "fr";
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === "en" || stored === "fr") return stored;
    } catch {
      // ignore storage errors
    }
    return "fr";
  });

  const setLang = useCallback((nextLang) => {
    const resolved = nextLang === "en" ? "en" : "fr";
    setLangState(resolved);
    try {
      window.localStorage.setItem(STORAGE_KEY, resolved);
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => {
      const next = prev === "fr" ? "en" : "fr";
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
    }
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      toggleLang,
      t: TRANSLATIONS[lang] || TRANSLATIONS.fr,
    }),
    [lang, setLang, toggleLang]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);

export default LanguageContext;
