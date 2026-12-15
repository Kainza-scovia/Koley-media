// @lovable.dev/vite-tanstack-config already includes TanStack Start, React, Tailwind, etc.
// We only add the Netlify plugin inside the existing config.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import netlify from "@netlify/vite-plugin-tanstack-start";

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
  vite: {
    plugins: [netlify()],
  },
});