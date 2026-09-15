import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "/infoteam-web-intro-dist/",
  plugins: [tailwindcss()],
});
