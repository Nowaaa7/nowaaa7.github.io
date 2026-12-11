import React from "react";
import "../styles/Intro.css";
import ColorBends from "./ColorBends";

const HERO_COLORS = ["#0f172a", "#1d4ed8", "#3b82f6"];

const Intro = () => {
  return (
    <div id="intro">
      <div className="intro-bends-backdrop" aria-hidden="true">
        <ColorBends
          colors={HERO_COLORS}
          speed={0.25}
          rotation={45}
          scale={1.1}
          frequency={1}
          warpStrength={1}
          mouseInfluence={0.8}
          parallax={0.4}
          noise={0.12}
          intensity={1.25}
          transparent={true}
        />
      </div>

      <div className="intro-vignette" aria-hidden="true" />

      <div className="intro-stage">
        <h1 className="intro-title-under-blade">
          <span className="intro-seg intro-seg-1">
            <span className="intro-name">Noa Jodry</span>
          </span>
        </h1>
      </div>
    </div>
  );
};

export default Intro;
