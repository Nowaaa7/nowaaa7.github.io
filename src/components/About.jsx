import React, { useEffect, useRef, useState, useMemo } from "react";
import { useLanguage } from "../context/LanguageContext";
import TechIcon from "./TechIcon";
import "../styles/About.css";

const PHOTO_SRC = "./assets/photo_noa.jpg";

const STACK_CONFIG = [
  {
    index: "01",
    key: "networks",
    accent: "#38bdf8",
    accentRgb: "56, 189, 248",
    skills: [
      "Cisco IOS",
      "VLAN",
      "OSPF",
      "BGP",
      "STP",
      "Firewall / ACL",
      "Wireshark",
    ],
  },
  {
    index: "02",
    key: "systems",
    accent: "#10b981",
    accentRgb: "16, 185, 129",
    skills: [
      "Linux (Debian/Ubuntu)",
      "Windows Server / Active Directory",
      "Proxmox",
      "VMware",
      "Docker",
    ],
  },
  {
    index: "03",
    key: "dev",
    accent: "#f59e0b",
    accentRgb: "245, 158, 11",
    skills: ["Python", "Bash", "Flask", "PostgreSQL", "n8n", "Git"],
  },
];

const About = () => {
  const { t } = useLanguage();
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isSettled, setIsSettled] = useState(false);
  const [photoError, setPhotoError] = useState(false);

  const bioParagraphs = useMemo(() => {
    let index = 0;
    return t.about.bio.map((tokens) =>
      tokens.map((token) => ({
        ...token,
        delayMs: index++ * 16,
      }))
    );
  }, [t.about.bio]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Release temporary GPU layer hints once the reveal animation completes
  useEffect(() => {
    if (!isVisible) return;
    const timer = setTimeout(() => setIsSettled(true), 950);
    return () => clearTimeout(timer);
  }, [isVisible]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`${isVisible ? "is-visible" : ""} ${isSettled ? "is-settled" : ""}`.trim()}
    >
      <div className="section-header">
        <span className="section-title">
          <span className="title-slash">/</span> {t.about.sectionTitle}
        </span>
      </div>

      <div className="about-content">
        <div className="about-description">
          {bioParagraphs.map((tokens, pIdx) => (
            <p key={pIdx} className="animated-text">
              {tokens.map((token, tIdx) => (
                <React.Fragment key={`${pIdx}-${tIdx}`}>
                  <span
                    className="word"
                    style={{ transitionDelay: `${token.delayMs}ms` }}
                  >
                    {token.highlight ? (
                      <strong className="about-highlight">{token.text}</strong>
                    ) : (
                      token.text
                    )}
                    {token.trailing || ""}
                  </span>
                  {tIdx < tokens.length - 1 ? " " : null}
                </React.Fragment>
              ))}
            </p>
          ))}
        </div>

        <div className="about-photo-wrap">
          {!photoError ? (
            <img
              src={PHOTO_SRC}
              alt={t.about.photoAlt}
              className="about-photo"
              loading="eager"
              decoding="async"
              onError={() => setPhotoError(true)}
            />
          ) : (
            <div className="about-photo-fallback" role="img" aria-label={t.about.photoAlt}>
              <div className="about-photo-fallback-ring">
                <span className="about-photo-fallback-initials">NJ</span>
              </div>
              <span className="about-photo-fallback-caption">Noa Jodry</span>
              <span className="about-photo-fallback-hint">{t.about.photoFallbackHint}</span>
            </div>
          )}
        </div>
      </div>

      <div className="about-stack-grid" aria-label={t.about.stackAria}>
        {STACK_CONFIG.map((group) => (
          <div
            key={group.index}
            className="about-stack-card"
            style={{
              "--cat-accent": group.accent,
              "--cat-accent-rgb": group.accentRgb,
            }}
          >
            <div className="about-stack-head">
              <span className="about-stack-dot" aria-hidden="true" />
              <span className="about-stack-index">{group.index}</span>
              <h3 className="about-stack-title">{t.about.categories[group.key]}</h3>
            </div>
            <ul className="about-stack-list">
              {group.skills.map((skill) => (
                <li key={skill} className="about-stack-chip">
                  <TechIcon name={skill} fallbackColor={group.accent} size={13} />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default About;
