// @ts-check
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  /* If you face CORS in dev, uncomment below and change fetch URL to '/api/contact-us/' in ContactPage.jsx
  server: {
    proxy: {
      "/api": {
        target: "https://vernanbackend.ezlab.in",
        changeOrigin: true,
        secure: true
      }
    }
  }
  */
});
