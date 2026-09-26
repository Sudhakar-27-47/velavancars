import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { App } from "./App";
import { ErrorBoundary } from "@/components/layout/ErrorBoundary";

export { renderStructuredData } from "@/lib/seo";

/** Renders the page to static HTML for the build-time prerender and hydration. */
export function render() {
  return renderToString(
    <StrictMode>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </StrictMode>,
  );
}
