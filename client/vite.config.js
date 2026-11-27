import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5174,
    // Lets the temporary Cloudflare tunnel link (…trycloudflare.com) open the dev site.
    allowedHosts: [".trycloudflare.com"],
    // Any request starting with /api is forwarded to the Express server.
    proxy: {
      "/api": "http://localhost:5001",
    },
  },
});
