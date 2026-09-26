import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { nitro } from "nitro/vite";

export default defineConfig({
  plugins: [
    tsConfigPaths(),
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    tanstackStart({ server: { entry: "server" } }),
    // Preset is auto-detected: Vercel builds emit .vercel/output, local builds emit a Node server.
    nitro({
      routeRules: {
        "/**": {
          headers: {
            "x-content-type-options": "nosniff",
            "referrer-policy": "strict-origin-when-cross-origin",
            "x-frame-options": "SAMEORIGIN",
            "permissions-policy": "camera=(), microphone=(), geolocation=()",
          },
        },
        "/og-image.jpg": { headers: { "cache-control": "public, max-age=604800" } },
        "/favicon.png": { headers: { "cache-control": "public, max-age=604800" } },
        "/apple-touch-icon.png": { headers: { "cache-control": "public, max-age=604800" } },
        "/icon-512.png": { headers: { "cache-control": "public, max-age=604800" } },
      },
    }),
    viteReact(),
    tailwindcss(),
  ],
  resolve: {
    dedupe: ["react", "react-dom", "@tanstack/react-router", "@tanstack/react-start"],
  },
});
