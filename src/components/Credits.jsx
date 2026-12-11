import React from "react";
import { useLanguage } from "../context/LanguageContext";
import "../styles/Credits.css";
import FadeInSection from "./FadeInSection";

const Credits = () => {
  const { t } = useLanguage();

  return (
    <FadeInSection>
      <footer id="credits">
        <div className="credits-divider" aria-hidden="true" />
        <div className="ending-credits">
          <div className="credits-main">
            {t.credits.builtBy} <span className="credits-name">Noa Jodry</span>.
          </div>
          <div className="credits-sub">
            <a href="mailto:noajodry7@gmail.com" className="credits-link">
              noajodry7@gmail.com
            </a>
            <span aria-hidden="true"> · </span>
            <a
              href="https://github.com/Nowaaa7"
              target="_blank"
              rel="noopener noreferrer"
              className="credits-link"
            >
              GitHub
            </a>
            <span aria-hidden="true"> · </span>
            <a
              href={t.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="credits-link"
            >
              {t.cvLabel}
            </a>
          </div>
        </div>
      </footer>
    </FadeInSection>
  );
};

export default Credits;
