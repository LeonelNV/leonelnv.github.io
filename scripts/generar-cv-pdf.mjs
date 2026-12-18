#!/usr/bin/env node
/*
 * Genera los PDF del CV a partir de /cv/ (usa los estilos @media print de cv.css).
 *
 *   node scripts/generar-cv-pdf.mjs
 *
 * Salida: cv/Leonel-Navarro-Valades-CV-ES.pdf y cv/Leonel-Navarro-Valades-CV-EN.pdf
 * Requiere Node 18+ y Microsoft Edge o Google Chrome instalados.
 * Para usar otro navegador: variable de entorno CHROME_PATH=<ruta al ejecutable>.
 * Sin dependencias: levanta un servidor estático temporal y llama al navegador headless.
 * Necesita internet para cargar la fuente Inter de Google Fonts.
 */

import { createServer } from "node:http";
import { readFile, stat, mkdtemp, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import { execFile } from "node:child_process";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUTPUTS = [
  { lang: "es", file: "cv/Leonel-Navarro-Valades-CV-ES.pdf" },
  { lang: "en", file: "cv/Leonel-Navarro-Valades-CV-EN.pdf" },
];

const MIME = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml",
};

function findBrowser() {
  const candidates = [
    process.env.CHROME_PATH,
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser",
  ].filter(Boolean);
  const found = candidates.find((p) => existsSync(p));
  if (!found) throw new Error("No encontré Edge ni Chrome. Define CHROME_PATH.");
  return found;
}

function startServer() {
  const server = createServer(async (req, res) => {
    try {
      let rel = decodeURIComponent(new URL(req.url, "http://x").pathname);
      let file = path.join(ROOT, rel);
      if (!file.startsWith(ROOT)) throw new Error("fuera de la raíz");
      if ((await stat(file)).isDirectory()) file = path.join(file, "index.html");
      const body = await readFile(file);
      res.writeHead(200, { "Content-Type": MIME[path.extname(file)] || "application/octet-stream" });
      res.end(body);
    } catch {
      res.writeHead(404).end();
    }
  });
  return new Promise((resolve) => server.listen(0, "127.0.0.1", () => resolve(server)));
}

function run(cmd, args) {
  return new Promise((resolve, reject) =>
    execFile(cmd, args, { timeout: 60_000 }, (err, stdout, stderr) =>
      err ? reject(new Error(`${err.message}\n${stderr}`)) : resolve()));
}

const browser = findBrowser();
const server = await startServer();
const { port } = server.address();
const profile = await mkdtemp(path.join(tmpdir(), "cv-pdf-"));

try {
  for (const { lang, file } of OUTPUTS) {
    const out = path.join(ROOT, file);
    await run(browser, [
      "--headless", "--disable-gpu", "--no-first-run", "--no-pdf-header-footer",
      `--user-data-dir=${profile}`,
      "--virtual-time-budget=10000",        // deja cargar fuentes y aplicar el idioma
      `--print-to-pdf=${out}`,
      `http://127.0.0.1:${port}/cv/?lang=${lang}`,
    ]);
    const { size } = await stat(out);
    console.log(`✔ ${file} (${(size / 1024).toFixed(0)} KB)`);
  }
} finally {
  server.close();
  await rm(profile, { recursive: true, force: true }).catch(() => {});
}
