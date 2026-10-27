import { execFileSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

function renderToPng(htmlContent, outputPath) {
  const tempHtml = path.resolve('temp_render.html');
  fs.writeFileSync(tempHtml, htmlContent, 'utf8');

  execFileSync(chrome, [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    '--window-size=240,240',
    `--screenshot=${outputPath}`,
    tempHtml
  ]);

  if (fs.existsSync(tempHtml)) {
    fs.unlinkSync(tempHtml);
  }
}

// 1. Flagship Full-Bleed Precision Engineering Grid (Recommended for Product Hunt)
const flagshipSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#121318" />
      <stop offset="50%" stop-color="#090a0d" />
      <stop offset="100%" stop-color="#14161f" />
    </linearGradient>

    <radialGradient id="radialGlow" cx="50%" cy="50%" r="55%">
      <stop offset="0%" stop-color="#0070f3" stop-opacity="0.22" />
      <stop offset="60%" stop-color="#0070f3" stop-opacity="0.04" />
      <stop offset="100%" stop-color="#000000" stop-opacity="0" />
    </radialGradient>

    <filter id="glowBlue" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    <filter id="glowCyan" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    <pattern id="fineGrid" width="20" height="20" patternUnits="userSpaceOnUse">
      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#222530" stroke-width="0.9" opacity="0.8" />
    </pattern>
  </defs>

  <rect width="240" height="240" fill="url(#bg)" />
  <rect width="240" height="240" fill="url(#fineGrid)" opacity="0.6" />
  <circle cx="120" cy="120" r="110" fill="url(#radialGlow)" />
  <rect x="0.5" y="0.5" width="239" height="239" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1" />

  <rect x="40" y="40" width="160" height="160" rx="16" fill="rgba(18, 20, 28, 0.7)" stroke="#ffffff" stroke-width="2.5" stroke-opacity="0.9" />

  <g stroke="#ffffff" stroke-width="1.8" stroke-opacity="0.8">
    <line x1="93" y1="40" x2="93" y2="200" />
    <line x1="147" y1="40" x2="147" y2="200" />
    <line x1="40" y1="93" x2="200" y2="93" />
    <line x1="40" y1="147" x2="200" y2="147" />
  </g>

  <g stroke="#0070f3" stroke-width="1.2" stroke-opacity="0.35" stroke-dasharray="4,4">
    <line x1="120" y1="40" x2="120" y2="200" />
    <line x1="40" y1="120" x2="200" y2="120" />
  </g>

  <g stroke="#0070f3" stroke-width="2" stroke-linecap="round">
    <path d="M 32 40 L 40 40 L 40 32" />
    <path d="M 208 40 L 200 40 L 200 32" />
    <path d="M 32 200 L 40 200 L 40 208" />
    <path d="M 208 200 L 200 200 L 200 208" />
  </g>

  <path d="M 93 93 Q 120 147 147 147" fill="none" stroke="url(#lineGrad)" stroke-width="3" stroke-linecap="round" stroke-dasharray="5,5" opacity="0.75" />
  <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#0070f3" />
    <stop offset="100%" stop-color="#50e3c2" />
  </linearGradient>

  <circle cx="93" cy="93" r="18" fill="#0070f3" fill-opacity="0.25" filter="url(#glowBlue)" />
  <circle cx="93" cy="93" r="9" fill="#0070f3" />
  <circle cx="93" cy="93" r="4" fill="#ffffff" />

  <circle cx="147" cy="147" r="18" fill="#50e3c2" fill-opacity="0.3" filter="url(#glowCyan)" />
  <circle cx="147" cy="147" r="9" fill="#50e3c2" />
  <circle cx="147" cy="147" r="4" fill="#ffffff" />
</svg>
`;

// 2. Blueprint Graph Paper Sheet
const blueprintSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240">
  <defs>
    <linearGradient id="bpBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#080b11" />
      <stop offset="100%" stop-color="#111624" />
    </linearGradient>
    <linearGradient id="sheetGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#182033" />
      <stop offset="100%" stop-color="#0e1320" />
    </linearGradient>
    <linearGradient id="foldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#2a3754" />
      <stop offset="100%" stop-color="#161f33" />
    </linearGradient>
    <pattern id="bpGridPattern" width="16" height="16" patternUnits="userSpaceOnUse">
      <path d="M 16 0 L 0 0 0 16" fill="none" stroke="#253350" stroke-width="1" />
    </pattern>
  </defs>

  <rect width="240" height="240" fill="url(#bpBg)" />
  <rect x="28" y="24" width="184" height="192" rx="16" fill="#0070f3" opacity="0.12" filter="blur(12px)" />

  <path d="M 44 24 L 168 24 L 208 64 L 208 200 A 16 16 0 0 1 192 216 L 44 216 A 16 16 0 0 1 28 200 L 28 40 A 16 16 0 0 1 44 24 Z" 
        fill="url(#sheetGrad)" stroke="#2f4066" stroke-width="1.5" />

  <g opacity="0.85">
    <path d="M 44 24 L 168 24 L 208 64 L 208 200 A 16 16 0 0 1 192 216 L 44 216 A 16 16 0 0 1 28 200 L 28 40 A 16 16 0 0 1 44 24 Z" 
          fill="url(#bpGridPattern)" />
  </g>

  <line x1="28" y1="104" x2="208" y2="104" stroke="#0070f3" stroke-width="1.8" opacity="0.6" />
  <line x1="28" y1="152" x2="208" y2="152" stroke="#0070f3" stroke-width="1.8" opacity="0.6" />
  <line x1="92" y1="24" x2="92" y2="216" stroke="#0070f3" stroke-width="1.8" opacity="0.6" />
  <line x1="140" y1="24" x2="140" y2="216" stroke="#0070f3" stroke-width="1.8" opacity="0.6" />

  <path d="M 168 24 L 168 56 A 8 8 0 0 0 176 64 L 208 64 Z" fill="url(#foldGrad)" stroke="#3b4f7a" stroke-width="1.2" />

  <path d="M 44 168 Q 92 88, 140 120 T 192 72" fill="none" stroke="#50e3c2" stroke-width="3.5" stroke-linecap="round" />

  <circle cx="140" cy="120" r="10" fill="#0070f3" opacity="0.3" />
  <circle cx="140" cy="120" r="5" fill="#ffffff" />
  <circle cx="140" cy="120" r="2.5" fill="#0070f3" />
</svg>
`;

// 3. Modern Pure Minimalist Quad
const minimalSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240">
  <defs>
    <radialGradient id="minGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#00DF8F" stop-opacity="0.25" />
      <stop offset="100%" stop-color="#000000" stop-opacity="0" />
    </radialGradient>
  </defs>

  <rect width="240" height="240" fill="#0a0a0c" />
  <circle cx="120" cy="120" r="100" fill="url(#minGlow)" />

  <rect x="20" y="20" width="200" height="200" rx="44" fill="#141417" stroke="#26262b" stroke-width="2" />

  <rect x="48" y="48" width="144" height="144" rx="12" fill="#1a1a20" stroke="#ffffff" stroke-width="2.5" />

  <g stroke="#ffffff" stroke-width="1.5" stroke-opacity="0.8">
    <line x1="84" y1="48" x2="84" y2="192" />
    <line x1="120" y1="48" x2="120" y2="192" stroke-width="2" stroke="#0070f3" />
    <line x1="156" y1="48" x2="156" y2="192" />

    <line x1="48" y1="84" x2="192" y2="84" />
    <line x1="48" y1="120" x2="192" y2="120" stroke-width="2" stroke="#0070f3" />
    <line x1="48" y1="156" x2="192" y2="156" />
  </g>

  <circle cx="84" cy="84" r="7" fill="#0070f3" />
  <circle cx="84" cy="84" r="3" fill="#ffffff" />

  <circle cx="120" cy="120" r="9" fill="#00DF8F" />
  <circle cx="120" cy="120" r="4" fill="#ffffff" />

  <circle cx="156" cy="156" r="7" fill="#0070f3" />
  <circle cx="156" cy="156" r="3" fill="#ffffff" />
</svg>
`;

function wrapHtml(svg) {
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html, body { width: 240px; height: 240px; overflow: hidden; background: #000; }
    svg { display: block; width: 240px; height: 240px; }
  </style>
</head>
<body>${svg}</body>
</html>`;
}

const publicDir = path.resolve('public');
const artifactDir = 'C:/Users/Abhisar Verma/.gemini/antigravity-ide/brain/cc93c8b8-f75c-428e-9230-d6ea262ae105';

const filesToGenerate = [
  {
    name: 'product-hunt-icon-240x240.png',
    svg: flagshipSvg,
    desc: 'Flagship Precision Grid (Recommended Product Hunt Icon)'
  },
  {
    name: 'product-hunt-icon-blueprint.png',
    svg: blueprintSvg,
    desc: 'Blueprint Graph Paper Sheet'
  },
  {
    name: 'product-hunt-icon-minimal.png',
    svg: minimalSvg,
    desc: 'Minimal High-Contrast Quad Matrix'
  }
];

for (const item of filesToGenerate) {
  const publicPath = path.join(publicDir, item.name);
  const artifactPath = path.join(artifactDir, item.name);
  const html = wrapHtml(item.svg);

  renderToPng(html, publicPath);
  fs.copyFileSync(publicPath, artifactPath);
  console.log(`Generated and copied ${item.name}`);
}

console.log('All icons generated successfully!');
