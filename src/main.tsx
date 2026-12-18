import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { inject } from "@vercel/analytics";
import { App } from "./App";
import { ErrorBoundary } from "@/components/layout/ErrorBoundary";
import "./styles.css";

// Vercel Web Analytics: client-only, so it stays out of the server prerender.
inject();

const container = document.getElementById("root");
if (!container) throw new Error("Missing #root element");

const app = (
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>
);

// Production HTML is prerendered at build time (scripts/prerender.mjs); dev serves an empty shell.
if (container.firstElementChild) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
