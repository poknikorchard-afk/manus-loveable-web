import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// =============================================================================
// Manus Debug Collector - Vite Plugin
// (From manus_core - keeps logic environment intact)
// =============================================================================
import fs from "node:fs";

const LOG_DIR = path.join(process.cwd(), ".manus-logs");
const MAX_LOG_SIZE_BYTES = 1 * 1024 * 1024;

function writeToLogFile(source: string, entries: unknown[]) {
  if (entries.length === 0) return;
  if (!fs.existsSync(LOG_DIR)) fs.mkdirSync(LOG_DIR, { recursive: true });
  const logPath = path.join(LOG_DIR, `${source}.log`);
  const lines = entries.map(e => `[${new Date().toISOString()}] ${JSON.stringify(e)}`);
  fs.appendFileSync(logPath, `${lines.join("\n")}\n`, "utf-8");
}

function vitePluginManusDebugCollector() {
  return {
    name: "manus-debug-collector",
    transformIndexHtml(html: string) {
      if (process.env.NODE_ENV === "production") return html;
      return {
        html,
        tags: [{ tag: "script", attrs: { src: "/__manus__/debug-collector.js", defer: true }, injectTo: "head" }],
      };
    },
    configureServer(server: any) {
      server.middlewares.use("/__manus__/logs", (req: any, res: any, next: any) => {
        if (req.method !== "POST") return next();
        let body = "";
        req.on("data", (chunk: any) => body += chunk.toString());
        req.on("end", () => {
          try {
            const payload = JSON.parse(body);
            if (payload.consoleLogs?.length) writeToLogFile("browserConsole", payload.consoleLogs);
            if (payload.networkRequests?.length) writeToLogFile("networkRequests", payload.networkRequests);
            if (payload.sessionEvents?.length) writeToLogFile("sessionReplay", payload.sessionEvents);
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ success: true }));
          } catch (e) {
            res.writeHead(400, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ success: false }));
          }
        });
      });
    },
  };
}

export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [
    react(),
    mode === "development" && componentTagger(),
    vitePluginManusDebugCollector(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@shared": path.resolve(__dirname, "./shared"),
    },
  },
}));
