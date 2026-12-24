/**
 * Reusable visual & SVG manipulative renderers for Year 3 and Year 6 SATs topics.
 */

export function renderAnalogClockSVG(hour, minute, size = 188) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.44;
  const minAngle = (minute * 6 - 90) * (Math.PI / 180);
  const hourAngle = (((hour % 12) + minute / 60) * 30 - 90) * (Math.PI / 180);

  let ticks = '';
  for (let i = 0; i < 60; i++) {
    const a = (i * 6 - 90) * (Math.PI / 180);
    const isHour = i % 5 === 0;
    const r1 = isHour ? r * 0.84 : r * 0.91;
    const r2 = r * 0.96;
    ticks += `<line x1="${(cx + Math.cos(a) * r1).toFixed(1)}" y1="${(cy + Math.sin(a) * r1).toFixed(1)}" x2="${(cx + Math.cos(a) * r2).toFixed(1)}" y2="${(cy + Math.sin(a) * r2).toFixed(1)}" stroke="currentColor" stroke-width="${isHour ? 2.4 : 1}" opacity="${isHour ? 0.9 : 0.45}" />`;
  }

  let nums = '';
  for (let n = 1; n <= 12; n++) {
    const a = (n * 30 - 90) * (Math.PI / 180);
    const nr = r * 0.7;
    nums += `<text x="${(cx + Math.cos(a) * nr).toFixed(1)}" y="${(cy + Math.sin(a) * nr + 4.5).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">${n}</text>`;
  }

  const hx = cx + Math.cos(hourAngle) * (r * 0.48);
  const hy = cy + Math.sin(hourAngle) * (r * 0.48);
  const mx = cx + Math.cos(minAngle) * (r * 0.76);
  const my = cy + Math.sin(minAngle) * (r * 0.76);

  return `
    <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-label="Analog clock">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="var(--bg)" stroke="currentColor" stroke-width="3" />
      ${ticks}${nums}
      <line x1="${cx}" y1="${cy}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="currentColor" stroke-width="5.5" stroke-linecap="round" />
      <line x1="${cx}" y1="${cy}" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="var(--primary)" stroke-width="3.5" stroke-linecap="round" />
      <circle cx="${cx}" cy="${cy}" r="5" fill="var(--primary)" />
    </svg>
  `;
}

export function renderBaseTenHTML({ hundreds = 0, tens = 0, ones = 0 }) {
  const flats = Array.from({ length: Math.min(hundreds, 12) }, () => '<span class="b10-flat" title="100"></span>').join('');
  const rods = Array.from({ length: Math.min(tens, 20) }, () => '<span class="b10-rod" title="10"></span>').join('');
  const units = Array.from({ length: Math.min(ones, 25) }, () => '<span class="b10-unit" title="1"></span>').join('');

  return `
    <div class="b10-tray">
      ${hundreds > 0 ? `<div class="b10-group"><div class="brand-sub">Hundreds (${hundreds})</div><div class="b10-items">${flats}</div></div>` : ''}
      ${tens > 0 || hundreds === 0 ? `<div class="b10-group"><div class="brand-sub">Tens (${tens})</div><div class="b10-items">${rods || '<span class="brand-sub">0</span>'}</div></div>` : ''}
      <div class="b10-group"><div class="brand-sub">Ones (${ones})</div><div class="b10-items">${units || '<span class="brand-sub">0</span>'}</div></div>
    </div>
  `;
}

export function renderFractionCompareHTML({ num, den, eqNum, eqDen }) {
  const topPieces = Array.from({ length: den }, (_, i) => {
    const on = i < num;
    return `<div style="flex:1;height:28px;border-radius:6px;border:1px solid var(--border);background:${on ? 'var(--primary)' : 'var(--bg)'};color:${on ? 'var(--primary-fg)' : 'var(--muted)'};display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;">1/${den}</div>`;
  }).join('');

  let bottomRow = '';
  if (eqDen) {
    const botPieces = Array.from({ length: eqDen }, (_, i) => {
      const on = i < eqNum;
      return `<div style="flex:1;height:28px;border-radius:6px;border:1px solid var(--border);background:${on ? 'var(--success)' : 'var(--bg)'};color:${on ? '#fff' : 'var(--muted)'};display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;">1/${eqDen}</div>`;
    }).join('');
    bottomRow = `<div style="display:flex;gap:4px;margin-top:6px;">${botPieces}</div>`;
  }

  return `<div style="padding:8px;border-radius:10px;background:var(--surface-alt);"><div style="display:flex;gap:4px;">${topPieces}</div>${bottomRow}</div>`;
}

export function renderPerimeterGridSVG(width, height, unit = 'units') {
  const cell = 24;
  const cols = Math.max(width + 2, 10);
  const rows = Math.max(height + 2, 7);
  const W = cols * cell;
  const H = rows * cell;
  let gridLines = '';
  for (let x = 0; x <= cols; x++) {
    gridLines += `<line x1="${x * cell}" y1="0" x2="${x * cell}" y2="${H}" stroke="var(--border)" stroke-width="1" />`;
  }
  for (let y = 0; y <= rows; y++) {
    gridLines += `<line x1="0" y1="${y * cell}" x2="${W}" y2="${y * cell}" stroke="var(--border)" stroke-width="1" />`;
  }
  const rx = cell;
  const ry = cell;
  const rw = width * cell;
  const rh = height * cell;

  return `
    <svg width="100%" style="max-width:${W}px;" viewBox="0 0 ${W} ${H}" aria-label="Perimeter grid">
      ${gridLines}
      <rect x="${rx}" y="${ry}" width="${rw}" height="${rh}" fill="var(--accent-bg)" stroke="var(--primary)" stroke-width="3" />
      <text x="${rx + rw / 2}" y="${ry - 6}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--primary)">${width} ${unit}</text>
      <text x="${rx + rw + 8}" y="${ry + rh / 2 + 4}" font-size="12" font-weight="700" fill="var(--primary)">${height} ${unit}</text>
    </svg>
  `;
}

export function renderAngleSVG(degrees, baseRotation = 0) {
  const cx = baseRotation ? 105 : 75;
  const cy = baseRotation ? 82 : 120;
  const len = baseRotation ? 64 : 95;
  const rad = (-degrees * Math.PI) / 180;
  const x2 = cx + Math.cos(rad) * len;
  const y2 = cy + Math.sin(rad) * len;
  const arcR = 24;
  const ax = cx + Math.cos(rad) * arcR;
  const ay = cy + Math.sin(rad) * arcR;
  const squareMark = degrees === 90
    ? `<polyline points="${cx + 16},${cy} ${cx + 16},${cy - 16} ${cx},${cy - 16}" fill="none" stroke="var(--primary)" stroke-width="2" />`
    : `<path d="M ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 0 0 ${ax.toFixed(1)} ${ay.toFixed(1)}" fill="none" stroke="var(--primary)" stroke-width="2.5" />`;

  const body = `
      <line x1="${cx}" y1="${cy}" x2="${cx + len}" y2="${cy}" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" />
      <line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--primary)" stroke-width="3.5" stroke-linecap="round" />
      ${squareMark}
      <circle cx="${cx}" cy="${cy}" r="4" fill="currentColor" />
  `;

  return `
    <svg width="210" height="150" viewBox="0 0 210 150" aria-label="Angle diagram">
      ${baseRotation ? `<g transform="rotate(${baseRotation} ${cx} ${cy})">${body}</g>` : body}
    </svg>
  `;
}

export function renderLinePairSVG(lineKind) {
  if (lineKind === 'parallel') {
    return `
      <svg width="210" height="130" viewBox="0 0 210 130" aria-label="Parallel lines">
        <line x1="25" y1="45" x2="185" y2="25" stroke="var(--primary)" stroke-width="4" stroke-linecap="round" />
        <line x1="25" y1="90" x2="185" y2="70" stroke="var(--primary)" stroke-width="4" stroke-linecap="round" />
      </svg>
    `;
  }
  return `
    <svg width="210" height="130" viewBox="0 0 210 130" aria-label="Perpendicular lines">
      <line x1="30" y1="75" x2="180" y2="75" stroke="currentColor" stroke-width="4" stroke-linecap="round" />
      <line x1="105" y1="15" x2="105" y2="115" stroke="var(--primary)" stroke-width="4" stroke-linecap="round" />
      <polyline points="105,59 121,59 121,75" fill="none" stroke="var(--primary)" stroke-width="2" />
    </svg>
  `;
}

export function renderBarChartSVG(categories, values) {
  const maxV = Math.max(...values, 10);
  const ceilMax = Math.ceil(maxV / 4) * 4;
  const W = 320;
  const H = 190;
  const padL = 34;
  const padB = 30;
  const chartH = H - padB - 16;
  const chartW = W - padL - 14;
  const barW = 38;
  const gap = (chartW - categories.length * barW) / (categories.length + 1);

  let yLines = '';
  for (let s = 0; s <= 4; s++) {
    const val = Math.round((ceilMax / 4) * s);
    const y = 16 + chartH - (val / ceilMax) * chartH;
    yLines += `
      <line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - 10}" y2="${y.toFixed(1)}" stroke="var(--border)" stroke-width="1" />
      <text x="${padL - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="var(--muted)">${val}</text>
    `;
  }

  const bars = categories.map((cat, idx) => {
    const v = values[idx];
    const h = (v / ceilMax) * chartH;
    const x = padL + gap + idx * (barW + gap);
    const y = 16 + chartH - h;
    return `
      <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW}" height="${h.toFixed(1)}" rx="6" fill="var(--primary)" opacity="0.88" />
      <text x="${(x + barW / 2).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">${v}</text>
      <text x="${(x + barW / 2).toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="11" fill="currentColor">${cat}</text>
    `;
  }).join('');

  return `<svg width="100%" style="max-width:${W}px;" viewBox="0 0 ${W} ${H}" aria-label="Bar chart">${yLines}${bars}</svg>`;
}

export function renderMissingAnglePuzzleSVG(mode, given) {
  if (mode === 'line') {
    const a1 = given[0];
    const rad = (-a1 * Math.PI) / 180;
    const cx = 130;
    const cy = 115;
    const len = 85;
    const rx = cx + Math.cos(rad) * len;
    const ry = cy + Math.sin(rad) * len;
    return `
      <svg width="260" height="145" viewBox="0 0 260 145" aria-label="Angles on straight line">
        <line x1="25" y1="${cy}" x2="235" y2="${cy}" stroke="currentColor" stroke-width="3.5" />
        <line x1="${cx}" y1="${cy}" x2="${rx.toFixed(1)}" y2="${ry.toFixed(1)}" stroke="var(--primary)" stroke-width="3.5" />
        <text x="${cx + 42}" y="${cy - 18}" font-size="14" font-weight="700" fill="var(--primary)">${a1}°</text>
        <text x="${cx - 54}" y="${cy - 18}" font-size="14" font-weight="700" fill="var(--warning)">x°</text>
      </svg>
    `;
  }
  return `
    <svg width="260" height="160" viewBox="0 0 260 160" aria-label="Triangle missing angle">
      <polygon points="40,135 220,135 145,25" fill="var(--accent-bg)" stroke="currentColor" stroke-width="3" />
      <text x="72" y="124" font-size="13" font-weight="700" fill="var(--primary)">${given[0]}°</text>
      <text x="175" y="124" font-size="13" font-weight="700" fill="var(--primary)">${given[1]}°</text>
      <text x="139" y="54" font-size="14" font-weight="800" fill="var(--warning)">x°</text>
    </svg>
  `;
}

export function renderRatioBarHTML({ rA, rB, partVal }) {
  const rowA = Array.from({ length: rA }, () => `<span class="ratio-cell" style="background:var(--primary);color:var(--primary-fg);">${partVal ?? '?'}</span>`).join('');
  const rowB = Array.from({ length: rB }, () => `<span class="ratio-cell" style="background:var(--success);color:#fff;">${partVal ?? '?'}</span>`).join('');
  return `
    <div style="display:flex;flex-direction:column;gap:8px;padding:10px;border-radius:10px;background:var(--bg);border:1px solid var(--border);">
      <div style="display:flex;align-items:center;gap:6px;"><span class="brand-sub" style="width:46px;">Part A</span>${rowA}</div>
      <div style="display:flex;align-items:center;gap:6px;"><span class="brand-sub" style="width:46px;">Part B</span>${rowB}</div>
    </div>
  `;
}

export function renderLineGraphSVG(labels, values) {
  const maxV = Math.max(...values, 24);
  const W = 320;
  const H = 180;
  const padL = 34;
  const padB = 28;
  const plotW = W - padL - 20;
  const plotH = H - padB - 18;

  let grid = '';
  for (let i = 0; i <= 4; i++) {
    const val = Math.round((maxV / 4) * i);
    const y = 14 + plotH - (val / maxV) * plotH;
    grid += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - 14}" y2="${y.toFixed(1)}" stroke="var(--border)" />
             <text x="${padL - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="var(--muted)">${val}</text>`;
  }

  const pts = values.map((v, idx) => {
    const x = padL + (idx / (values.length - 1)) * plotW;
    const y = 14 + plotH - (v / maxV) * plotH;
    return { x, y, v, lbl: labels[idx] };
  });

  const poly = pts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const dots = pts.map(p => `
    <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.5" fill="var(--primary)" />
    <text x="${p.x.toFixed(1)}" y="${(p.y - 8).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">${p.v}°</text>
    <text x="${p.x.toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="11" fill="var(--muted)">${p.lbl}</text>
  `).join('');

  return `<svg width="100%" style="max-width:${W}px;" viewBox="0 0 ${W} ${H}" aria-label="Line graph">${grid}<polyline points="${poly}" fill="none" stroke="var(--primary)" stroke-width="3" />${dots}</svg>`;
}

export function renderPieChartSVG(slices) {
  const cx = 80;
  const cy = 80;
  const r = 64;
  let acc = -90;
  const paths = slices.map(s => {
    const sweep = (s.pct / 100) * 360;
    const startRad = (acc * Math.PI) / 180;
    const endRad = ((acc + sweep) * Math.PI) / 180;
    const x1 = cx + Math.cos(startRad) * r;
    const y1 = cy + Math.sin(startRad) * r;
    const x2 = cx + Math.cos(endRad) * r;
    const y2 = cy + Math.sin(endRad) * r;
    const large = sweep > 180 ? 1 : 0;
    acc += sweep;
    return `<path d="M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${s.color}" stroke="var(--surface)" stroke-width="2" />`;
  }).join('');

  const legend = slices.map(s => `
    <div style="display:flex;align-items:center;gap:8px;font-size:0.88rem;">
      <span style="width:12px;height:12px;border-radius:3px;background:${s.color};display:inline-block;"></span>
      <span><strong>${s.label}:</strong> ${s.pct}%</span>
    </div>
  `).join('');

  return `
    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:20px;">
      <svg width="160" height="160" viewBox="0 0 160 160" aria-label="Pie chart">${paths}</svg>
      <div style="display:flex;flex-direction:column;gap:8px;">${legend}</div>
    </div>
  `;
}

export function renderCoordinateGridSVG(startPoint, pickedPoint) {
  const size = 260;
  const pad = 20;
  const step = (size - pad * 2) / 10; // -5..5
  const toPx = (x, y) => ({
    px: pad + (x + 5) * step,
    py: pad + (5 - y) * step
  });

  let grid = '';
  for (let v = -5; v <= 5; v++) {
    const p = toPx(v, 0);
    const py = toPx(0, v);
    const isAxis = v === 0;
    grid += `<line x1="${p.px}" y1="${pad}" x2="${p.px}" y2="${size - pad}" stroke="${isAxis ? 'currentColor' : 'var(--border)'}" stroke-width="${isAxis ? 2 : 1}" />`;
    grid += `<line x1="${pad}" y1="${py.py}" x2="${size - pad}" y2="${py.py}" stroke="${isAxis ? 'currentColor' : 'var(--border)'}" stroke-width="${isAxis ? 2 : 1}" />`;
    if (v !== 0 && v % 2 === 0) {
      grid += `<text x="${p.px}" y="${toPx(0, 0).py + 12}" text-anchor="middle" font-size="10" fill="var(--muted)">${v}</text>`;
      grid += `<text x="${toPx(0, 0).px - 10}" y="${py.py + 3}" text-anchor="end" font-size="10" fill="var(--muted)">${v}</text>`;
    }
  }

  let targets = '';
  for (let x = -5; x <= 5; x++) {
    for (let y = -5; y <= 5; y++) {
      const { px, py } = toPx(x, y);
      const isPicked = pickedPoint && pickedPoint.x === x && pickedPoint.y === y;
      targets += `<circle cx="${px}" cy="${py}" r="${isPicked ? 6 : 8}" fill="${isPicked ? 'var(--success)' : 'transparent'}" class="coord-target" data-coord-x="${x}" data-coord-y="${y}" style="cursor:pointer;" />`;
    }
  }

  const sp = toPx(startPoint.x, startPoint.y);
  const startDot = `
    <circle cx="${sp.px}" cy="${sp.py}" r="5.5" fill="var(--primary)" />
    <text x="${sp.px + 8}" y="${sp.py - 6}" font-size="11" font-weight="700" fill="var(--primary)">P (${startPoint.x}, ${startPoint.y})</text>
  `;

  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-label="4-quadrant coordinate grid">${grid}${startDot}${targets}</svg>`;
}

export function renderAreaPartitionSVG({ topParts, leftParts, highlightRow = null, showProducts = true }) {
  const padL = 54;
  const padT = 34;
  const totalTop = topParts.reduce((s, n) => s + n, 0) || 1;
  const totalLeft = leftParts.reduce((s, n) => s + n, 0) || 1;
  const W = 320;
  const H = leftParts.length > 1 ? 186 : 124;
  const innerW = W - padL - 16;
  const innerH = H - padT - 16;

  let xOff = padL;
  const cols = topParts.map(val => {
    const w = Math.max(58, (val / totalTop) * innerW);
    const col = { val, x: xOff, w };
    xOff += w;
    return col;
  });
  const totalColW = xOff - padL;
  const scaleX = innerW / totalColW;
  cols.forEach(c => {
    c.x = padL + (c.x - padL) * scaleX;
    c.w *= scaleX;
  });

  let yOff = padT;
  const rows = leftParts.map((val, idx) => {
    const h = Math.max(42, (val / totalLeft) * innerH);
    const row = { val, idx, y: yOff, h };
    yOff += h;
    return row;
  });
  const totalRowH = yOff - padT;
  const scaleY = innerH / totalRowH;
  rows.forEach(r => {
    r.y = padT + (r.y - padT) * scaleY;
    r.h *= scaleY;
  });

  let svgParts = '';
  cols.forEach((c, ci) => {
    svgParts += `<text class="anim-flow-pop" style="animation-delay:${(ci * 0.14).toFixed(2)}s;" x="${(c.x + c.w / 2).toFixed(1)}" y="${padT - 10}" text-anchor="middle" font-size="13" font-weight="800" fill="var(--primary)">${c.val}</text>`;
  });
  rows.forEach((r, ri) => {
    svgParts += `<text class="anim-flow-pop" style="animation-delay:${(ri * 0.18).toFixed(2)}s;" x="${padL - 10}" y="${(r.y + r.h / 2 + 4).toFixed(1)}" text-anchor="end" font-size="13" font-weight="800" fill="var(--success)">${r.val}</text>`;
    cols.forEach((c, ci) => {
      const isActive = highlightRow === null || highlightRow === r.idx;
      const fill = highlightRow === r.idx
        ? 'var(--accent-bg)'
        : (ci === 0 ? 'var(--accent-bg)' : 'var(--success-bg)');
      const stroke = isActive ? 'var(--primary)' : 'var(--border)';
      const prod = c.val * r.val;
      const delay = isActive ? ((ri * cols.length + ci) * 0.18).toFixed(2) : '0';
      svgParts += `
        <g class="${isActive ? 'anim-flow-pop' : ''}" style="${isActive ? `animation-delay:${delay}s;` : ''}">
          <rect x="${c.x.toFixed(1)}" y="${r.y.toFixed(1)}" width="${c.w.toFixed(1)}" height="${r.h.toFixed(1)}"
                fill="${fill}" stroke="${stroke}" stroke-width="${isActive ? 2.5 : 1.5}" opacity="${isActive ? 1 : 0.45}" />
          <text x="${(c.x + c.w / 2).toFixed(1)}" y="${(r.y + r.h / 2 + 5).toFixed(1)}"
                text-anchor="middle" font-size="13" font-weight="800" fill="currentColor" opacity="${isActive ? 1 : 0.45}">
            ${showProducts ? `${c.val} × ${r.val} = ${prod}` : `${c.val} × ${r.val}`}
          </text>
        </g>
      `;
    });
  });

  return `<svg width="100%" style="max-width:${W}px;" viewBox="0 0 ${W} ${H}" aria-label="Area partitioning model">${svgParts}</svg>`;
}

export function renderOpenNumberLineSVG({ start, jumps }) {
  const W = 340;
  const H = 122;
  const padX = 28;
  const lineY = 82;
  const count = jumps.length;
  const stepW = (W - padX * 2) / Math.max(1, count);

  let running = start;
  const nodes = [{ val: start, x: padX }];
  jumps.forEach((j, i) => {
    running += j.delta;
    nodes.push({ val: running, x: padX + (i + 1) * stepW, label: j.label || `+${j.delta}` });
  });

  let arcs = '';
  for (let i = 0; i < count; i++) {
    const a = nodes[i];
    const b = nodes[i + 1];
    const midX = (a.x + b.x) / 2;
    const arcY = lineY - 46;
    const arcDelay = (i * 0.55 + 0.1).toFixed(2);
    const lblDelay = (i * 0.55 + 0.35).toFixed(2);
    arcs += `
      <path class="anim-draw-arc" pathLength="100" style="animation-delay:${arcDelay}s;"
            d="M ${a.x.toFixed(1)} ${lineY} Q ${midX.toFixed(1)} ${arcY} ${b.x.toFixed(1)} ${lineY}"
            fill="none" stroke="var(--primary)" stroke-width="2.5" />
      <text class="anim-flow-pop" style="animation-delay:${lblDelay}s;" x="${midX.toFixed(1)}" y="${arcY + 12}"
            text-anchor="middle" font-size="12" font-weight="800" fill="var(--primary)">${b.label}</text>
    `;
  }

  const ticks = nodes.map((n, idx) => `
    <g class="${idx > 0 ? 'anim-flow-pop' : ''}" style="${idx > 0 ? `animation-delay:${((idx - 1) * 0.55 + 0.45).toFixed(2)}s;` : ''}">
      <circle cx="${n.x.toFixed(1)}" cy="${lineY}" r="4.5" fill="currentColor" />
      <text x="${n.x.toFixed(1)}" y="${lineY + 20}" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">${n.val}</text>
    </g>
  `).join('');

  return `
    <svg width="100%" style="max-width:${W}px;" viewBox="0 0 ${W} ${H}" aria-label="Open number line jumps">
      <line x1="${padX - 10}" y1="${lineY}" x2="${W - padX + 10}" y2="${lineY}" stroke="currentColor" stroke-width="2.5" />
      ${arcs}${ticks}
    </svg>
  `;
}

export function renderSingaporeBarModelSVG({ totalLabel, rows }) {
  const W = 340;
  const rowH = 38;
  const padL = 62;
  const padR = 16;
  const topY = 30;
  const H = topY + rows.length * (rowH + 10) + 12;
  const maxParts = Math.max(...rows.map(r => r.parts), 1);
  const unitW = (W - padL - padR) / maxParts;

  let body = `
    <line x1="${padL}" y1="18" x2="${W - padR}" y2="18" stroke="currentColor" stroke-width="2" />
    <line x1="${padL}" y1="13" x2="${padL}" y2="23" stroke="currentColor" stroke-width="2" />
    <line x1="${W - padR}" y1="13" x2="${W - padR}" y2="23" stroke="currentColor" stroke-width="2" />
    <text x="${(padL + W - padR) / 2}" y="13" text-anchor="middle" font-size="12" font-weight="800" fill="var(--primary)">Total: ${totalLabel}</text>
  `;

  rows.forEach((r, ri) => {
    const y = topY + ri * (rowH + 10);
    body += `<text x="${padL - 8}" y="${y + rowH / 2 + 4}" text-anchor="end" font-size="12" font-weight="700" fill="currentColor">${r.label}</text>`;
    for (let p = 0; p < r.parts; p++) {
      const x = padL + p * unitW;
      const delay = ((ri * 0.25) + p * 0.1).toFixed(2);
      body += `
        <g class="anim-flow-pop" style="animation-delay:${delay}s;">
          <rect x="${x.toFixed(1)}" y="${y}" width="${(unitW - 3).toFixed(1)}" height="${rowH}" rx="6"
                fill="${r.color || 'var(--accent-bg)'}" stroke="var(--border)" stroke-width="1.5" />
          <text x="${(x + (unitW - 3) / 2).toFixed(1)}" y="${y + rowH / 2 + 5}" text-anchor="middle"
                font-size="12" font-weight="800" fill="${r.textColor || 'currentColor'}">${r.partValue ?? '?'}</text>
        </g>
      `;
    }
  });

  return `<svg width="100%" style="max-width:${W}px;" viewBox="0 0 ${W} ${H}" aria-label="Singapore bar model">${body}</svg>`;
}
