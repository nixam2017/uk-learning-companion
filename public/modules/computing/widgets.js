/**
 * Inline SVG Block Flowcharts, Hardware Pipelines, Pixel Grids & Debug Traces for KS2 Computing.
 */

export function renderComputingDiagramSVG(kind) {
  switch (kind) {
    case 'digital_ipo':
      return `
        <svg viewBox="0 0 380 138" width="100%" style="max-width:400px;" aria-label="Everyday computer input brain output cycle">
          <rect x="16" y="28" width="98" height="72" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2" class="anim-flow-pop" />
          <text x="65" y="49" text-anchor="middle" font-size="11" font-weight="800" fill="#0369a1">1. INPUT</text>
          <text x="65" y="68" text-anchor="middle" font-size="9.5" fill="var(--text)">Push crossing button</text>
          <text x="65" y="83" text-anchor="middle" font-size="9" fill="var(--muted)">or tap screen!</text>
          <text x="128" y="69" font-size="15" font-weight="900" fill="var(--primary)">→</text>

          <rect x="142" y="28" width="96" height="72" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="2" class="anim-flow-pop" style="animation-delay:0.25s;" />
          <text x="190" y="49" text-anchor="middle" font-size="11" font-weight="800" fill="#5b21b6">2. BRAIN (CPU)</text>
          <text x="190" y="68" text-anchor="middle" font-size="9.5" fill="var(--text)">Follows rule cleanly</text>
          <text x="190" y="83" text-anchor="middle" font-size="9" fill="var(--muted)">Wait 3s -> Clear!</text>
          <text x="252" y="69" font-size="15" font-weight="900" fill="var(--primary)">→</text>

          <rect x="266" y="28" width="98" height="72" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2" class="anim-flow-pop" style="animation-delay:0.5s;" />
          <text x="315" y="49" text-anchor="middle" font-size="11" font-weight="800" fill="#166534">3. OUTPUT</text>
          <text x="315" y="68" text-anchor="middle" font-size="9.5" fill="var(--text)">Green Man glows</text>
          <text x="315" y="83" text-anchor="middle" font-size="9" fill="var(--muted)">+ Beep! Beep!</text>
        </svg>
      `;

    case 'algo_sequence':
      return `
        <svg viewBox="0 0 380 132" width="100%" style="max-width:400px;" aria-label="Playful robot sequence grid steps">
          <rect x="18" y="24" width="104" height="84" rx="8" fill="#faf8f4" stroke="#7c3aed" stroke-width="1.5" />
          <line x1="52" y1="24" x2="52" y2="108" stroke="var(--border)" />
          <line x1="88" y1="24" x2="88" y2="108" stroke="var(--border)" />
          <line x1="18" y1="66" x2="122" y2="66" stroke="var(--border)" />
          <text x="35" y="92" text-anchor="middle" font-size="14">🤖</text>
          <text x="105" y="50" text-anchor="middle" font-size="14">🍓</text>
          <path d="M40 84 L40 46 L94 46" fill="none" stroke="#16a34a" stroke-width="2.5" stroke-dasharray="4 3" />

          <text x="140" y="70" font-size="15" font-weight="900" fill="var(--primary)">→</text>

          <rect x="160" y="22" width="202" height="88" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="2" class="anim-flow-pop" />
          <text x="261" y="42" text-anchor="middle" font-size="10.5" font-weight="800" fill="#5b21b6">Exact Step Order (Sequence):</text>
          <text x="261" y="61" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">1. Step Forward 1 square (North)</text>
          <text x="261" y="77" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">2. Quarter-Turn Right (face East)</text>
          <text x="261" y="93" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">3. Forward 2 -> Yummy Strawberry!</text>
        </svg>
      `;

    case 'event_triggers':
      return `
        <svg viewBox="0 0 380 132" width="100%" style="max-width:400px;" aria-label="Scratch event triggers and animation frames">
          <rect x="18" y="22" width="154" height="36" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2" class="anim-flow-pop" />
          <text x="95" y="44" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">🏁 When Green Flag Clicked</text>
          <rect x="26" y="60" width="138" height="24" rx="6" fill="#e0f2fe" stroke="#0284c7" />
          <text x="95" y="76" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">Play "Boing!" · Jump Up</text>

          <rect x="202" y="22" width="160" height="36" rx="12" fill="#ede9fe" stroke="#7c3aed" stroke-width="2" class="anim-flow-pop" style="animation-delay:0.25s;" />
          <text x="282" y="44" text-anchor="middle" font-size="10.5" font-weight="800" fill="#5b21b6">⌨️ When SPACE Key Pressed</text>
          <rect x="210" y="60" width="144" height="24" rx="6" fill="#dcfce7" stroke="#16a34a" />
          <text x="282" y="76" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">Fire Toy Rocket Flame!</text>

          <text x="190" y="112" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--muted)">Events wait quietly until an action wakes your script up!</text>
        </svg>
      `;

    case 'loop_flow':
      return `
        <svg viewBox="0 0 380 132" width="100%" style="max-width:400px;" aria-label="Repetition loop vs repeated blocks">
          <rect x="24" y="20" width="142" height="90" rx="10" fill="var(--warning-bg)" stroke="#d97706" />
          <text x="95" y="40" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">Long Code (8 blocks)</text>
          <text x="95" y="60" text-anchor="middle" font-size="9.5" fill="var(--text)">Step · Quarter-Turn Right</text>
          <text x="95" y="75" text-anchor="middle" font-size="9.5" fill="var(--text)">Step · Quarter-Turn Right</text>
          <text x="95" y="90" text-anchor="middle" font-size="9.5" fill="var(--text)">... ×4 times manually!</text>

          <text x="188" y="68" text-anchor="middle" font-size="16" font-weight="900" fill="#7c3aed">⇒</text>

          <rect x="210" y="20" width="148" height="90" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="2" class="anim-flow-pulse" />
          <text x="284" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#5b21b6">REPEAT 4 TIMES {</text>
          <text x="284" y="64" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">  Move Forward 5 steps</text>
          <text x="284" y="80" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">  Quarter-Turn Right</text>
          <text x="284" y="98" text-anchor="middle" font-size="10.5" font-weight="800" fill="#5b21b6">}  (Crisp Square!)</text>
        </svg>
      `;

    case 'hardware_network':
      return `
        <svg viewBox="0 0 380 132" width="100%" style="max-width:400px;" aria-label="Classroom Wi-Fi router switch printer and e-safety">
          <rect x="16" y="32" width="98" height="58" rx="10" fill="#e0f2fe" stroke="#0284c7" class="anim-flow-pop" />
          <text x="65" y="54" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">Your Tablet</text>
          <text x="65" y="72" text-anchor="middle" font-size="9" fill="var(--text)">Wi-Fi radio wave</text>
          <text x="128" y="64" font-size="14" font-weight="900" fill="var(--primary)">→</text>

          <rect x="142" y="32" width="96" height="58" rx="10" fill="#ede9fe" stroke="#7c3aed" class="anim-flow-pop" style="animation-delay:0.25s;" />
          <text x="190" y="54" text-anchor="middle" font-size="10.5" font-weight="800" fill="#5b21b6">School Switch</text>
          <text x="190" y="72" text-anchor="middle" font-size="9" fill="var(--text)">Directs traffic safely</text>
          <text x="252" y="64" font-size="14" font-weight="900" fill="var(--primary)">→</text>

          <rect x="266" y="32" width="98" height="58" rx="10" fill="#dcfce7" stroke="#16a34a" class="anim-flow-pop" style="animation-delay:0.5s;" />
          <text x="315" y="54" text-anchor="middle" font-size="10.5" font-weight="800" fill="#166534">Printer / Screen</text>
          <text x="315" y="72" text-anchor="middle" font-size="9" fill="var(--text)">Shares class file</text>
        </svg>
      `;

    case 'binary_pixels':
      return `
        <svg viewBox="0 0 380 136" width="100%" style="max-width:400px;" aria-label="5 by 5 binary bitmap pixel grid and sensors">
          <g transform="translate(22, 16)">
            <rect x="0" y="0" width="20" height="20" fill="#f1f5f9" stroke="#94a3b8" /><text x="10" y="14" text-anchor="middle" font-size="10">0</text>
            <rect x="20" y="0" width="20" height="20" fill="#7c3aed" stroke="#94a3b8" /><text x="30" y="14" text-anchor="middle" font-size="10" fill="#fff" font-weight="800">1</text>
            <rect x="40" y="0" width="20" height="20" fill="#f1f5f9" stroke="#94a3b8" /><text x="50" y="14" text-anchor="middle" font-size="10">0</text>
            <rect x="60" y="0" width="20" height="20" fill="#7c3aed" stroke="#94a3b8" /><text x="70" y="14" text-anchor="middle" font-size="10" fill="#fff" font-weight="800">1</text>
            <rect x="80" y="0" width="20" height="20" fill="#f1f5f9" stroke="#94a3b8" /><text x="90" y="14" text-anchor="middle" font-size="10">0</text>

            <rect x="0" y="20" width="20" height="20" fill="#f1f5f9" stroke="#94a3b8" /><text x="10" y="34" text-anchor="middle" font-size="10">0</text>
            <rect x="20" y="20" width="20" height="20" fill="#7c3aed" stroke="#94a3b8" /><text x="30" y="34" text-anchor="middle" font-size="10" fill="#fff" font-weight="800">1</text>
            <rect x="40" y="20" width="20" height="20" fill="#f1f5f9" stroke="#94a3b8" /><text x="50" y="34" text-anchor="middle" font-size="10">0</text>
            <rect x="60" y="20" width="20" height="20" fill="#7c3aed" stroke="#94a3b8" /><text x="70" y="34" text-anchor="middle" font-size="10" fill="#fff" font-weight="800">1</text>
            <rect x="80" y="20" width="20" height="20" fill="#f1f5f9" stroke="#94a3b8" /><text x="90" y="34" text-anchor="middle" font-size="10">0</text>

            <rect x="0" y="40" width="20" height="20" fill="#f1f5f9" stroke="#94a3b8" /><text x="10" y="54" text-anchor="middle" font-size="10">0</text>
            <rect x="20" y="40" width="20" height="20" fill="#f1f5f9" stroke="#94a3b8" /><text x="30" y="54" text-anchor="middle" font-size="10">0</text>
            <rect x="40" y="40" width="20" height="20" fill="#f1f5f9" stroke="#94a3b8" /><text x="50" y="54" text-anchor="middle" font-size="10">0</text>
            <rect x="60" y="40" width="20" height="20" fill="#f1f5f9" stroke="#94a3b8" /><text x="70" y="54" text-anchor="middle" font-size="10">0</text>
            <rect x="80" y="40" width="20" height="20" fill="#f1f5f9" stroke="#94a3b8" /><text x="90" y="54" text-anchor="middle" font-size="10">0</text>

            <rect x="0" y="60" width="20" height="20" fill="#7c3aed" stroke="#94a3b8" /><text x="10" y="74" text-anchor="middle" font-size="10" fill="#fff" font-weight="800">1</text>
            <rect x="20" y="60" width="20" height="20" fill="#f1f5f9" stroke="#94a3b8" /><text x="30" y="74" text-anchor="middle" font-size="10">0</text>
            <rect x="40" y="60" width="20" height="20" fill="#f1f5f9" stroke="#94a3b8" /><text x="50" y="74" text-anchor="middle" font-size="10">0</text>
            <rect x="60" y="60" width="20" height="20" fill="#f1f5f9" stroke="#94a3b8" /><text x="70" y="74" text-anchor="middle" font-size="10">0</text>
            <rect x="80" y="60" width="20" height="20" fill="#7c3aed" stroke="#94a3b8" /><text x="90" y="74" text-anchor="middle" font-size="10" fill="#fff" font-weight="800">1</text>

            <rect x="0" y="80" width="20" height="20" fill="#f1f5f9" stroke="#94a3b8" /><text x="10" y="94" text-anchor="middle" font-size="10">0</text>
            <rect x="20" y="80" width="20" height="20" fill="#7c3aed" stroke="#94a3b8" /><text x="30" y="94" text-anchor="middle" font-size="10" fill="#fff" font-weight="800">1</text>
            <rect x="40" y="80" width="20" height="20" fill="#7c3aed" stroke="#94a3b8" /><text x="50" y="94" text-anchor="middle" font-size="10" fill="#fff" font-weight="800">1</text>
            <rect x="60" y="80" width="20" height="20" fill="#7c3aed" stroke="#94a3b8" /><text x="70" y="94" text-anchor="middle" font-size="10" fill="#fff" font-weight="800">1</text>
            <rect x="80" y="80" width="20" height="20" fill="#f1f5f9" stroke="#94a3b8" /><text x="90" y="94" text-anchor="middle" font-size="10">0</text>
          </g>

          <rect x="148" y="20" width="214" height="44" rx="8" fill="#e0f2fe" stroke="#0284c7" class="anim-flow-pop" />
          <text x="255" y="39" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">Binary 0 / 1 -> Bitmap Pixel Art</text>
          <text x="255" y="55" text-anchor="middle" font-size="9.5" fill="var(--text)">Row 1 = 01010 (Eyes!) · Row 5 = 01110 (Smile!)</text>

          <rect x="148" y="74" width="214" height="44" rx="8" fill="#dcfce7" stroke="#16a34a" class="anim-flow-pop" style="animation-delay:0.25s;" />
          <text x="255" y="93" text-anchor="middle" font-size="10.5" font-weight="800" fill="#166534">Sensors + Sheet: =SUM(B2:B5)</text>
          <text x="255" y="109" text-anchor="middle" font-size="9.5" fill="var(--text)">Digital readings auto-update calculations!</text>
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

    case 'debug_trace':
      return `
        <svg viewBox="0 0 380 138" width="100%" style="max-width:400px;" aria-label="Dry-run trace table comparing buggy vs fixed coin loop">
          <rect x="12" y="14" width="166" height="110" rx="8" fill="#faf8f4" stroke="#64748b" stroke-width="1.5" class="anim-flow-pop" />
          <text x="95" y="31" text-anchor="middle" font-size="10" font-weight="800" fill="#334155">Dry-Run Trace Table</text>
          <line x1="12" y1="38" x2="178" y2="38" stroke="#cbd5e1" />
          <text x="38" y="51" text-anchor="middle" font-size="8.5" font-weight="800" fill="#475569">Step</text>
          <text x="94" y="51" text-anchor="middle" font-size="8.5" font-weight="800" fill="#475569">Hit?</text>
          <text x="148" y="51" text-anchor="middle" font-size="8.5" font-weight="800" fill="#475569">score</text>
          <line x1="12" y1="56" x2="178" y2="56" stroke="#cbd5e1" />
          <text x="38" y="70" text-anchor="middle" font-size="8.5" fill="var(--text)">Init</text>
          <text x="94" y="70" text-anchor="middle" font-size="8.5" fill="var(--text)">No</text>
          <text x="148" y="70" text-anchor="middle" font-size="8.5" fill="var(--text)">0</text>
          <text x="38" y="87" text-anchor="middle" font-size="8.5" fill="var(--text)">Tick 1</text>
          <text x="94" y="87" text-anchor="middle" font-size="8.5" fill="#16a34a" font-weight="700">Yes</text>
          <text x="148" y="87" text-anchor="middle" font-size="8.5" font-weight="700" fill="#166534">+1 -> 1</text>
          <text x="38" y="104" text-anchor="middle" font-size="8.5" fill="#dc2626">Tick 2!</text>
          <text x="94" y="104" text-anchor="middle" font-size="8.5" fill="#dc2626" font-weight="700">Still!</text>
          <text x="148" y="104" text-anchor="middle" font-size="8.5" fill="#dc2626" font-weight="800">Bug: +2</text>

          <rect x="190" y="14" width="178" height="50" rx="8" fill="#fee2e2" stroke="#dc2626" class="anim-flow-pop" style="animation-delay:0.2s;" />
          <text x="279" y="32" text-anchor="middle" font-size="9.5" font-weight="800" fill="#991b1b">Buggy Forever { If }</text>
          <text x="279" y="49" text-anchor="middle" font-size="8.8" fill="var(--text)">Runs +1 on every frame -> +30!</text>

          <rect x="190" y="74" width="178" height="50" rx="8" fill="#dcfce7" stroke="#16a34a" class="anim-flow-pop" style="animation-delay:0.4s;" />
          <text x="279" y="92" text-anchor="middle" font-size="9.5" font-weight="800" fill="#166534">Fixed: Add wait until NOT</text>
          <text x="279" y="109" text-anchor="middle" font-size="8.8" fill="var(--text)">Cooldown guarantees strictly +1!</text>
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
