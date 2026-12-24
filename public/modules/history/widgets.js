/**
 * Inline SVG Chronology Timelines & Visual Diagrams for KS2 History.
 */

export function renderHistoryDiagramSVG(kind) {
  switch (kind) {
    case 'stone_iron_timeline':
      return `
        <svg viewBox="0 0 380 132" width="100%" style="max-width:410px;" aria-label="Stone Bronze Iron Age timeline">
          <line x1="26" y1="62" x2="354" y2="62" stroke="var(--primary)" stroke-width="3" />
          <circle cx="66" cy="62" r="8" fill="#78350f" class="anim-flow-pop" />
          <text x="66" y="42" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--text)">Stone Age</text>
          <text x="66" y="84" text-anchor="middle" font-size="9.5" fill="var(--muted)">Flint tools &amp;</text>
          <text x="66" y="96" text-anchor="middle" font-size="9.5" fill="var(--muted)">Skara Brae farms</text>

          <circle cx="190" cy="62" r="8" fill="#b45309" class="anim-flow-pop" style="animation-delay:0.25s;" />
          <text x="190" y="42" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--text)">Bronze Age</text>
          <text x="190" y="84" text-anchor="middle" font-size="9.5" fill="var(--muted)">Copper + tin alloy</text>
          <text x="190" y="96" text-anchor="middle" font-size="9.5" fill="var(--muted)">Stonehenge bells</text>

          <circle cx="314" cy="62" r="8" fill="#475569" class="anim-flow-pop" style="animation-delay:0.5s;" />
          <text x="314" y="42" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--text)">Iron Age</text>
          <text x="314" y="84" text-anchor="middle" font-size="9.5" fill="var(--muted)">Celtic hillforts &amp;</text>
          <text x="314" y="96" text-anchor="middle" font-size="9.5" fill="var(--muted)">Iron ploughs</text>
          <text x="190" y="120" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--primary)">800,000 BCE ──────────────────────► AD 43</text>
        </svg>
      `;

    case 'roman_britain':
      return `
        <svg viewBox="0 0 380 132" width="100%" style="max-width:410px;" aria-label="Roman Britain timeline and features">
          <rect x="16" y="20" width="106" height="90" rx="10" fill="var(--surface-alt)" stroke="#b45309" class="anim-flow-pop" />
          <text x="69" y="42" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b45309">AD 43 Invasion</text>
          <text x="69" y="64" text-anchor="middle" font-size="9.5" fill="var(--text)">Emperor Claudius</text>
          <text x="69" y="80" text-anchor="middle" font-size="9.5" fill="var(--muted)">4 disciplined legions</text>

          <rect x="137" y="20" width="106" height="90" rx="10" fill="var(--accent-bg)" stroke="var(--primary)" class="anim-flow-pop" style="animation-delay:0.25s;" />
          <text x="190" y="42" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--primary)">AD 60 Boudica</text>
          <text x="190" y="64" text-anchor="middle" font-size="9.5" fill="var(--text)">Iceni Queen</text>
          <text x="190" y="80" text-anchor="middle" font-size="9.5" fill="var(--muted)">Colchester revolt</text>

          <rect x="258" y="20" width="106" height="90" rx="10" fill="var(--surface-alt)" stroke="#0f766e" class="anim-flow-pop" style="animation-delay:0.5s;" />
          <text x="311" y="42" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f766e">AD 122 Wall</text>
          <text x="311" y="64" text-anchor="middle" font-size="9.5" fill="var(--text)">Hadrian’s Wall</text>
          <text x="311" y="80" text-anchor="middle" font-size="9.5" fill="var(--muted)">Towns, roads &amp; baths</text>
        </svg>
      `;

    case 'saxon_viking':
      return `
        <svg viewBox="0 0 380 132" width="100%" style="max-width:410px;" aria-label="Anglo-Saxon Kingdoms and Viking Danelaw">
          <rect x="20" y="18" width="160" height="94" rx="10" fill="#fef3c7" stroke="#d97706" class="anim-flow-pop" />
          <text x="100" y="40" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">Anglo-Saxon England</text>
          <text x="100" y="60" text-anchor="middle" font-size="9.5" fill="#78350f">7 Kingdoms (Heptarchy)</text>
          <text x="100" y="76" text-anchor="middle" font-size="9.5" fill="#78350f">Sutton Hoo ship burial</text>
          <text x="100" y="92" text-anchor="middle" font-size="9.5" fill="#78350f">Wessex &amp; King Alfred</text>

          <rect x="200" y="18" width="160" height="94" rx="10" fill="#e0f2fe" stroke="#0284c7" class="anim-flow-pop" style="animation-delay:0.3s;" />
          <text x="280" y="40" text-anchor="middle" font-size="11" font-weight="800" fill="#0369a1">Viking Raids &amp; Danelaw</text>
          <text x="280" y="60" text-anchor="middle" font-size="9.5" fill="#0c4a6e">AD 793 Lindisfarne</text>
          <text x="280" y="76" text-anchor="middle" font-size="9.5" fill="#0c4a6e">Longships across North Sea</text>
          <text x="280" y="92" text-anchor="middle" font-size="9.5" fill="#0c4a6e">Jorvik (York) &amp; -by towns</text>
        </svg>
      `;

    case 'greek_democracy':
      return `
        <svg viewBox="0 0 380 132" width="100%" style="max-width:410px;" aria-label="Ancient Greece Athens vs Sparta and Olympics">
          <rect x="20" y="18" width="162" height="94" rx="10" fill="var(--accent-bg)" stroke="var(--primary)" class="anim-flow-pop" />
          <text x="101" y="40" text-anchor="middle" font-size="11" font-weight="800" fill="var(--primary)">Athens (Democracy)</text>
          <text x="101" y="60" text-anchor="middle" font-size="9.5" fill="var(--text)">Citizens vote in Assembly</text>
          <text x="101" y="76" text-anchor="middle" font-size="9.5" fill="var(--muted)">Parthenon, Philosophy</text>
          <text x="101" y="92" text-anchor="middle" font-size="9.5" fill="var(--muted)">Tragedy/Comedy Theatre</text>

          <rect x="198" y="18" width="162" height="94" rx="10" fill="var(--warning-bg)" stroke="#b45309" class="anim-flow-pop" style="animation-delay:0.3s;" />
          <text x="279" y="40" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">Sparta &amp; Olympia</text>
          <text x="279" y="60" text-anchor="middle" font-size="9.5" fill="var(--text)">Military discipline (Sparta)</text>
          <text x="279" y="76" text-anchor="middle" font-size="9.5" fill="var(--muted)">776 BCE Olympic Truce</text>
          <text x="279" y="92" text-anchor="middle" font-size="9.5" fill="var(--muted)">Legacy in maths &amp; words</text>
        </svg>
      `;

    case 'egypt_maya':
      return `
        <svg viewBox="0 0 380 132" width="100%" style="max-width:410px;" aria-label="Comparing Ancient Egypt and Maya">
          <polygon points="48,104 98,32 148,104" fill="#fde68a" stroke="#b45309" stroke-width="2" class="anim-flow-pop" />
          <text x="98" y="120" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--text)">Egypt (~3000–30 BCE)</text>
          <text x="98" y="22" text-anchor="middle" font-size="9.5" fill="var(--muted)">Nile flood &amp; Tombs</text>

          <rect x="234" y="84" width="100" height="20" fill="#a7f3d0" stroke="#047857" class="anim-flow-pop" style="animation-delay:0.25s;" />
          <rect x="250" y="64" width="68" height="20" fill="#6ee7b7" stroke="#047857" class="anim-flow-pop" style="animation-delay:0.35s;" />
          <rect x="266" y="44" width="36" height="20" fill="#34d399" stroke="#047857" class="anim-flow-pop" style="animation-delay:0.45s;" />
          <text x="284" y="120" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--text)">Maya (c. AD 900 Peak)</text>
          <text x="284" y="28" text-anchor="middle" font-size="9.5" fill="var(--muted)">Stepped Jungle Temples</text>
        </svg>
      `;

    case 'britain_1940':
    default:
      return `
        <svg viewBox="0 0 380 132" width="100%" style="max-width:410px;" aria-label="WWII Home Front events">
          <line x1="24" y1="62" x2="356" y2="62" stroke="#b45309" stroke-width="3" />
          <circle cx="62" cy="62" r="8" fill="#b45309" class="anim-flow-pop" />
          <text x="62" y="40" text-anchor="middle" font-size="10" font-weight="800" fill="var(--text)">Sep 1939</text>
          <text x="62" y="86" text-anchor="middle" font-size="9.5" fill="var(--muted)">Evacuation</text>

          <circle cx="152" cy="62" r="8" fill="#2563eb" class="anim-flow-pop" style="animation-delay:0.2s;" />
          <text x="152" y="40" text-anchor="middle" font-size="10" font-weight="800" fill="var(--text)">1940</text>
          <text x="152" y="86" text-anchor="middle" font-size="9.5" fill="var(--muted)">Battle of Britain</text>

          <circle cx="242" cy="62" r="8" fill="#dc2626" class="anim-flow-pop" style="animation-delay:0.4s;" />
          <text x="242" y="40" text-anchor="middle" font-size="10" font-weight="800" fill="var(--text)">1940–41</text>
          <text x="242" y="86" text-anchor="middle" font-size="9.5" fill="var(--muted)">Blitz &amp; Rationing</text>

          <circle cx="326" cy="62" r="8" fill="#16a34a" class="anim-flow-pop" style="animation-delay:0.6s;" />
          <text x="326" y="40" text-anchor="middle" font-size="10" font-weight="800" fill="var(--text)">1945</text>
          <text x="326" y="86" text-anchor="middle" font-size="9.5" fill="var(--muted)">VE Day Victory</text>
        </svg>
      `;
  }
}
