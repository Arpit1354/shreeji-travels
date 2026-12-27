import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { readFileSync, existsSync } from "node:fs";
import { paths } from "./src/data/site.js";

export default defineConfig({
  plugins: [
    react(), tailwindcss(),
    {
      name: "static-preview",
      configurePreviewServer(server) {
        server.middlewares.use((req, res, next) => {
          const path = req.url.split("?")[0];
          if (path !== "/" && path !== "/404" && paths.includes(path)) {
            res.writeHead(301, { Location: req.url.replace(path, path + "/") });
            return res.end();
          }
          if (!existsSync("dist" + path) || path === "/404.html") {
            res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
            return res.end(readFileSync("dist/404.html"));
          }
          next();
        });
      },
    },
  ],
});