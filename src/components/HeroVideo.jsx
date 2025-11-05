import React from "react";

export default function HeroVideo({ thumbnail, title, duration }) {
  return (
    <div className="hero">
      <div className="hero-thumb" role="img" aria-label={title} style={{ backgroundImage: `url(${thumbnail})` }}>
        <div className="duration">{duration}</div>
      </div>
    </div>
  );
}