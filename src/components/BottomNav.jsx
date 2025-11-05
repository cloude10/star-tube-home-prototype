import React from "react";

export default function BottomNav({ active = "home", onChange = () => {} }) {
  const items = [
    { key: "home", label: "Home", icon: "🏠" },
    { key: "shorts", label: "Shorts", icon: "▸" },
    { key: "upload", label: "", icon: "+" },
    { key: "subs", label: "Subscriptions", icon: "📺" },
    { key: "you", label: "You", icon: "🙂" }
  ];

  return (
    <nav className="bottom-nav" role="navigation" aria-label="Main">
      {items.map((it) => (
        <button
          key={it.key}
          className={`nav-item ${active === it.key ? "active" : ""} ${it.key === "upload" ? "upload-btn" : ""}`}
          onClick={() => onChange(it.key)}
        >
          <span className="icon" aria-hidden>{it.icon}</span>
          {it.label && <span className="label">{it.label}</span>}
        </button>
      ))}
    </nav>
  );
}