import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import liveReload from "vite-plugin-live-reload"; // <-- 1. Adiciona esta importação
import { defineConfig } from "vite";

export default defineConfig({
   plugins: [
      react(),
      babel({ presets: [reactCompilerPreset()] }),
      tailwindcss(),
      liveReload("src/**/*"), // <-- 2. Ativa o recarregamento automático idêntico ao Live Server
   ],
   server: {
      watch: {
         usePolling: true,
      },
   },
});
