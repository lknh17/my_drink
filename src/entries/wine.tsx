import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../core/theme.css";
import { WineStandaloneApp } from "../apps/WineStandaloneApp";

const rootEl = document.getElementById("root");
if (rootEl) {
  createRoot(rootEl).render(
    <StrictMode>
      <WineStandaloneApp />
    </StrictMode>,
  );
}
