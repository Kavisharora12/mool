import { defineConfig } from "vite";

export default defineConfig(({ mode }) => ({
    base: "./",
    publicDir: "public",
    build: { outDir: mode === "editorial" ? "dist-editorial" : "dist" },
}));
