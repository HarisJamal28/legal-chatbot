import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// VITE_BASE is "/" locally and "/<repo-name>/" on GitHub Pages (set by the deploy workflow).
export default defineConfig({ base: process.env.VITE_BASE || "/", plugins: [react()] });
