import React, { useState, useRef, useEffect } from "react";
import { useLanguage } from "../context/LanguageContext";

const DEFAULT_GITHUB = "https://github.com/Nowaaa7";
const DEFAULT_EMAIL = "noajodry7@gmail.com";

const GitHubSvg = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 1.27a11 11 0 00-3.48 21.46c.55.09.73-.28.73-.55v-1.84c-3.03.64-3.67-1.46-3.67-1.46-.55-1.29-1.28-1.65-1.28-1.65-.92-.65.1-.65.1-.65 1.1 0 1.73 1.1 1.73 1.1.92 1.65 2.57 1.2 3.21.92a2 2 0 01.64-1.47c-2.47-.27-5.04-1.19-5.04-5.5 0-1.1.46-2.1 1.2-2.84a3.76 3.76 0 010-2.93s.91-.28 3.11 1.1c1.8-.49 3.7-.49 5.5 0 2.1-1.38 3.02-1.1 3.02-1.1a3.76 3.76 0 010 2.93c.83.74 1.2 1.74 1.2 2.94 0 4.21-2.57 5.13-5.04 5.4.45.37.82.92.82 2.02v3.03c0 .27.1.64.73.55A11 11 0 0012 1.27" />
  </svg>
);

const MailSvg = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const CheckSvg = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const CvSvg = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="8" y1="13" x2="16" y2="13" />
    <line x1="8" y1="17" x2="13" y2="17" />
  </svg>
);

const ExternalLinks = ({
  githubLink = DEFAULT_GITHUB,
  email = DEFAULT_EMAIL,
  cvLink,
  openLink,
}) => {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  const resolvedCvLink = cvLink || t.cvUrl;

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyEmail = () => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard
        .writeText(email)
        .then(() => {
          setCopied(true);
          if (timerRef.current) clearTimeout(timerRef.current);
          timerRef.current = setTimeout(() => setCopied(false), 2000);
        })
        .catch(() => {
          window.location.href = `mailto:${email}`;
        });
    } else {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <span className="external-links">
      {githubLink ? (
        <a
          className="ext-link-pill"
          href={githubLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          <GitHubSvg />
          <span>GitHub</span>
        </a>
      ) : null}

      {email ? (
        <button
          type="button"
          className={`ext-link-pill ${copied ? "is-copied" : ""}`}
          onClick={handleCopyEmail}
          title={`${t.nav.copyEmail} (${email})`}
          aria-label={`${t.nav.copyEmail} ${email}`}
        >
          {copied ? <CheckSvg /> : <MailSvg />}
          <span>{copied ? t.nav.emailCopiedShort : email}</span>
        </button>
      ) : null}

      {resolvedCvLink ? (
        <a
          className="ext-link-pill is-primary"
          href={resolvedCvLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          <CvSvg />
          <span>{t.cvLabel}</span>
        </a>
      ) : null}

      {openLink ? (
        <a
          className="ext-link-pill"
          href={openLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>{t.article.visit} ↗</span>
        </a>
      ) : null}
    </span>
  );
};

export default ExternalLinks;
