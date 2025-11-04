import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "jsdom", // gör att window, document, localStorage m.m. fungerar
  },
});

