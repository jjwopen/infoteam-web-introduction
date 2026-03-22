import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "/infoteam-web-introduction/",
  plugins: [tailwindcss()],
});
