import React, { useState } from "react";
import Home from "./components/Home";
import BottomNav from "./components/BottomNav";

export default function App() {
  const [route, setRoute] = useState("home");

  return (
    <div className="app">
      <main className="main">
        {route === "home" && <Home />}
        {/* other routes could be added */}
      </main>

      <BottomNav active={route} onChange={setRoute} />
    </div>
  );
}