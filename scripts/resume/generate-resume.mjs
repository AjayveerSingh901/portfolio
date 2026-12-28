import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const ROOT = path.resolve(import.meta.dirname, "..", "..");
const HTML_OUT = path.join(ROOT, "scripts", "resume", "resume.tmp.html");
const PDF_OUT = path.join(ROOT, "public", "Ajayveer_Singh_Resume.pdf");

const chromeCandidates = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
];
const browserBin = chromeCandidates.find((p) => fs.existsSync(p));
if (!browserBin) {
  throw new Error("Could not find Chrome or Edge executable for PDF export.");
}

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Ajayveer Singh — Resume</title>
  <style>
    @page {
      size: A4;
      margin: 0.34in 0.44in;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: "Inter", "Segoe UI", Arial, sans-serif;
      color: #0f172a;
      background: #ffffff;
      font-size: 8.9pt;
      line-height: 1.32;
    }
    a { color: #1d4ed8; text-decoration: none; }
    a:hover { text-decoration: underline; }
    .header {
      border-bottom: 2px solid #0b1220;
      padding-bottom: 7px;
      margin-bottom: 8px;
    }
    .header h1 {
      font-size: 19pt;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: #0b1220;
      line-height: 1.1;
    }
    .subtitle {
      font-size: 9.4pt;
      font-weight: 600;
      color: #2563eb;
      margin-top: 2px;
    }
    .contact {
      display: flex;
      flex-wrap: wrap;
      gap: 2px 8px;
      margin-top: 4px;
      font-size: 8.1pt;
      color: #334155;
    }
    .sep { color: #94a3b8; }
    section { margin-bottom: 8px; }
    h2 {
      font-size: 9pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #0b1220;
      border-bottom: 1px solid #cbd5e1;
      padding-bottom: 2px;
      margin-bottom: 5px;
    }
    .summary { color: #1e293b; font-size: 8.75pt; }
    .skills-grid {
      display: grid;
      grid-template-columns: 108px 1fr;
      row-gap: 2px;
      column-gap: 8px;
      font-size: 8.6pt;
    }
    .skill-label { font-weight: 700; color: #0f172a; }
    .entry { margin-bottom: 6px; }
    .entry:last-child { margin-bottom: 0; }
    .entry-top {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 10px;
    }
    .entry-title {
      font-size: 9.2pt;
      font-weight: 700;
      color: #0b1220;
    }
    .entry-meta {
      font-size: 8.2pt;
      color: #475569;
      white-space: nowrap;
      font-weight: 500;
    }
    .entry-sub {
      font-size: 8.2pt;
      color: #334155;
      margin-top: 1px;
    }
    .entry-links {
      font-size: 8.1pt;
      color: #1d4ed8;
      margin-top: 1px;
    }
    ul {
      margin-top: 2px;
      padding-left: 14px;
    }
    li {
      margin-bottom: 1.5px;
      color: #1e293b;
      font-size: 8.55pt;
    }
    .edu-row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
    }
    .edu-grade {
      font-weight: 600;
      color: #0b1220;
    }
  </style>
</head>
<body>
  <header class="header">
    <h1>Ajayveer Singh</h1>
    <div class="subtitle">Full-Stack &amp; Mobile Developer &nbsp;•&nbsp; AI &amp; Machine Learning</div>
    <div class="contact">
      <span>Noida, Uttar Pradesh, India</span>
      <span class="sep">|</span>
      <a href="mailto:ajayveersingh901@gmail.com">ajayveersingh901@gmail.com</a>
      <span class="sep">|</span>
      <a href="https://github.com/AjayveerSingh901">github.com/AjayveerSingh901</a>
      <span class="sep">|</span>
      <a href="https://www.linkedin.com/in/ajayveersingh901/">linkedin.com/in/ajayveersingh901</a>
      <span class="sep">|</span>
      <a href="https://x.com/darkspecterK">x.com/darkspecterK</a>
      <span class="sep">|</span>
      <a href="https://ajayveersingh901.github.io/portfolio/">Portfolio</a>
    </div>
  </header>

  <section>
    <h2>Summary</h2>
    <p class="summary">
      Full-Stack and Mobile Developer focused on shipping end-to-end web platforms, offline-first Android applications, and AI media pipelines. Strong foundation in TypeScript, React, Next.js, React Native (Expo), Node.js, MongoDB, SQLite, and AWS S3—committed to reliable state management, clean UI, and automated testing.
    </p>
  </section>

  <section>
    <h2>Technical Skills</h2>
    <div class="skills-grid">
      <div class="skill-label">Languages</div>
      <div>TypeScript, JavaScript (ES6+), Java (DSA), SQL, C++</div>
      <div class="skill-label">Web &amp; Mobile</div>
      <div>React.js, Next.js 16, React Native (Expo SDK 58), Node.js, Express.js, Tailwind CSS, Zustand, Remotion</div>
      <div class="skill-label">Data, AI &amp; Cloud</div>
      <div>MongoDB Atlas, SQLite (WAL), REST APIs, Google Gemini, Kokoro AI, Azure Speech, AWS S3, Docker, Vercel, Render, EAS Build, Git, GitHub Actions</div>
    </div>
  </section>

  <section>
    <h2>Projects</h2>

    <div class="entry">
      <div class="entry-top">
        <span class="entry-title">PulseBalance — Offline-First Android Workout Tracker</span>
        <span class="entry-meta">Dec 2026 – Present</span>
      </div>
      <div class="entry-sub"><em>React Native, Expo SDK 58, Expo Router, TypeScript, SQLite (WAL, v5), Zustand, react-native-svg, EAS Build</em></div>
      <div class="entry-links">
        <a href="https://ajayveersingh901.github.io/pulsebalance/">Live Site</a> &nbsp;•&nbsp;
        <a href="https://github.com/AjayveerSingh901/pulsebalance">GitHub</a> &nbsp;•&nbsp;
        <a href="https://github.com/AjayveerSingh901/pulsebalance/releases/tag/v1.0.0">APK v1.0.0</a>
      </div>
      <ul>
        <li>Shipped a 100% free, ad-free, zero-login Android app (v1.0.0) featuring 168 custom offline Male &amp; Female exercise diagrams across 84 exercises and 28 routines.</li>
        <li>Built 3 workout engines (Set &amp; Rep Tracker, Guided Timer, Session Logger), exact Android lock-screen rest timers using <strong>AlarmManager</strong>, and local JSON backup/restore.</li>
        <li>Engineered local SQLite (WAL, v5) persistence with Zustand state, 8-week SVG charts, cross-session PR recalculation, and <strong>43/43 passing automated unit tests</strong>.</li>
      </ul>
    </div>

    <div class="entry">
      <div class="entry-top">
        <span class="entry-title">TeachScene AI — AI-Powered Educational Video Creation Platform</span>
        <span class="entry-meta">Jan 2026 – Present</span>
      </div>
      <div class="entry-sub"><em>React 19, TypeScript, Node.js, Remotion, MongoDB Atlas, SQLite, Google Gemini, Kokoro AI, Azure Speech, AWS S3, Docker, Vercel, Render</em></div>
      <div class="entry-links">
        <a href="https://teach-scene-ai.vercel.app/">Live Demo</a> &nbsp;•&nbsp;
        <a href="https://github.com/AjayveerSingh901/Teach-Scene-AI">GitHub</a>
      </div>
      <ul>
        <li>Built a studio that converts topic prompts into narrated <strong>1080×1920</strong> vertical explainer MP4 videos with synchronized motion graphics, storyboard planning, and captions.</li>
        <li>Integrated multi-provider narration (Kokoro AI, Azure Speech, ElevenLabs), in-browser MP4 encoding, workspace authentication, and an Instagram Reels publishing review flow.</li>
        <li>Configured private versioned AWS S3 media delivery alongside deployment readiness and liveness probes (<code>/api/v1/health</code>, <code>/ready</code>, <code>/live</code>).</li>
      </ul>
    </div>

    <div class="entry">
      <div class="entry-top">
        <span class="entry-title">Marry Mint — Indian Wedding Planning Workspace</span>
        <span class="entry-meta">Nov 2026</span>
      </div>
      <div class="entry-sub"><em>Next.js 16, React 19, TypeScript, Tailwind CSS, MongoDB Atlas / Mongoose, AWS S3, GitHub Actions, Vercel</em></div>
      <div class="entry-links">
        <a href="https://marrymint.site">marrymint.site</a> &nbsp;•&nbsp;
        <a href="https://github.com/AjayveerSingh901/marry-mint">GitHub</a>
      </div>
      <ul>
        <li>Developed a shared role-based workspace across events, tasks, guests, team, expenses, vendors, gallery, livestream, and notifications with no-account private invite &amp; RSVP links.</li>
        <li>Implemented database-backed authentication with <strong>Argon2id</strong> password hashing, 7-day HttpOnly sessions, and S3 photo sharing with 1 GB wedding quota &amp; staging lifecycle expiry.</li>
        <li>Set up GitHub Actions CI running Biome linting, strict TypeScript checks, unit tests, and production builds on every push and pull request.</li>
      </ul>
    </div>
  </section>

  <section>
    <h2>Experience</h2>
    <div class="entry">
      <div class="entry-top">
        <span class="entry-title">Freelance Full-Stack &amp; Mobile Developer — Independent</span>
        <span class="entry-meta">Jul 2025 – Present &nbsp;|&nbsp; Remote</span>
      </div>
      <div class="entry-sub">Noida, Uttar Pradesh, India · Freelance</div>
      <ul>
        <li>Designed, built, and deployed responsive web applications and mobile products end-to-end using Next.js, React, React Native, TypeScript, and Tailwind CSS.</li>
        <li>Implemented backend APIs, database-backed authentication, cloud storage (MongoDB Atlas, SQLite, AWS S3), and automated CI checks for reliable launches.</li>
      </ul>
    </div>
    <div class="entry">
      <div class="entry-top">
        <span class="entry-title">Full Stack Developer Intern — Tech Titans Company</span>
        <span class="entry-meta">Jan 2025 – Jun 2025 &nbsp;|&nbsp; 6 mos</span>
      </div>
      <div class="entry-sub">Noida, Uttar Pradesh, India · On-site</div>
      <ul>
        <li>Built and maintained responsive full-stack web features across frontend UI components and REST APIs for startup product workflows.</li>
        <li>Integrated backend endpoints and database operations (CRUD, validation, auth/state handling) to support reliable end-to-end user flows.</li>
        <li>Collaborated directly with a lean on-site engineering team to debug issues, refine UI/UX responsiveness, and ship iterative product updates.</li>
      </ul>
    </div>
  </section>

  <section>
    <h2>Education</h2>
    <div class="edu-row">
      <div>
        <span class="entry-title">B.Sc. Computer Science</span> — MJPRU, Bareilly
      </div>
      <div class="entry-meta">Jul 2021 – Jul 2024 &nbsp;|&nbsp; <span class="edu-grade">Grade A</span></div>
    </div>
  </section>
</body>
</html>
`;

fs.mkdirSync(path.dirname(HTML_OUT), { recursive: true });
fs.mkdirSync(path.dirname(PDF_OUT), { recursive: true });
fs.writeFileSync(HTML_OUT, html, "utf8");

const fileUrl = `file:///${HTML_OUT.replace(/\\/g, "/")}`;
execFileSync(
  browserBin,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    `--print-to-pdf=${PDF_OUT}`,
    fileUrl,
  ],
  { stdio: "inherit" }
);

const stat = fs.statSync(PDF_OUT);
console.log(`Generated ${PDF_OUT} (${stat.size} bytes)`);
