import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      jsxRuntime: "automatic", // or 'classic'
      include: /\.(js|jsx|ts|tsx)$/, // Include .js files
    }),
  ],
  define: {
    "process.env": process.env,
  },
  optimizeDeps: {
    include: ["@emotion/styled"],
  },
  server: {
    port: 3000,
    proxy: {
      "/api": "https://localhost:7195",
    },
  },
});
