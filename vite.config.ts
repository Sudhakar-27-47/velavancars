import { defineConfig, type Plugin } from "vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/** Dev only: fill <!--app-structured-data--> with JSON-LD. Production builds get it from scripts/prerender.mjs. */
function devStructuredData(): Plugin {
  return {
    name: "velavan:dev-structured-data",
    apply: "serve",
    async transformIndexHtml(html, ctx) {
      if (!ctx.server) return html;
      const { renderStructuredData } = await ctx.server.ssrLoadModule("/src/entry-server.tsx");
      return html.replace("<!--app-structured-data-->", renderStructuredData());
    },
  };
}

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [viteReact(), tailwindcss(), devStructuredData()],
  resolve: { tsconfigPaths: true },
  build: {
    // The SSR pass (build:ssr) only feeds the prerender; it needs no public/ copy.
    copyPublicDir: !isSsrBuild,
  },
}));
