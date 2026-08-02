import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite config. Backend base URL is NEVER hardcoded here — see src/constants/api.js
// which reads from import.meta.env.VITE_API_BASE_URL / VITE_SOCKET_URL.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
});
