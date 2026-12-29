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
      font-family: "Segoe UI", Arial, sans-serif;
    }
    .canvas {
      position: relative;
      width: 1200px;
      height: 630px;
      padding: 68px 76px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      background:
        radial-gradient(circle at 82% 24%, rgba(96, 165, 250, 0.24), transparent 44%),
        radial-gradient(circle at 14% 88%, rgba(37, 99, 235, 0.18), transparent 42%),
        linear-gradient(135deg, #0B1220 0%, #0F172A 55%, #09101D 100%);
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
      font-size: 26px;
      font-weight: 700;
      letter-spacing: -0.02em;
    }
    .badge {
      border: 1px solid rgba(96, 165, 250, 0.4);
      background: rgba(17, 28, 51, 0.85);
      color: #93C5FD;
      padding: 10px 20px;
      border-radius: 999px;
      font-size: 16px;
      font-family: Consolas, monospace;
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }
    .hero h1 {
      font-size: 76px;
      font-weight: 800;
      letter-spacing: -0.035em;
      line-height: 1.06;
    }
    .accent {
      color: #60A5FA;
    }
    .subtitle {
      margin-top: 18px;
      font-size: 30px;
      font-weight: 600;
      color: #93C5FD;
      letter-spacing: -0.01em;
    }
    .summary {
      margin-top: 18px;
      max-width: 820px;
      font-size: 22px;
      line-height: 1.5;
      color: #94A3B8;
    }
    .footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-top: 1px solid rgba(148, 163, 184, 0.22);
      padding-top: 24px;
    }
    .pills {
      display: flex;
      gap: 12px;
    }
    .pill {
      padding: 9px 18px;
      border-radius: 999px;
      border: 1px solid rgba(96, 165, 250, 0.32);
      background: rgba(17, 28, 51, 0.9);
      color: #E2E8F0;
      font-size: 17px;
      font-weight: 600;
    }
    .url {
      font-family: Consolas, monospace;
      font-size: 18px;
      color: #60A5FA;
    }
  </style>
</head>
<body>
  <div class="canvas">
    <div class="top-bar"></div>
    <div class="grid"></div>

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
      <div class="badge">Noida, India</div>
    </div>

    <div class="hero">
      <h1>Full-Stack, Mobile &amp; <span class="accent">AI</span></h1>
      <div class="subtitle">Building shipped web platforms, Android apps &amp; AI video studios</div>
      <p class="summary">
        TypeScript · Next.js 16 · React Native · Node.js · MongoDB Atlas · SQLite · Google Gemini · AWS S3
      </p>
    </div>

    <div class="footer">
      <div class="pills">
        <span class="pill">PulseBalance v1.0.0</span>
        <span class="pill">TeachScene AI</span>
        <span class="pill">Marry Mint</span>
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
    "--window-size=1200,630",
    `--screenshot=${PNG_OUT}`,
    fileUrl,
  ],
  { stdio: "inherit" }
);

const stat = fs.statSync(PNG_OUT);
console.log(`Generated ${PNG_OUT} (${stat.size} bytes)`);
