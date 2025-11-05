import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";
import path from "path"; // ⬅️ NEW: Import path for resolving file location

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({}),
    federation({
      name: "mfe_app",
      filename: "remoteEntry.js",
      exposes: {
        "./MyRemoteComponent": "./src/components/MyRemoteComponent",
      },
      shared: {
        "react": {
          eager: true,
          singleton: true,
        },
        "react-dom": {
          eager: true, 
          singleton: true
        }
      }, // Shared core dependencies
    }),
  ],
  // Required setting for Module Federation to use modern ES modules
  build: {
    modulePreload: false,
    target: "esnext",
    minify: false,
    cssCodeSplit: false,
  },
  preview: {
    port: 5001,
    strictPort: true,
    cors: true
  }
});
