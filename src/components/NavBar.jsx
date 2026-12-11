import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
} from "react";
import { Toolbar, Menu, Glass } from "glisse";
import { useLanguage } from "../context/LanguageContext";
import "../styles/NavBar.css";

const EMAIL_ADDRESS = "noajodry7@gmail.com";
const GITHUB_URL = "https://github.com/Nowaaa7";

const EmailRoundedIcon = ({ size = 17 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m-.4 4.25-7.07 4.42c-.32.2-.74.2-1.06 0L4.4 8.25c-.25-.16-.4-.43-.4-.72 0-.67.73-1.07 1.3-.72L12 11l6.7-4.19c.57-.35 1.3.05 1.3.72 0 .29-.15.56-.4.72" />
  </svg>
);

const CheckIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const GitHubIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 1.27a11 11 0 00-3.48 21.46c.55.09.73-.28.73-.55v-1.84c-3.03.64-3.67-1.46-3.67-1.46-.55-1.29-1.28-1.65-1.28-1.65-.92-.65.1-.65.1-.65 1.1 0 1.73 1.1 1.73 1.1.92 1.65 2.57 1.2 3.21.92a2 2 0 01.64-1.47c-2.47-.27-5.04-1.19-5.04-5.5 0-1.1.46-2.1 1.2-2.84a3.76 3.76 0 010-2.93s.91-.28 3.11 1.1c1.8-.49 3.7-.49 5.5 0 2.1-1.38 3.02-1.1 3.02-1.1a3.76 3.76 0 010 2.93c.83.74 1.2 1.74 1.2 2.94 0 4.21-2.57 5.13-5.04 5.4.45.37.82.92.82 2.02v3.03c0 .27.1.64.73.55A11 11 0 0012 1.27" />
  </svg>
);

const ResumeIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="8" y1="13" x2="16" y2="13" />
    <line x1="8" y1="17" x2="13" y2="17" />
  </svg>
);

const MenuBarsIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <path
      d="M3 6.25H15M3 11.75H15"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

const SECTION_IDS = ["intro", "about", "projects"];

const NavBar = () => {
  const { lang, toggleLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("intro");
  const [copied, setCopied] = useState(false);
  const [pillRect, setPillRect] = useState({ left: 4, width: 82, ready: false });

  const scrollLockUntilRef = useRef(0);
  const sectionOffsetsRef = useRef([]);
  const docHeightRef = useRef(0);
  const copyTimerRef = useRef(null);
  const tabBarRef = useRef(null);
  const tabRefs = useRef({});

  const navItems = useMemo(
    () => [
      { value: "intro", label: t.nav.home },
      { value: "about", label: t.nav.about },
      { value: "projects", label: t.nav.projects },
    ],
    [t]
  );

  const measureActivePill = useCallback(() => {
    const activeBtn = tabRefs.current[activeSection];
    if (!activeBtn) return;
    setPillRect({
      left: activeBtn.offsetLeft,
      width: activeBtn.offsetWidth,
      ready: true,
    });
  }, [activeSection]);

  useEffect(() => {
    measureActivePill();
    const rafId = requestAnimationFrame(measureActivePill);
    return () => cancelAnimationFrame(rafId);
  }, [measureActivePill, activeSection, lang]);

  useEffect(() => {
    const bar = tabBarRef.current;
    if (!bar) return;
    const ro = new ResizeObserver(measureActivePill);
    ro.observe(bar);
    window.addEventListener("resize", measureActivePill, { passive: true });
    document.fonts?.ready?.then(measureActivePill).catch(() => {});
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measureActivePill);
    };
  }, [measureActivePill]);

  const scrollToSection = useCallback((sectionId) => {
    setActiveSection(sectionId);
    scrollLockUntilRef.current = Date.now() + 750;
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleCopyEmail = useCallback(() => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard
        .writeText(EMAIL_ADDRESS)
        .then(() => {
          setCopied(true);
          if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
          copyTimerRef.current = setTimeout(() => setCopied(false), 2200);
        })
        .catch(() => {
          window.location.href = `mailto:${EMAIL_ADDRESS}`;
        });
    } else {
      window.location.href = `mailto:${EMAIL_ADDRESS}`;
    }
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    let rafId = 0;

    // Cache layout offsets so scroll events never force synchronous reflows
    const measureLayout = () => {
      sectionOffsetsRef.current = SECTION_IDS.map((id) => {
        const el = document.getElementById(id);
        return { id, top: el ? el.offsetTop : 0 };
      });
      docHeightRef.current = document.documentElement.scrollHeight;
    };

    const syncFromScroll = () => {
      rafId = 0;
      const y = window.scrollY;
      const nextScrolled = y > 40;
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));

      if (Date.now() < scrollLockUntilRef.current) return;

      const vh = window.innerHeight;
      if (vh + y >= docHeightRef.current - 80) {
        setActiveSection((prev) => (prev === "projects" ? prev : "projects"));
        return;
      }

      const viewportMid = y + vh * 0.48;
      let current = "intro";
      const offsets = sectionOffsetsRef.current;
      for (let i = 0; i < offsets.length; i++) {
        if (offsets[i].top <= viewportMid) {
          current = offsets[i].id;
        }
      }
      setActiveSection((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(syncFromScroll);
      }
    };

    measureLayout();
    syncFromScroll();

    const resizeObserver = new ResizeObserver(measureLayout);
    resizeObserver.observe(document.documentElement);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measureLayout, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measureLayout);
    };
  }, []);

  const socialToolbarItems = useMemo(
    () => [
      {
        label: copied ? t.nav.emailCopied : `${t.nav.copyEmail} (${EMAIL_ADDRESS})`,
        icon: copied ? <CheckIcon size={16} /> : <EmailRoundedIcon size={17} />,
        onSelect: handleCopyEmail,
      },
      {
        label: "GitHub — Nowaaa7",
        icon: <GitHubIcon size={16} />,
        href: GITHUB_URL,
        target: "_blank",
      },
      {
        label: t.cvTitle,
        icon: <ResumeIcon size={16} />,
        href: t.cvUrl,
        target: "_blank",
      },
      {
        label: t.nav.langSwitchAria,
        icon: (
          <span className="site-nav-lang-switch" aria-hidden="true">
            <span className={lang === "fr" ? "is-active" : ""}>FR</span>
            <span className="site-nav-lang-sep">/</span>
            <span className={lang === "en" ? "is-active" : ""}>EN</span>
          </span>
        ),
        onSelect: toggleLang,
      },
    ],
    [copied, handleCopyEmail, lang, t, toggleLang]
  );

  const mobileMenuItems = useMemo(
    () => [
      ...navItems.map((item) => ({
        label: item.label,
        onSelect: () => scrollToSection(item.value),
      })),
      "separator",
      {
        label: t.nav.copyEmail,
        icon: <EmailRoundedIcon size={16} />,
        onSelect: handleCopyEmail,
      },
      {
        label: "GitHub",
        icon: <GitHubIcon size={15} />,
        onSelect: () => {
          window.open(GITHUB_URL, "_blank", "noopener,noreferrer");
        },
      },
      {
        label: t.cvLabel,
        icon: <ResumeIcon size={16} />,
        onSelect: () => {
          window.open(t.cvUrl, "_blank", "noopener,noreferrer");
        },
      },
      "separator",
      {
        label: lang === "fr" ? "Switch to English (EN)" : "Passer en Français (FR)",
        onSelect: toggleLang,
      },
    ],
    [navItems, scrollToSection, handleCopyEmail, t, lang, toggleLang]
  );

  return (
    <header className="site-nav-wrap">
      {/* Desktop: Brand Initials + LiquidGlass Sliding Pill TabBar + Actions & FR/EN Pill */}
      <div className={`site-nav-desktop ${scrolled ? "is-scrolled" : ""}`}>
        <Toolbar
          className="site-nav-toolbar"
          data-glisse-refraction="off"
          aria-label={t.nav.primaryAria}
          items={[
            <Glass
              key="nav-brand"
              data-glisse-refraction="off"
              role="button"
              tabIndex={0}
              className="site-nav-brand"
              onClick={() => scrollToSection("intro")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  scrollToSection("intro");
                }
              }}
              aria-label={t.nav.brandAria}
              title="Noa Jodry"
            >
              NJ
            </Glass>,
            <nav
              key="nav-tabs"
              ref={tabBarRef}
              className="site-nav-tabbar"
              aria-label={t.nav.sectionsAria}
            >
              {/* Pure CSS Liquid Glass active sliding pill */}
              <div
                className={`nav-liquid-pill ${pillRect.ready ? "is-ready" : ""}`}
                aria-hidden="true"
                style={{
                  width: `${pillRect.width}px`,
                  transform: `translateX(${pillRect.left}px)`,
                }}
              />

              {navItems.map((item) => {
                const isActive = activeSection === item.value;
                return (
                  <button
                    key={item.value}
                    ref={(el) => {
                      tabRefs.current[item.value] = el;
                    }}
                    type="button"
                    className={`site-nav-tab-btn ${isActive ? "is-active" : ""}`}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => scrollToSection(item.value)}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>,
            socialToolbarItems,
          ]}
        />
      </div>

      {/* Mobile: Brand badge + FR/EN switch + Glisse morphing Liquid Glass Menu */}
      <div className={`site-nav-mobile ${scrolled ? "is-scrolled" : ""}`}>
        <Glass
          data-glisse-refraction="off"
          role="button"
          tabIndex={0}
          className="site-nav-brand"
          onClick={() => scrollToSection("intro")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              scrollToSection("intro");
            }
          }}
          aria-label={t.nav.brandAria}
        >
          NJ
        </Glass>
        <div className="site-nav-mobile-right">
          <Glass
            data-glisse-refraction="off"
            role="button"
            tabIndex={0}
            className="site-nav-mobile-lang"
            onClick={toggleLang}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                toggleLang();
              }
            }}
            aria-label={t.nav.langSwitchAria}
          >
            <span className="site-nav-lang-switch">
              <span className={lang === "fr" ? "is-active" : ""}>FR</span>
              <span className="site-nav-lang-sep">/</span>
              <span className={lang === "en" ? "is-active" : ""}>EN</span>
            </span>
          </Glass>
          <Menu
            className="site-nav-mobile-menu"
            aria-label={t.nav.mobileMenuAria}
            align="end"
            icon={<MenuBarsIcon />}
            items={mobileMenuItems}
          />
        </div>
      </div>

      {copied ? (
        <div className="site-nav-toast" role="status" aria-live="polite">
          {t.nav.emailCopiedToast} · {EMAIL_ADDRESS}
        </div>
      ) : null}
    </header>
  );
};

export default NavBar;
