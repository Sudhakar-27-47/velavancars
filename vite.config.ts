import { defineConfig, type Plugin } from "vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/** Dev only: fill <!--app-head--> with the real SEO tags. Production builds get them from scripts/prerender.mjs. */
function devHeadTags(): Plugin {
  return {
    name: "velavan:dev-head-tags",
    apply: "serve",
    async transformIndexHtml(html, ctx) {
      if (!ctx.server) return html;
      const { renderHeadTags } = await ctx.server.ssrLoadModule("/src/entry-server.tsx");
      return html.replace("<!--app-head-->", renderHeadTags());
    },
  };
}

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [viteReact(), tailwindcss(), devHeadTags()],
  resolve: { tsconfigPaths: true },
  build: {
    // The SSR pass (build:ssr) only feeds the prerender; it needs no public/ copy.
    copyPublicDir: !isSsrBuild,
  },
}));
