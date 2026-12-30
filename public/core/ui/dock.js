/**
 * Reusable Numpad + Pointer Scratchpad Dock for the Core Question Runner.
 */

export function renderDockHTML({
  dockMode = 'numpad',
  usesNumpad = false,
  isSpellInput = false,
  solvedCurrent = false,
  wrongAttemptOnCurrent = false,
  hasNext = false,
  isEvaluation = false
}) {
  const nextLabel = hasNext
    ? (isEvaluation ? 'Next Question →' : 'Next Problem →')
    : (isEvaluation ? 'View Gap Report →' : 'Finish Sprint →');

  return `
    <div class="card dock-card">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
        <div class="tab-switch">
          <button class="tab-btn ${dockMode === 'numpad' ? 'active' : ''}" data-dock="numpad">${usesNumpad ? 'Numpad' : 'Answer'}</button>
          <button class="tab-btn ${dockMode === 'scratch' ? 'active' : ''}" data-dock="scratch">Scratchpad</button>
        </div>
        <span class="brand-sub">${usesNumpad ? 'Touch or keyboard' : (isSpellInput ? 'Type word, then Check' : 'Select answer, then Check')}</span>
      </div>

      <div id="dock-numpad-panel" class="${dockMode === 'numpad' ? '' : 'hidden'}" style="display:flex;flex-direction:column;gap:10px;">
        ${usesNumpad ? `
          <div class="numpad-grid tabular-nums">
            ${['7', '8', '9', '4', '5', '6', '1', '2', '3'].map(k => `<button class="pad-key" data-pad="${k}">${k}</button>`).join('')}
            <button class="pad-key key-sm" id="pad-clear-btn">Clear</button>
            <button class="pad-key" data-pad="0">0</button>
            <button class="pad-key" id="pad-back-btn">⌫</button>
          </div>
        ` : `
          <div class="stat-box" style="text-align:center;">
            <div style="font-weight:700;margin-bottom:4px;">${isSpellInput ? 'Spelling Entry' : 'Interactive Selection'}</div>
            <div class="brand-sub">${isSpellInput ? 'Listen to the dictation and type your spelling on the left, then tap Check Answer.' : 'Choose your answer on the left, then tap Check Answer.'}</div>
            <button class="btn btn-sm" id="pad-clear-btn" style="margin-top:10px;">${isSpellInput ? 'Clear Word' : 'Reset Selection'}</button>
          </div>
        `}
        ${!solvedCurrent ? `<button class="btn btn-primary" id="check-answer-btn" style="min-height:52px;font-size:1rem;">Check Answer</button>` : ''}
        ${solvedCurrent ? `
          <button class="btn btn-primary" id="next-problem-btn" style="min-height:52px;font-size:1rem;background:var(--success);border-color:var(--success);">
            ${nextLabel}
          </button>
        ` : wrongAttemptOnCurrent ? `
          <button class="btn" id="skip-wrong-next-btn" style="min-height:46px;font-size:0.95rem;">
            ${isEvaluation ? `Record Gap &amp; ${nextLabel}` : `Skip &amp; ${nextLabel}`}
          </button>
        ` : ''}
      </div>

      <div id="dock-scratch-panel" class="${dockMode === 'scratch' ? '' : 'hidden'}" style="display:flex;flex-direction:column;gap:8px;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="brand-sub">Work it out with finger, mouse, or stylus</span>
          <div style="display:flex;gap:6px;">
            <button class="btn btn-sm" id="scratch-undo-btn">Undo</button>
            <button class="btn btn-sm" id="scratch-clear-btn">Clear</button>
          </div>
        </div>
        <canvas id="scratch-canvas" class="scratch-canvas" width="420" height="260"></canvas>
      </div>
    </div>
  `;
}

export function setupScratchpad(strokesRef, redrawFn) {
  const canvas = document.getElementById('scratch-canvas');
  if (!canvas) return;
  let drawing = false;
  let activeStroke = null;
  const pos = e => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height
    };
  };
  canvas.onpointerdown = e => {
    drawing = true;
    canvas.setPointerCapture(e.pointerId);
    activeStroke = [pos(e)];
    strokesRef.push(activeStroke);
  };
  canvas.onpointermove = e => {
    if (!drawing || !activeStroke) return;
    activeStroke.push(pos(e));
    redrawFn();
  };
  canvas.onpointerup = () => { drawing = false; activeStroke = null; };
  canvas.onpointercancel = () => { drawing = false; activeStroke = null; };
  redrawFn();
}

export function redrawScratchpad(strokesRef) {
  const canvas = document.getElementById('scratch-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const color = getComputedStyle(document.documentElement).getPropertyValue('--text').trim() || '#222222';
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  strokesRef.forEach(pts => {
    if (pts.length < 2) return;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.stroke();
  });
}
