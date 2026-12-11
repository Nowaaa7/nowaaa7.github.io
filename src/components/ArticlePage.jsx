import React, { useEffect, useState, useMemo } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Button, Glass } from "glisse";
import { useLanguage } from "../context/LanguageContext";
import {
  ARTICLES_EVENT,
  estimateReadTime,
  getArticleIndexLabel,
  loadArticles,
  localizeArticle,
} from "../data/articles";
import { ProjectArtworkIcon } from "./ProjectArtwork";
import ArticleBody from "./ArticleBody";
import Credits from "./Credits";
import "../styles/ArticlePage.css";

const ArticlePage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { lang, toggleLang, t } = useLanguage();
  const [rawArticles, setRawArticles] = useState(() => loadArticles());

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

  const currentIndex = articles.findIndex((a) => a.id === slug);
  const article = currentIndex >= 0 ? articles[currentIndex] : articles[0];
  const resolvedIndex = currentIndex >= 0 ? currentIndex : 0;

  const prevArticle = resolvedIndex > 0 ? articles[resolvedIndex - 1] : null;
  const nextArticle =
    resolvedIndex < articles.length - 1 ? articles[resolvedIndex + 1] : null;

  const goBackToProjects = () => {
    navigate("/");
    setTimeout(() => {
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
    }, 60);
  };

  if (!article) return null;

  const readMinutes = estimateReadTime(article.blocks);

  return (
    <div
      className="article-page"
      style={{ "--article-accent": article.accent || "#3b82f6" }}
    >
      {/* Floating Glisse Liquid Glass action bar */}
      <header className="article-topbar-wrap">
        <div className="article-topbar-inner">
          <Button
            size="md"
            className="article-top-btn"
            onClick={goBackToProjects}
          >
            {t.article.back}
          </Button>

          <div className="article-topbar-actions">
            <Button
              size="md"
              className="article-top-btn"
              onClick={toggleLang}
              aria-label={t.nav.langSwitchAria}
            >
              {lang === "fr" ? "FR / EN" : "EN / FR"}
            </Button>

            {__LOCAL_EDITOR__ ? (
              <>
                <Button
                  size="md"
                  className="article-top-btn"
                  onClick={() => navigate(`/editor/${article.id}`)}
                >
                  {t.article.edit}
                </Button>
                <Button
                  size="md"
                  variant="filled"
                  tint="#3b82f6"
                  className="article-top-btn-primary"
                  onClick={() => navigate("/editor")}
                >
                  {t.article.newArticle}
                </Button>
              </>
            ) : null}
          </div>
        </div>
      </header>

      <main className="article-container">
        {/* Editorial Header */}
        <div className="article-header">
          <div className="article-eyebrow">
            <span className="article-index">
              {getArticleIndexLabel(resolvedIndex)}
            </span>
            <span className="article-dot" aria-hidden="true">·</span>
            <span>{article.date || "2026"}</span>
            <span className="article-dot" aria-hidden="true">·</span>
            <span>{readMinutes} {t.article.readTimeUnit}</span>
          </div>

          <h1 className="article-title">{article.title}</h1>

          {article.summary ? (
            <p className="article-summary">{article.summary}</p>
          ) : null}

          {/* Project identity showcase strip */}
          <Glass
            data-glisse-refraction="off"
            className="article-hero-card"
          >
            <div className="article-hero-glow" aria-hidden="true" />
            <div className="article-hero-artwork">
              <ProjectArtworkIcon type={article.artwork} />
            </div>
            <div className="article-hero-meta">
              <span className="article-hero-label">{t.article.projectLabel}</span>
              <span className="article-hero-domain">{article.subtitle}</span>
            </div>
            {article.externalUrl ? (
              <a
                href={article.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="article-hero-ext"
              >
                {article.externalLabel || t.article.visit} ↗
              </a>
            ) : null}
          </Glass>
        </div>

        {/* Rendered blocks */}
        <ArticleBody blocks={article.blocks} accent={article.accent} />

        {/* Prev / Next navigation */}
        <nav className="article-footer-nav" aria-label={t.article.otherProjectsAria}>
          {prevArticle ? (
            <Link
              to={`/project/${prevArticle.id}`}
              className="article-nav-link"
            >
              <Glass
                interactive
                data-glisse-refraction="off"
                className="article-nav-card"
              >
                <span className="article-nav-dir">{t.article.prev}</span>
                <span className="article-nav-title">{prevArticle.title}</span>
              </Glass>
            </Link>
          ) : (
            <div />
          )}

          {nextArticle ? (
            <Link
              to={`/project/${nextArticle.id}`}
              className="article-nav-link article-nav-next"
            >
              <Glass
                interactive
                data-glisse-refraction="off"
                className="article-nav-card"
              >
                <span className="article-nav-dir">{t.article.next}</span>
                <span className="article-nav-title">{nextArticle.title}</span>
              </Glass>
            </Link>
          ) : null}
        </nav>
      </main>

      <Credits />
    </div>
  );
};

export default ArticlePage;
