import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const ROOT = path.resolve(import.meta.dirname, "..", "..");
const HTML_OUT = path.join(ROOT, "scripts", "og", "og.tmp.html");
const PNG_OUT = path.join(ROOT, "public", "og-image.png");

const chromeCandidates = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
];
const browserBin = chromeCandidates.find((p) => fs.existsSync(p));
if (!browserBin) {
  throw new Error("Could not find Chrome or Edge executable for OG export.");
}

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      width: 1200px;
      height: 630px;
      overflow: hidden;
      background: #0B1220;
      color: #F8FAFC;
      font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
    }
    .canvas {
      position: relative;
      width: 1200px;
      height: 630px;
      padding: 64px 72px 58px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      background:
        radial-gradient(circle at 84% 26%, rgba(96, 165, 250, 0.24), transparent 44%),
        radial-gradient(circle at 12% 90%, rgba(37, 99, 235, 0.18), transparent 44%),
        linear-gradient(135deg, #0B1220 0%, #0F172A 56%, #09101D 100%);
    }
    .grid {
      position: absolute;
      inset: 0;
      opacity: 0.22;
      background-image:
        linear-gradient(rgba(96,165,250,0.12) 1px, transparent 1px),
        linear-gradient(90deg, rgba(96,165,250,0.12) 1px, transparent 1px);
      background-size: 46px 46px;
    }
    .waves {
      position: absolute;
      right: -40px;
      top: 0;
      height: 630px;
      width: 560px;
      opacity: 0.52;
      pointer-events: none;
    }
    .top-bar {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 6px;
      background: linear-gradient(90deg, #60A5FA 0%, #93C5FD 60%, #E2E8F0 100%);
    }
    .header, .hero, .footer { position: relative; z-index: 2; }
    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 16px;
      font-size: 27px;
      font-weight: 700;
      letter-spacing: -0.02em;
    }
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      border: 1px solid rgba(96, 165, 250, 0.42);
      background: rgba(17, 28, 51, 0.88);
      color: #CBD5E1;
      padding: 10px 20px;
      border-radius: 999px;
      font-size: 15px;
      font-family: Consolas, monospace;
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }
    .dot {
      width: 9px;
      height: 9px;
      border-radius: 999px;
      background: #34D399;
      box-shadow: 0 0 12px rgba(52, 211, 153, 0.9);
    }
    .hero h1 {
      font-size: 64px;
      font-weight: 800;
      letter-spacing: -0.035em;
      line-height: 1.07;
    }
    .accent {
      color: #60A5FA;
    }
    .subtitle {
      margin-top: 16px;
      font-size: 28px;
      font-weight: 600;
      color: #93C5FD;
      letter-spacing: -0.01em;
    }
    .summary {
      margin-top: 18px;
      max-width: 900px;
      font-size: 20px;
      line-height: 1.55;
      color: #94A3B8;
      font-family: Consolas, monospace;
    }
    .footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-top: 1px solid rgba(148, 163, 184, 0.22);
      padding-top: 22px;
      gap: 16px;
    }
    .pills {
      display: flex;
      flex-wrap: nowrap;
      gap: 10px;
    }
    .pill {
      padding: 8px 16px;
      border-radius: 999px;
      border: 1px solid rgba(96, 165, 250, 0.34);
      background: rgba(17, 28, 51, 0.92);
      color: #E2E8F0;
      font-size: 15.5px;
      font-weight: 600;
      white-space: nowrap;
    }
    .pill-active {
      border-color: rgba(96, 165, 250, 0.55);
      color: #93C5FD;
    }
    .url {
      font-family: Consolas, monospace;
      font-size: 16.5px;
      color: #60A5FA;
      white-space: nowrap;
    }
  </style>
</head>
<body>
  <div class="canvas">
    <div class="top-bar"></div>
    <div class="grid"></div>
    <svg class="waves" viewBox="0 0 560 630" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M560 20C430 140 460 260 340 340C220 420 260 540 120 630" stroke="#60A5FA" stroke-opacity="0.28" stroke-width="1.4"/>
      <path d="M560 65C450 175 475 280 365 360C255 440 285 555 160 630" stroke="#60A5FA" stroke-opacity="0.24" stroke-width="1.2"/>
      <path d="M560 110C470 210 490 300 390 380C290 460 310 570 200 630" stroke="#93C5FD" stroke-opacity="0.20" stroke-width="1.1"/>
      <path d="M560 155C485 245 505 320 415 400C325 480 340 580 240 630" stroke="#93C5FD" stroke-opacity="0.16" stroke-width="1"/>
      <path d="M560 200C500 280 520 340 440 420C360 500 370 590 280 630" stroke="#E2E8F0" stroke-opacity="0.13" stroke-width="1"/>
      <path d="M560 245C515 315 535 365 465 440C395 515 405 600 325 630" stroke="#60A5FA" stroke-opacity="0.18" stroke-width="1"/>
    </svg>

    <div class="header">
      <div class="brand">
        <svg width="52" height="52" viewBox="0 0 64 64" fill="none">
          <defs>
            <radialGradient id="fg" cx="35%" cy="28%" r="72%">
              <stop offset="0%" stop-color="#FDE68A" />
              <stop offset="65%" stop-color="#FBBF24" />
              <stop offset="100%" stop-color="#F59E0B" />
            </radialGradient>
          </defs>
          <rect width="64" height="64" rx="16" fill="#111C33" />
          <rect x="1.5" y="1.5" width="61" height="61" rx="14.5" stroke="#60A5FA" stroke-opacity="0.55" stroke-width="2" />
          <circle cx="32" cy="33" r="21" fill="url(#fg)" />
          <rect x="16.5" y="24" width="13" height="9.5" rx="3.2" fill="#0B1220" stroke="#60A5FA" stroke-width="2" />
          <rect x="34.5" y="24" width="13" height="9.5" rx="3.2" fill="#0B1220" stroke="#60A5FA" stroke-width="2" />
          <path d="M29.5 28.5H34.5" stroke="#60A5FA" stroke-width="2.1" stroke-linecap="round" />
          <path d="M23.5 40.5C26 44.5 38 44.5 40.5 40.5" stroke="#0B1220" stroke-width="3.2" stroke-linecap="round" />
          <path d="M51 9L52.5 13L56.5 14.5L52.5 16L51 20L49.5 16L45.5 14.5L49.5 13L51 9Z" fill="#60A5FA" />
        </svg>
        <span>Ajayveer <span class="accent">Singh</span></span>
      </div>
      <div class="badge"><span class="dot"></span><span>Noida, India · 4/4 Public</span></div>
    </div>

    <div class="hero">
      <h1>Full-Stack, Mobile &amp; <span class="accent">AI</span></h1>
      <div class="subtitle">Web platforms, Android &amp; KMP apps, and GenAI workflows</div>
      <p class="summary">
        TypeScript · Next.js 16 · React Native · Kotlin KMP · Node.js<br/>
        MongoDB Atlas · SQLite · Gemini · RAG / GenAI · AWS S3
      </p>
    </div>

    <div class="footer">
      <div class="pills">
        <span class="pill">PulseBalance v1.0.0</span>
        <span class="pill">TeachScene AI</span>
        <span class="pill">Marry Mint</span>
        <span class="pill pill-active">Orvio Player</span>
      </div>
      <div class="url">ajayveersingh901.github.io/portfolio</div>
    </div>
  </div>
</body>
</html>
`;

fs.mkdirSync(path.dirname(HTML_OUT), { recursive: true });
fs.mkdirSync(path.dirname(PNG_OUT), { recursive: true });
fs.writeFileSync(HTML_OUT, html, "utf8");

const fileUrl = `file:///${HTML_OUT.replace(/\\/g, "/")}`;
execFileSync(
  browserBin,
  [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
    "--window-size=1200,630",
    `--screenshot=${PNG_OUT}`,
    fileUrl,
  ],
  { stdio: "inherit" }
);

fs.rmSync(HTML_OUT, { force: true });
const stat = fs.statSync(PNG_OUT);
console.log(`Generated ${PNG_OUT} (${stat.size} bytes)`);
