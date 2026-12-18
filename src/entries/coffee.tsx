import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../core/theme.css";
import { CoffeeStandaloneApp } from "../apps/CoffeeStandaloneApp";

const rootEl = document.getElementById("root");
if (rootEl) {
  createRoot(rootEl).render(
    <StrictMode>
      <CoffeeStandaloneApp />
    </StrictMode>,
  );
}
