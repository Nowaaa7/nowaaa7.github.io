import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Glass } from "glisse";
import { useLanguage } from "../context/LanguageContext";
import "../styles/Projects.css";
import FadeInSection from "./FadeInSection";
import { ProjectArtworkIcon } from "./ProjectArtwork";
import PixelDitherWave from "./PixelDitherWave";
import TechIcon from "./TechIcon";
import {
  ARTICLES_EVENT,
  getArticleIndexLabel,
  loadArticles,
  localizeArticle,
} from "../data/articles";

const scrollToMobileCard = (track, index) => {
  const card = track?.children[index];
  if (!track || !card) return;

  const trackRect = track.getBoundingClientRect();
  const cardRect = card.getBoundingClientRect();
  const centeredLeft =
    track.scrollLeft +
    cardRect.left -
    trackRect.left -
    (track.clientWidth - cardRect.width) / 2;

  track.scrollTo({ left: centeredLeft, behavior: "smooth" });
};

const ProjectCard = React.memo(({ project, indexLabel, onWaveChange }) => {
  const navigate = useNavigate();
  const cardRef = useRef(null);
  const [waveOrigin, setWaveOrigin] = useState(null);

  const handleClick = (e) => {
    // Allow modified clicks (open in new tab/window) to behave natively
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    if (waveOrigin) return;

    const rect = cardRef.current?.getBoundingClientRect();
    const isKeyboard = e.clientX === 0 && e.clientY === 0;
    const x = rect
      ? isKeyboard
        ? rect.width * 0.5
        : e.clientX - rect.left
      : 180;
    const y = rect
      ? isKeyboard
        ? rect.height * 0.5
        : e.clientY - rect.top
      : 130;

    onWaveChange?.(true);
    setWaveOrigin({ x, y, key: Date.now() });
  };

  const handleWaveComplete = useCallback(() => {
    onWaveChange?.(false);
    setWaveOrigin(null);
    navigate(`/project/${project.id}`);
  }, [navigate, onWaveChange, project.id]);

  return (
    <Link
      ref={cardRef}
      to={`/project/${project.id}`}
      onClick={handleClick}
      className={`project-card-link ${waveOrigin ? "is-dither-active" : ""}`}
      style={{
        "--accent-color": project.accent || "#3b82f6",
        "--accent-rgb": project.accentRgb || "59, 130, 246",
      }}
    >
      <Glass interactive data-glisse-refraction="off" className="metal-project-card">
        <div className="card-ambient-glow" aria-hidden="true" />

        {/* Minimal top index with subtle accent dot */}
        <div className="card-top-meta">
          <span className="card-index-wrap">
            <span className="card-accent-dot" aria-hidden="true" />
            <span className="card-index">{indexLabel}</span>
          </span>
          <span className="card-open-hint" aria-hidden="true">↗</span>
        </div>

        {/* Artwork */}
        <div className="card-artwork-container">
          <ProjectArtworkIcon type={project.artwork} />
        </div>

        {/* Concise Bottom Info (title + 2-line max summary + subtle colored tech tags) */}
        <div className="card-bottom-info">
          <h3 className="card-project-title">{project.title}</h3>
          {project.summary ? (
            <p className="card-project-desc">{project.summary}</p>
          ) : (
            <span className="card-project-subtitle">{project.subtitle}</span>
          )}
          {Array.isArray(project.tags) && project.tags.length > 0 ? (
            <div className="card-tags-row">
              {project.tags.map((tag) => (
                <span key={tag} className="card-tag-chip">
                  <TechIcon
                    name={tag}
                    fallbackColor={project.accent || "#3b82f6"}
                    size={12}
                  />
                  <span>{tag}</span>
                </span>
              ))}
            </div>
          ) : null}
        </div>

        {/* Bayer 4x4 Pixel Dither Wave on click */}
        {waveOrigin ? (
          <PixelDitherWave
            key={waveOrigin.key}
            origin={waveOrigin}
            accent={project.accent || "#3b82f6"}
            duration={520}
            onComplete={handleWaveComplete}
          />
        ) : null}
      </Glass>
    </Link>
  );
});

const Projects = () => {
  const { lang, t } = useLanguage();
  const sectionRef = useRef(null);
  const [rawArticles, setRawArticles] = useState(() => loadArticles());
  const [inView, setInView] = useState(false);
  const [waveActive, setWaveActive] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(max-width: 768px)").matches : false
  );

  const [activeMobileIndex, setActiveMobileIndex] = useState(0);
  const mobileTrackRef = useRef(null);
  const touchActiveRef = useRef(false);

  // Live-sync projects in local editor mode only
  useEffect(() => {
    if (!__LOCAL_EDITOR__) return;
    const sync = () => setRawArticles(loadArticles());
    window.addEventListener(ARTICLES_EVENT, sync);
    return () => {
      window.removeEventListener(ARTICLES_EVENT, sync);
    };
  }, []);

  const articles = useMemo(
    () => rawArticles.map((item) => localizeArticle(item, lang)),
    [rawArticles, lang]
  );

  const marqueeCopies = articles.length >= 5 ? 2 : 3;
  const marqueeShift = marqueeCopies === 2 ? "-50%" : "calc(-100% / 3)";

  const marqueeCards = useMemo(() => {
    const indexed = articles.map((item, idx) => ({
      project: item,
      indexLabel: getArticleIndexLabel(idx),
    }));
    return marqueeCopies === 2
      ? [...indexed, ...indexed]
      : [...indexed, ...indexed, ...indexed];
  }, [articles, marqueeCopies]);

  // Mount only the active layout (desktop marquee OR mobile slider)
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const onChange = (e) => setIsMobile(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Pause marquee animation when #projects is offscreen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "160px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isMobile || !inView || waveActive || articles.length <= 1) return;
    const track = mobileTrackRef.current;
    if (!track) return;

    const timer = setInterval(() => {
      if (touchActiveRef.current) return;

      const nextIndex = (activeMobileIndex + 1) % articles.length;
      scrollToMobileCard(track, nextIndex);
      setActiveMobileIndex(nextIndex);
    }, 4500);

    return () => clearInterval(timer);
  }, [activeMobileIndex, isMobile, inView, waveActive, articles.length]);

  const handleMobileScroll = (e) => {
    const track = e.target;
    const cardEl = track.children[0];
    if (!cardEl) return;
    const cardWidth = cardEl.offsetWidth + 16;
    const index = Math.round(track.scrollLeft / cardWidth);
    if (index >= 0 && index < articles.length && index !== activeMobileIndex) {
      setActiveMobileIndex(index);
    }
  };

  const goToCard = (index) => {
    const track = mobileTrackRef.current;
    if (!track) return;
    scrollToMobileCard(track, index);
    setActiveMobileIndex(index);
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={`${inView ? "is-in-view" : ""} ${waveActive ? "is-wave-active" : ""}`.trim()}
    >
      <div className="projects-ambient-backdrop" aria-hidden="true" />

      <div className="projects-inner">
        <FadeInSection>
          <div className="section-header">
            <span className="section-title">
              <span className="title-slash">/</span> {t.projects.sectionTitle}
            </span>
          </div>
        </FadeInSection>
      </div>

      {/* Desktop: Continuous Infinite Marquee (pauses automatically when offscreen) */}
      {!isMobile ? (
        <div className="cards-marquee-desktop">
          <div className="cards-marquee-wrapper">
            <div className="cards-marquee-mask">
              <div
                className="cards-marquee-track"
                style={{ "--marquee-shift": marqueeShift }}
              >
                {marqueeCards.map(({ project, indexLabel }, index) => (
                  <ProjectCard
                    key={`desktop-${project.id}-${index}`}
                    project={project}
                    indexLabel={indexLabel}
                    onWaveChange={setWaveActive}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Mobile: 1 Card Centered with Snap Scroll & Dots */
        <div className="cards-slider-mobile">
          <div
            className="cards-mobile-track"
            ref={mobileTrackRef}
            onScroll={handleMobileScroll}
            onTouchStart={() => {
              touchActiveRef.current = true;
            }}
            onTouchEnd={() => {
              setTimeout(() => {
                touchActiveRef.current = false;
              }, 2200);
            }}
          >
            {articles.map((project, idx) => (
              <div
                key={`mobile-${project.id}`}
                className={`cards-mobile-snap-item ${idx === activeMobileIndex ? "is-active" : ""}`}
              >
                <ProjectCard
                  project={project}
                  indexLabel={getArticleIndexLabel(idx)}
                  onWaveChange={setWaveActive}
                />
              </div>
            ))}
          </div>

          <div className="cards-mobile-dots" aria-label={t.projects.paginationAria}>
            {articles.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                className={`cards-mobile-dot ${idx === activeMobileIndex ? "active" : ""}`}
                onClick={() => goToCard(idx)}
                aria-label={`${t.projects.goToProject} ${p.title}`}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
