import React from "react";

const items = Array.from({ length: 8 }).map((_, i) => ({
  id: i + 1,
  title: i % 2 === 0 ? "MBAPPE SAVED THE DAY 😭" : "BEST SONIC MOVIE SKINS?",
  thumb: `https://picsum.photos/seed/short${i + 1}/400/700`
}));

export default function ShortsCarousel() {
  return (
    <div className="shorts-scroll" aria-label="Shorts">
      {items.map((s) => (
        <div className="short-card" key={s.id}>
          <img src={s.thumb} alt={s.title} className="short-img" />
          <div className="short-title">{s.title}</div>
        </div>
      ))}
    </div>
  );
}