import React from "react";
import HeroVideo from "./HeroVideo";
import ShortsCarousel from "./ShortsCarousel";

const sample = {
  thumbnail: "https://picsum.photos/seed/hero1/900/500",
  title: "Humanura ubutaka bw'aho ttuye / Aho uzatura",
  channel: "APOSTLE ROSINE OFFICIAL",
  views: "2K views",
  timeAgo: "21 hours ago",
  duration: "22:07"
};

export default function Home() {
  return (
    <div className="home-page">
      <HeroVideo {...sample} />

      <section className="section meta-section">
        <div className="channel-row">
          <img className="avatar" src="https://picsum.photos/seed/avatar1/80" alt="channel" />
          <div className="meta-texts">
            <div className="video-title">{sample.title}</div>
            <div className="channel-info">
              <span className="channel-name">{sample.channel}</span>
              <span className="dot">•</span>
              <span className="views">{sample.views}</span>
              <span className="dot">•</span>
              <span className="timeago">{sample.timeAgo}</span>
            </div>
          </div>
          <button className="more-btn" aria-label="More">⋮</button>
        </div>
      </section>

      <section className="section shorts-section">
        <div className="section-header">
          <div className="shorts-title">
            <span className="shorts-logo">▸</span>
            <span>Shorts</span>
          </div>
          <button className="more-btn">⋮</button>
        </div>

        <ShortsCarousel />
      </section>

      <div style={{ height: 86 }}></div>{/* space for bottom nav */}
    </div>
  );
}