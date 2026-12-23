import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";

// Self-hosted typefaces (no external font requests)
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/playfair-display/wght-italic.css";
import "@fontsource-variable/inter";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/cormorant-garamond/600-italic.css";

import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/topbar.css";
import "./styles/hero.css";
import "./styles/story.css";
import "./styles/perspective.css";
import "./styles/craft.css";
import "./styles/afterdark.css";
import "./styles/anatomy.css";
import "./styles/road.css";
import "./styles/play.css";
import "./styles/game.css";
import "./styles/closing.css";
import "./styles/site.css";
import "./styles/pages.css";

import App from "./App";

// Hold the hero's liquid-fill until the display serif is ready, so the pour
// always happens inside the real letterforms. Falls back after 1.2s.
const root = document.documentElement;
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => root.classList.add("fonts-ready")).catch(() => root.classList.add("fonts-ready"));
  window.setTimeout(() => root.classList.add("fonts-ready"), 1200);
} else {
  root.classList.add("fonts-ready");
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
);
