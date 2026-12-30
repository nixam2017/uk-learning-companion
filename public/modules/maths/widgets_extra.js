/**
 * Additional lightweight, accessible SVG visual helpers for Year 3 & Year 6 Maths
 * (Roman clocks, pictograms, tally charts, tenths bars, 3D solids, lines, circles,
 * vertically opposite/360° angles, parallelograms, scale rectangles, and 3D nets).
 */

import { escapeHTML } from '../../core/contracts.js';

const ROMAN_CLOCK_NUMS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export function renderRomanClockSVG(hour, minute, size = 188) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.44;
  const minAngle = (minute * 6 - 90) * (Math.PI / 180);
  const hourAngle = (((hour % 12) + minute / 60) * 30 - 90) * (Math.PI / 180);

  let ticks = '';
  for (let i = 0; i < 60; i++) {
    const a = (i * 6 - 90) * (Math.PI / 180);
    const isHour = i % 5 === 0;
    const r1 = isHour ? r * 0.85 : r * 0.91;
    const r2 = r * 0.96;
    ticks += `<line x1="${(cx + Math.cos(a) * r1).toFixed(1)}" y1="${(cy + Math.sin(a) * r1).toFixed(1)}" x2="${(cx + Math.cos(a) * r2).toFixed(1)}" y2="${(cy + Math.sin(a) * r2).toFixed(1)}" stroke="currentColor" stroke-width="${isHour ? 2.2 : 1}" opacity="${isHour ? 0.85 : 0.4}" />`;
  }

  let nums = '';
  for (let idx = 0; idx < 12; idx++) {
    const a = (idx * 30 - 90) * (Math.PI / 180);
    const nr = r * 0.69;
    nums += `<text x="${(cx + Math.cos(a) * nr).toFixed(1)}" y="${(cy + Math.sin(a) * nr + 4).toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="800" fill="currentColor">${ROMAN_CLOCK_NUMS[idx]}</text>`;
  }

  const hx = cx + Math.cos(hourAngle) * (r * 0.46);
  const hy = cy + Math.sin(hourAngle) * (r * 0.46);
  const mx = cx + Math.cos(minAngle) * (r * 0.74);
  const my = cy + Math.sin(minAngle) * (r * 0.74);

  return `
    <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-label="Roman numeral clock">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="var(--bg)" stroke="currentColor" stroke-width="3" />
      ${ticks}${nums}
      <line x1="${cx}" y1="${cy}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="currentColor" stroke-width="5.2" stroke-linecap="round" />
      <line x1="${cx}" y1="${cy}" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="var(--primary)" stroke-width="3.2" stroke-linecap="round" />
      <circle cx="${cx}" cy="${cy}" r="5" fill="var(--primary)" />
    </svg>
  `;
}

export function renderPictogramHTML({ categories = [], values = [], scale = 2, symbol = '★' }) {
  const rows = categories.map((cat, i) => {
    const v = values[i] || 0;
    const full = Math.floor(v / scale);
    const rem = v % scale;
    const icons = `${escapeHTML(symbol)} `.repeat(full).trim() + (rem > 0 ? ' ½' : '');
    return `
      <tr>
        <th style="text-align:left;padding:6px 10px;border-bottom:1px solid var(--border);font-size:0.92rem;">${escapeHTML(cat)}</th>
        <td style="padding:6px 10px;border-bottom:1px solid var(--border);font-size:1.15rem;letter-spacing:2px;color:var(--primary);">${icons || '—'}</td>
      </tr>
    `;
  }).join('');

  return `
    <div style="width:100%;max-width:420px;margin:6px auto;border:2px solid var(--border);border-radius:12px;overflow:hidden;background:var(--surface);">
      <table style="width:100%;border-collapse:collapse;">
        <tbody>${rows}</tbody>
      </table>
      <div style="padding:7px 10px;font-size:0.84rem;font-weight:700;background:var(--bg);text-align:center;">
        Key: ${escapeHTML(symbol)} = ${scale} items &nbsp;·&nbsp; ½ = ${scale / 2} item${scale / 2 === 1 ? '' : 's'}
      </div>
    </div>
  `;
}

export function renderTallyTableHTML({ categories = [], values = [] }) {
  function tallySVG(n) {
    const groups = Math.floor(n / 5);
    const rem = n % 5;
    let x = 4;
    let out = '';
    for (let g = 0; g < groups; g++) {
      for (let i = 0; i < 4; i++) {
        out += `<line x1="${x + i * 5}" y1="3" x2="${x + i * 5}" y2="21" stroke="currentColor" stroke-width="2" stroke-linecap="round" />`;
      }
      out += `<line x1="${x - 2}" y1="19" x2="${x + 17}" y2="5" stroke="var(--primary)" stroke-width="2.1" stroke-linecap="round" />`;
      x += 26;
    }
    for (let r = 0; r < rem; r++) {
      out += `<line x1="${x + r * 5}" y1="3" x2="${x + r * 5}" y2="21" stroke="currentColor" stroke-width="2" stroke-linecap="round" />`;
    }
    const w = Math.max(40, x + rem * 5 + 6);
    return `<svg width="${w}" height="24" viewBox="0 0 ${w} 24" aria-label="Tally marks">${out}</svg>`;
  }

  const rows = categories.map((cat, i) => `
    <tr>
      <th style="text-align:left;padding:6px 10px;border-bottom:1px solid var(--border);font-size:0.92rem;">${escapeHTML(cat)}</th>
      <td style="padding:6px 10px;border-bottom:1px solid var(--border);">${tallySVG(values[i] || 0)}</td>
    </tr>
  `).join('');

  return `
    <div style="width:100%;max-width:420px;margin:6px auto;border:2px solid var(--border);border-radius:12px;overflow:hidden;background:var(--surface);">
      <table style="width:100%;border-collapse:collapse;">
        <thead>
          <tr style="background:var(--bg);font-size:0.8rem;">
            <th style="text-align:left;padding:6px 10px;border-bottom:1px solid var(--border);">Category</th>
            <th style="text-align:left;padding:6px 10px;border-bottom:1px solid var(--border);">Tally (group of 5 crossed)</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
}

export function renderTenthsBarSVG(filled, total = 10) {
  const w = 280;
  const h = 48;
  const cellW = (w - 20) / total;
  let cells = '';
  for (let i = 0; i < total; i++) {
    const on = i < filled;
    cells += `<rect x="${(10 + i * cellW).toFixed(1)}" y="8" width="${(cellW - 2).toFixed(1)}" height="32" rx="4" fill="${on ? 'var(--primary)' : 'var(--bg)'}" stroke="currentColor" stroke-width="1.5" />`;
  }
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-label="${filled} tenths shaded">${cells}</svg>`;
}

export function renderHVLineSVG(kind = 'horizontal') {
  if (kind === 'vertical') {
    return `
      <svg width="210" height="120" viewBox="0 0 210 120" aria-label="Vertical line">
        <line x1="20" y1="106" x2="190" y2="106" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4" />
        <line x1="105" y1="14" x2="105" y2="106" stroke="var(--primary)" stroke-width="5" stroke-linecap="round" />
        <rect x="105" y="94" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.6" />
      </svg>
    `;
  }
  return `
    <svg width="210" height="120" viewBox="0 0 210 120" aria-label="Horizontal line">
      <line x1="24" y1="64" x2="186" y2="64" stroke="var(--primary)" stroke-width="5" stroke-linecap="round" />
      <text x="105" y="92" text-anchor="middle" font-size="11" fill="#64748b" font-weight="700">level with the horizon</text>
    </svg>
  `;
}

export function render3DShapeSVG(shapeId) {
  const s = 'stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"';
  switch (shapeId) {
    case 'cube':
      return `<svg width="160" height="130" viewBox="0 0 160 130" aria-label="Cube">
        <polygon points="35,45 95,45 95,105 35,105" fill="#dbeafe" ${s}/>
        <polygon points="35,45 65,20 125,20 95,45" fill="#bfdbfe" ${s}/>
        <polygon points="95,45 125,20 125,80 95,105" fill="#93c5fd" ${s}/>
      </svg>`;
    case 'cuboid':
      return `<svg width="190" height="130" viewBox="0 0 190 130" aria-label="Cuboid">
        <polygon points="22,52 126,52 126,104 22,104" fill="#dcfce7" ${s}/>
        <polygon points="22,52 58,24 162,24 126,52" fill="#bbf7d0" ${s}/>
        <polygon points="126,52 162,24 162,76 126,104" fill="#86efac" ${s}/>
      </svg>`;
    case 'cylinder':
      return `<svg width="150" height="130" viewBox="0 0 150 130" aria-label="Cylinder">
        <path d="M35,34 L35,94 A40,14 0 0,0 115,94 L115,34 Z" fill="#fef3c7" ${s}/>
        <ellipse cx="75" cy="34" rx="40" ry="14" fill="#fde68a" ${s}/>
      </svg>`;
    case 'cone':
      return `<svg width="150" height="130" viewBox="0 0 150 130" aria-label="Cone">
        <path d="M75,18 L32,96 A43,14 0 0,0 118,96 Z" fill="#fae8ff" ${s}/>
        <ellipse cx="75" cy="96" rx="43" ry="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="4 3"/>
      </svg>`;
    case 'square_pyramid':
      return `<svg width="160" height="130" viewBox="0 0 160 130" aria-label="Square-based pyramid">
        <polygon points="80,18 28,96 92,108" fill="#fed7aa" ${s}/>
        <polygon points="80,18 92,108 134,88" fill="#fdba74" ${s}/>
        <line x1="28" y1="96" x2="70" y2="76" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4 3"/>
        <line x1="70" y1="76" x2="134" y2="88" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4 3"/>
        <line x1="70" y1="76" x2="80" y2="18" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4 3"/>
      </svg>`;
    case 'triangular_prism':
      return `<svg width="190" height="130" viewBox="0 0 190 130" aria-label="Triangular prism">
        <polygon points="24,98 76,30 100,98" fill="#e0e7ff" ${s}/>
        <polygon points="76,30 144,24 168,90 100,98" fill="#c7d2fe" ${s}/>
        <line x1="24" y1="98" x2="168" y2="90" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4 3"/>
      </svg>`;
    default: // sphere
      return `<svg width="150" height="130" viewBox="0 0 150 130" aria-label="Sphere">
        <circle cx="75" cy="65" r="46" fill="#e0f2fe" ${s}/>
        <ellipse cx="75" cy="65" rx="46" ry="15" fill="none" stroke="#0284c7" stroke-width="1.6" stroke-dasharray="4 3"/>
      </svg>`;
  }
}

export function renderCirclePartsSVG(highlight = 'radius') {
  const isR = highlight === 'radius';
  const isD = highlight === 'diameter';
  const isC = highlight === 'circumference';
  return `
    <svg width="200" height="180" viewBox="0 0 200 180" aria-label="Circle diagram">
      <circle cx="100" cy="90" r="68" fill="var(--bg)" stroke="${isC ? '#dc2626' : 'currentColor'}" stroke-width="${isC ? 5 : 2.5}" />
      ${isD ? `<line x1="32" y1="90" x2="168" y2="90" stroke="#2563eb" stroke-width="4.5" stroke-linecap="round" />` : ''}
      ${isR ? `<line x1="100" y1="90" x2="168" y2="90" stroke="#16a34a" stroke-width="4.5" stroke-linecap="round" />` : ''}
      <circle cx="100" cy="90" r="4.5" fill="currentColor" />
      <text x="100" y="108" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">centre</text>
    </svg>
  `;
}

export function renderExtraAngleSVG(mode, given = []) {
  if (mode === 'opposite') {
    const g = given[0] || 65;
    return `
      <svg width="240" height="160" viewBox="0 0 240 160" aria-label="Vertically opposite angles">
        <line x1="25" y1="130" x2="215" y2="30" stroke="currentColor" stroke-width="3" />
        <line x1="40" y1="30" x2="200" y2="130" stroke="currentColor" stroke-width="3" />
        <circle cx="120" cy="80" r="3" fill="currentColor" />
        <text x="72" y="84" text-anchor="middle" font-size="14" font-weight="800" fill="#2563eb">${g}°</text>
        <text x="168" y="84" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">x°</text>
      </svg>
    `;
  }
  // angles around a point (360°)
  const [a = 120, b = 110] = given;
  return `
    <svg width="240" height="175" viewBox="0 0 240 175" aria-label="Angles around a point">
      <line x1="120" y1="90" x2="205" y2="90" stroke="currentColor" stroke-width="3" />
      <line x1="120" y1="90" x2="72" y2="26" stroke="currentColor" stroke-width="3" />
      <line x1="120" y1="90" x2="62" y2="146" stroke="currentColor" stroke-width="3" />
      <circle cx="120" cy="90" r="24" fill="none" stroke="var(--primary)" stroke-width="2" stroke-dasharray="4 3" />
      <text x="150" y="56" font-size="13" font-weight="800" fill="#2563eb">${a}°</text>
      <text x="56" y="92" font-size="13" font-weight="800" fill="#2563eb">${b}°</text>
      <text x="148" y="138" font-size="14" font-weight="800" fill="#dc2626">x°</text>
    </svg>
  `;
}

export function renderParallelogramSVG(base, height, slant) {
  return `
    <svg width="260" height="145" viewBox="0 0 260 145" aria-label="Parallelogram dimensions">
      <polygon points="62,28 228,28 192,108 26,108" fill="#dbeafe" stroke="currentColor" stroke-width="2.5" />
      <line x1="62" y1="28" x2="62" y2="108" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5 4" />
      <rect x="62" y="96" width="12" height="12" fill="none" stroke="#dc2626" stroke-width="1.6" />
      <text x="112" y="128" text-anchor="middle" font-size="13" font-weight="800" fill="currentColor">base = ${base} cm</text>
      <text x="72" y="72" font-size="12" font-weight="800" fill="#dc2626">h = ${height} cm</text>
      <text x="218" y="74" font-size="11.5" font-weight="700" fill="#64748b">${slant} cm</text>
    </svg>
  `;
}

export function render3DNetSVG(netKind = 'cube') {
  const sq = (x, y, w = 28, h = 28, fill = '#dbeafe') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="currentColor" stroke-width="2" />`;
  if (netKind === 'cube') {
    return `<svg width="160" height="130" viewBox="0 0 160 130" aria-label="Net of a cube">
      ${sq(66, 10)}${sq(38, 38)}${sq(66, 38)}${sq(94, 38)}${sq(122, 38)}${sq(66, 66)}
    </svg>`;
  }
  if (netKind === 'cube_t') {
    return `<svg width="160" height="130" viewBox="0 0 160 130" aria-label="T-shaped net of a cube">
      ${sq(38, 14)}${sq(66, 14)}${sq(94, 14)}${sq(66, 42)}${sq(66, 70)}${sq(66, 98)}
    </svg>`;
  }
  if (netKind === 'cube_z') {
    return `<svg width="190" height="110" viewBox="0 0 190 110" aria-label="Zig-zag net of a cube">
      ${sq(14, 14)}${sq(42, 14)}${sq(42, 42)}${sq(70, 42)}${sq(98, 42)}${sq(98, 70)}
    </svg>`;
  }
  if (netKind === 'cylinder') {
    return `<svg width="200" height="135" viewBox="0 0 200 135" aria-label="Net of a cylinder">
      <rect x="42" y="42" width="116" height="50" fill="#fef3c7" stroke="currentColor" stroke-width="2" />
      <circle cx="100" cy="24" r="18" fill="#fde68a" stroke="currentColor" stroke-width="2" />
      <circle cx="100" cy="110" r="18" fill="#fde68a" stroke="currentColor" stroke-width="2" />
    </svg>`;
  }
  if (netKind === 'cone') {
    return `<svg width="180" height="135" viewBox="0 0 180 135" aria-label="Net of a cone">
      <path d="M90,12 L34,76 A70,70 0 0,0 146,76 Z" fill="#fae8ff" stroke="currentColor" stroke-width="2" />
      <circle cx="90" cy="104" r="22" fill="#f5d0fe" stroke="currentColor" stroke-width="2" />
    </svg>`;
  }
  if (netKind === 'tetrahedron') {
    return `<svg width="170" height="130" viewBox="0 0 170 130" aria-label="Net of a triangular-based pyramid">
      <polygon points="85,14 45,84 125,84" fill="#ffedd5" stroke="currentColor" stroke-width="2"/>
      <polygon points="85,14 15,84 45,84" fill="#fed7aa" stroke="currentColor" stroke-width="2"/>
      <polygon points="85,14 125,84 155,84" fill="#fed7aa" stroke="currentColor" stroke-width="2"/>
      <polygon points="45,84 125,84 85,124" fill="#fdba74" stroke="currentColor" stroke-width="2"/>
    </svg>`;
  }
  if (netKind === 'cuboid') {
    return `<svg width="210" height="130" viewBox="0 0 210 130" aria-label="Net of a cuboid">
      ${sq(64, 14, 48, 22, '#dcfce7')}
      ${sq(16, 36, 48, 44, '#bbf7d0')}
      ${sq(64, 36, 48, 44, '#dcfce7')}
      ${sq(112, 36, 48, 44, '#bbf7d0')}
      ${sq(160, 36, 40, 44, '#dcfce7')}
      ${sq(64, 80, 48, 22, '#dcfce7')}
    </svg>`;
  }
  if (netKind === 'square_pyramid') {
    return `<svg width="160" height="140" viewBox="0 0 160 140" aria-label="Net of a square-based pyramid">
      ${sq(60, 50, 40, 40, '#fed7aa')}
      <polygon points="60,50 100,50 80,10" fill="#ffedd5" stroke="currentColor" stroke-width="2"/>
      <polygon points="60,90 100,90 80,130" fill="#ffedd5" stroke="currentColor" stroke-width="2"/>
      <polygon points="60,50 60,90 20,70" fill="#ffedd5" stroke="currentColor" stroke-width="2"/>
      <polygon points="100,50 100,90 140,70" fill="#ffedd5" stroke="currentColor" stroke-width="2"/>
    </svg>`;
  }
  // triangular prism
  return `<svg width="190" height="130" viewBox="0 0 190 130" aria-label="Net of a triangular prism">
    ${sq(30, 38, 42, 54, '#e0e7ff')}
    ${sq(72, 38, 46, 54, '#c7d2fe')}
    ${sq(118, 38, 42, 54, '#e0e7ff')}
    <polygon points="72,38 118,38 95,6" fill="#eef2ff" stroke="currentColor" stroke-width="2"/>
    <polygon points="72,92 118,92 95,124" fill="#eef2ff" stroke="currentColor" stroke-width="2"/>
  </svg>`;
}

export function renderScalePairSVG(w1, h1, sf) {
  return `
    <svg width="260" height="120" viewBox="0 0 260 120" aria-label="Similar rectangles">
      <rect x="18" y="42" width="52" height="36" fill="#dbeafe" stroke="currentColor" stroke-width="2" />
      <text x="44" y="96" text-anchor="middle" font-size="11.5" font-weight="700">${w1} cm</text>
      <text x="12" y="64" text-anchor="end" font-size="11.5" font-weight="700">${h1}</text>
      <text x="102" y="64" text-anchor="middle" font-size="15" font-weight="800" fill="var(--primary)">× ${sf} →</text>
      <rect x="132" y="20" width="104" height="72" fill="#dcfce7" stroke="currentColor" stroke-width="2.4" />
      <text x="184" y="108" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">? cm</text>
      <text x="126" y="60" text-anchor="end" font-size="11.5" font-weight="700">${h1 * sf}</text>
    </svg>
  `;
}
