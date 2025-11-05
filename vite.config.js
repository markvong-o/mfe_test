import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";
import path from "path"; // ⬅️ NEW: Import path for resolving file location

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({}),
    federation({
      name: "mfe-app",
      filename: "remoteEntry.js",
      exposes: {
        "./MyComponent": "./src/components/MyRemoteComponent.jsx",
      },
      shared: ["react", "react-dom"], // Shared core dependencies
    }),
  ],
  // Required setting for Module Federation to use modern ES modules
  build: {
    modulePreload: false,
    target: "esnext",
    minify: false,
    cssCodeSplit: false,
  },
});
