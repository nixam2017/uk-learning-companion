/**
 * Inline SVG Block Flowcharts, Packet Networks & Variable Traces for KS2 Computing.
 */

export function renderComputingDiagramSVG(kind) {
  switch (kind) {
    case 'algo_sequence':
      return `
        <svg viewBox="0 0 380 128" width="100%" style="max-width:400px;" aria-label="Algorithm sequence steps and debug loop">
          <rect x="18" y="34" width="96" height="46" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="2" class="anim-flow-pop" />
          <text x="66" y="54" text-anchor="middle" font-size="10.5" font-weight="800" fill="#5b21b6">1. Plan</text>
          <text x="66" y="70" text-anchor="middle" font-size="9.5" fill="var(--text)">Decompose steps</text>
          <text x="128" y="61" font-size="14" font-weight="900" fill="var(--primary)">→</text>

          <rect x="142" y="34" width="96" height="46" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2" class="anim-flow-pop" style="animation-delay:0.25s;" />
          <text x="190" y="54" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">2. Sequence</text>
          <text x="190" y="70" text-anchor="middle" font-size="9.5" fill="var(--text)">Exact order rules</text>
          <text x="252" y="61" font-size="14" font-weight="900" fill="var(--primary)">→</text>

          <rect x="266" y="34" width="96" height="46" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2" class="anim-flow-pop" style="animation-delay:0.5s;" />
          <text x="314" y="54" text-anchor="middle" font-size="10.5" font-weight="800" fill="#166534">3. Debug</text>
          <text x="314" y="70" text-anchor="middle" font-size="9.5" fill="var(--text)">Test &amp; fix errors</text>
        </svg>
      `;

    case 'loop_flow':
      return `
        <svg viewBox="0 0 380 132" width="100%" style="max-width:400px;" aria-label="Repetition loop vs repeated blocks">
          <rect x="24" y="20" width="142" height="90" rx="10" fill="var(--warning-bg)" stroke="#d97706" />
          <text x="95" y="40" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">Long Code (8 blocks)</text>
          <text x="95" y="60" text-anchor="middle" font-size="9.5" fill="var(--text)">Move 50 · Turn 90°</text>
          <text x="95" y="75" text-anchor="middle" font-size="9.5" fill="var(--text)">Move 50 · Turn 90°</text>
          <text x="95" y="90" text-anchor="middle" font-size="9.5" fill="var(--text)">... ×4 times manually!</text>

          <text x="188" y="68" text-anchor="middle" font-size="16" font-weight="900" fill="#7c3aed">⇒</text>

          <rect x="210" y="20" width="148" height="90" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="2" class="anim-flow-pulse" />
          <text x="284" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#5b21b6">REPEAT 4 TIMES {</text>
          <text x="284" y="64" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">  Move 50 steps</text>
          <text x="284" y="80" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">  Turn right 90°</text>
          <text x="284" y="98" text-anchor="middle" font-size="10.5" font-weight="800" fill="#5b21b6">}  (Crisp Square!)</text>
        </svg>
      `;

    case 'hardware_network':
      return `
        <svg viewBox="0 0 380 132" width="100%" style="max-width:400px;" aria-label="Input Processing Output cycle">
          <rect x="18" y="32" width="96" height="58" rx="10" fill="#e0f2fe" stroke="#0284c7" class="anim-flow-pop" />
          <text x="66" y="54" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">INPUTS</text>
          <text x="66" y="72" text-anchor="middle" font-size="9" fill="var(--text)">Keyboard, Mic, Sensor</text>
          <text x="128" y="64" font-size="14" font-weight="900" fill="var(--primary)">→</text>

          <rect x="142" y="32" width="96" height="58" rx="10" fill="#ede9fe" stroke="#7c3aed" class="anim-flow-pop" style="animation-delay:0.25s;" />
          <text x="190" y="54" text-anchor="middle" font-size="10.5" font-weight="800" fill="#5b21b6">PROCESS</text>
          <text x="190" y="72" text-anchor="middle" font-size="9" fill="var(--text)">CPU executes rules</text>
          <text x="252" y="64" font-size="14" font-weight="900" fill="var(--primary)">→</text>

          <rect x="266" y="32" width="96" height="58" rx="10" fill="#dcfce7" stroke="#16a34a" class="anim-flow-pop" style="animation-delay:0.5s;" />
          <text x="314" y="54" text-anchor="middle" font-size="10.5" font-weight="800" fill="#166534">OUTPUTS</text>
          <text x="314" y="72" text-anchor="middle" font-size="9" fill="var(--text)">Screen, Speaker, LED</text>
        </svg>
      `;

    case 'selection_variable':
      return `
        <svg viewBox="0 0 380 138" width="100%" style="max-width:400px;" aria-label="Selection branching If Else and Score variable">
          <rect x="120" y="10" width="140" height="32" rx="8" fill="#fef3c7" stroke="#d97706" class="anim-flow-pop" />
          <text x="190" y="30" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">score = 10  (Variable Box)</text>
          <line x1="190" y1="42" x2="190" y2="56" stroke="var(--text)" stroke-width="2" />
          <rect x="108" y="56" width="164" height="28" rx="14" fill="#ede9fe" stroke="#7c3aed" stroke-width="2" />
          <text x="190" y="74" text-anchor="middle" font-size="10" font-weight="800" fill="#5b21b6">IF touching star? (Condition)</text>
          <line x1="145" y1="84" x2="88" y2="102" stroke="#16a34a" stroke-width="2" />
          <line x1="235" y1="84" x2="292" y2="102" stroke="#dc2626" stroke-width="2" />
          <rect x="20" y="102" width="136" height="26" rx="6" fill="#dcfce7" stroke="#16a34a" />
          <text x="88" y="119" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">TRUE → score = score + 5</text>
          <rect x="224" y="102" width="136" height="26" rx="6" fill="#fee2e2" stroke="#dc2626" />
          <text x="292" y="119" text-anchor="middle" font-size="9.5" font-weight="700" fill="#991b1b">ELSE → stay at 10</text>
        </svg>
      `;

    case 'internet_packets':
      return `
        <svg viewBox="0 0 380 132" width="100%" style="max-width:400px;" aria-label="Internet packet routing and WWW">
          <rect x="16" y="34" width="84" height="58" rx="8" fill="#e0f2fe" stroke="#0284c7" />
          <text x="58" y="58" text-anchor="middle" font-size="10" font-weight="800" fill="#0369a1">Web Server</text>
          <text x="58" y="74" text-anchor="middle" font-size="9" fill="var(--muted)">Splits into packets</text>
          <rect x="128" y="24" width="42" height="22" rx="4" fill="#fde68a" stroke="#d97706" class="anim-flow-pop" />
          <text x="149" y="39" text-anchor="middle" font-size="9" font-weight="800">Pkt 1</text>
          <rect x="184" y="60" width="42" height="22" rx="4" fill="#fde68a" stroke="#d97706" class="anim-flow-pop" style="animation-delay:0.25s;" />
          <text x="205" y="75" text-anchor="middle" font-size="9" font-weight="800">Pkt 2</text>
          <rect x="128" y="92" width="42" height="22" rx="4" fill="#fde68a" stroke="#d97706" class="anim-flow-pop" style="animation-delay:0.45s;" />
          <text x="149" y="107" text-anchor="middle" font-size="9" font-weight="800">Pkt 3</text>
          <path d="M102 48 L126 35 M102 64 L182 70 M102 78 L126 102" stroke="var(--border)" stroke-width="1.5" />
          <path d="M172 35 L278 48 M228 70 L278 64 M172 102 L278 78" stroke="var(--border)" stroke-width="1.5" />
          <rect x="280" y="34" width="84" height="58" rx="8" fill="#dcfce7" stroke="#16a34a" />
          <text x="322" y="58" text-anchor="middle" font-size="10" font-weight="800" fill="#166534">Your Tablet</text>
          <text x="322" y="74" text-anchor="middle" font-size="9" fill="var(--muted)">Rebuilds 1·2·3</text>
        </svg>
      `;

    case 'safety_shield':
    default:
      return `
        <svg viewBox="0 0 380 128" width="100%" style="max-width:400px;" aria-label="Digital citizenship checks">
          <rect x="18" y="20" width="106" height="86" rx="10" fill="#ede9fe" stroke="#7c3aed" class="anim-flow-pop" />
          <text x="71" y="44" text-anchor="middle" font-size="10.5" font-weight="800" fill="#5b21b6">🔐 Passphrase</text>
          <text x="71" y="64" text-anchor="middle" font-size="9.5" fill="var(--text)">3 random words</text>
          <text x="71" y="80" text-anchor="middle" font-size="9.5" fill="var(--muted)">Never reuse pins</text>

          <rect x="137" y="20" width="106" height="86" rx="10" fill="#fee2e2" stroke="#dc2626" class="anim-flow-pop" style="animation-delay:0.25s;" />
          <text x="190" y="44" text-anchor="middle" font-size="10.5" font-weight="800" fill="#991b1b">🎣 Phishing Alert</text>
          <text x="190" y="64" text-anchor="middle" font-size="9.5" fill="var(--text)">Urgent "FREE gem!"</text>
          <text x="190" y="80" text-anchor="middle" font-size="9.5" fill="var(--muted)">Don’t click links</text>

          <rect x="256" y="20" width="106" height="86" rx="10" fill="#dcfce7" stroke="#16a34a" class="anim-flow-pop" style="animation-delay:0.5s;" />
          <text x="309" y="44" text-anchor="middle" font-size="10.5" font-weight="800" fill="#166534">🔍 Fact Check</text>
          <text x="309" y="64" text-anchor="middle" font-size="9.5" fill="var(--text)">Who wrote it?</text>
          <text x="309" y="80" text-anchor="middle" font-size="9.5" fill="var(--muted)">Verify 2 sources</text>
        </svg>
      `;
  }
}
