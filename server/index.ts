import express from "express";
import "dotenv/config";
import { createServer as createViteServer } from "vite";
import { setupAuth } from "./auth";
import { registerRoutes } from "./routes";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  
  app.use(express.json({ limit: "10mb" }));
  app.use(express.urlencoded({ extended: true }));

  // Serve uploaded images statically
  app.use("/uploads", express.static(path.join(__dirname, "..", "uploads")));

  setupAuth(app);
  registerRoutes(app);

  const vite = await createViteServer({
    server: { 
      middlewareMode: true,
      hmr: {
        clientPort: 443,
        host: '0.0.0.0'
      },
      allowedHosts: true
    },
    appType: "spa",
  });

  app.use(vite.middlewares);

  const PORT = 5000;
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch(console.error);
