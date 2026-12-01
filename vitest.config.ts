import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

// Kept apart from vite.config.ts: the Cloudflare plugin there takes over the
// "ssr" environment as a Worker and refuses the `resolve.external` Vitest sets
// on it, so tests never start. Components are tested in jsdom, not the Worker.
export default defineConfig({
	resolve: { tsconfigPaths: true },
	plugins: [viteReact()],
	test: {
		environment: "jsdom",
		passWithNoTests: true,
	},
});
