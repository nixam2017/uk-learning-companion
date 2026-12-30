/**
 * Clean Inline SVG Scientific Diagrams for Science Study Guides & Concept Lessons.
 */

export function renderScienceDiagramSVG(kind, opts = {}) {
  switch (kind) {
    case 'plant_transport':
      return `
        <svg viewBox="0 0 380 150" width="100%" style="max-width:400px;" aria-label="Water transport in flowering plant">
          <rect x="20" y="114" width="340" height="24" rx="6" fill="var(--surface-alt)" stroke="var(--border)" />
          <path d="M190 116 C178 126 165 130 150 132 M190 116 C202 126 215 130 230 132 M190 116 L190 135" stroke="#92400e" stroke-width="2.5" fill="none" />
          <rect x="184" y="42" width="12" height="74" rx="4" fill="#16a34a" opacity="0.85" />
          <ellipse cx="154" cy="78" rx="28" ry="11" fill="#22c55e" stroke="#15803d" stroke-width="1.5" />
          <ellipse cx="226" cy="68" rx="28" ry="11" fill="#22c55e" stroke="#15803d" stroke-width="1.5" />
          <circle cx="190" cy="30" r="14" fill="#facc15" stroke="#ca8a04" stroke-width="2" />
          <circle cx="190" cy="30" r="6" fill="#a16207" />
          <circle cx="190" cy="96" r="4" fill="#0284c7" class="anim-flow-pop" style="animation-delay:0.1s;" />
          <circle cx="190" cy="74" r="4" fill="#0284c7" class="anim-flow-pop" style="animation-delay:0.35s;" />
          <circle cx="190" cy="54" r="4" fill="#0284c7" class="anim-flow-pop" style="animation-delay:0.6s;" />
          <text x="82" y="130" font-size="10.5" font-weight="700" fill="var(--text)">1. Roots absorb water</text>
          <text x="260" y="72" font-size="10.5" font-weight="700" fill="var(--text)">2. Leaves make food</text>
          <text x="215" y="34" font-size="10.5" font-weight="700" fill="var(--text)">3. Flower makes seeds</text>
        </svg>
      `;

    case 'shadow_ray': {
      const close = Boolean(opts.closeToTorch);
      const objX = close ? 120 : 195;
      const topY = close ? 36 : 52;
      const botY = close ? 104 : 88;
      return `
        <svg viewBox="0 0 380 140" width="100%" style="max-width:400px;" aria-label="Shadow formation diagram">
          <rect x="18" y="60" width="46" height="20" rx="4" fill="#f59e0b" stroke="#b45309" stroke-width="1.5" />
          <text x="41" y="74" text-anchor="middle" font-size="10" font-weight="800" fill="#111">TORCH</text>
          <line x1="64" y1="70" x2="320" y2="${close ? 20 : 42}" stroke="#fbbf24" stroke-width="2" stroke-dasharray="5 3" class="anim-draw-arc" />
          <line x1="64" y1="70" x2="320" y2="${close ? 120 : 98}" stroke="#fbbf24" stroke-width="2" stroke-dasharray="5 3" class="anim-draw-arc" />
          <rect x="${objX}" y="52" width="16" height="36" rx="3" fill="#0284c7" />
          <text x="${objX + 8}" y="44" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">Opaque Object</text>
          <rect x="320" y="12" width="12" height="116" rx="2" fill="var(--surface-alt)" stroke="var(--border)" />
          <rect x="319" y="${topY}" width="14" height="${botY - topY}" fill="#1e293b" opacity="0.88" class="anim-flow-pop" style="animation-delay:0.4s;" />
          <text x="342" y="74" font-size="10" font-weight="700" fill="var(--text)">Shadow</text>
        </svg>
      `;
    }

    case 'magnet_poles':
      return `
        <svg viewBox="0 0 380 130" width="100%" style="max-width:400px;" aria-label="Magnetic poles attract and repel">
          <rect x="28" y="20" width="52" height="28" rx="4" fill="#dc2626" /><text x="54" y="38" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">N</text>
          <rect x="80" y="20" width="52" height="28" rx="4" fill="#2563eb" /><text x="106" y="38" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">S</text>
          <text x="190" y="38" text-anchor="middle" font-size="11" font-weight="800" fill="#16a34a" class="anim-flow-pop">→ ATTRACT ←</text>
          <rect x="248" y="20" width="52" height="28" rx="4" fill="#dc2626" /><text x="274" y="38" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">N</text>
          <rect x="300" y="20" width="52" height="28" rx="4" fill="#2563eb" /><text x="326" y="38" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">S</text>

          <rect x="28" y="76" width="52" height="28" rx="4" fill="#2563eb" /><text x="54" y="94" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">S</text>
          <rect x="80" y="76" width="52" height="28" rx="4" fill="#dc2626" /><text x="106" y="94" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">N</text>
          <text x="190" y="94" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626" class="anim-flow-pop" style="animation-delay:0.3s;">← REPEL →</text>
          <rect x="248" y="76" width="52" height="28" rx="4" fill="#dc2626" /><text x="274" y="94" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">N</text>
          <rect x="300" y="76" width="52" height="28" rx="4" fill="#2563eb" /><text x="326" y="94" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">S</text>
        </svg>
      `;

    case 'rock_fossil':
      return `
        <svg viewBox="0 0 380 132" width="100%" style="max-width:400px;" aria-label="Sedimentary layers and fossil formation">
          <rect x="30" y="18" width="320" height="30" rx="4" fill="#fed7aa" stroke="#ea580c" opacity="0.85" class="anim-flow-pop" style="animation-delay:0.45s;" />
          <text x="44" y="37" font-size="11" font-weight="700" fill="#7c2d12">Layer 3 (Youngest): Sand &amp; Mud</text>
          <rect x="30" y="52" width="320" height="30" rx="4" fill="#fef08a" stroke="#ca8a04" opacity="0.9" class="anim-flow-pop" style="animation-delay:0.25s;" />
          <text x="44" y="71" font-size="11" font-weight="700" fill="#713f12">Layer 2: Shell turns to stone fossil</text>
          <circle cx="308" cy="67" r="9" fill="none" stroke="#713f12" stroke-width="2" />
          <path d="M308 67 m-4 0 a4 4 0 1 0 8 0 a3 3 0 1 0 -6 0" fill="none" stroke="#713f12" stroke-width="1.5" />
          <rect x="30" y="86" width="320" height="30" rx="4" fill="#cbd5e1" stroke="#475569" class="anim-flow-pop" style="animation-delay:0.05s;" />
          <text x="44" y="105" font-size="11" font-weight="700" fill="#1e293b">Layer 1 (Oldest): Compressed Rock</text>
        </svg>
      `;

    case 'circuit_series': {
      const cells = opts.cells ?? 1;
      const bulbs = opts.bulbs ?? 1;
      const glow = cells > 1 && bulbs === 1 ? '#fde047' : bulbs > 1 && cells === 1 ? '#fef9c3' : '#facc15';
      const glowText = cells > 1 && bulbs === 1 ? 'Brighter!' : bulbs > 1 && cells === 1 ? 'Dimmer' : 'Normal glow';
      return `
        <svg viewBox="0 0 380 140" width="100%" style="max-width:400px;" aria-label="Series circuit symbol diagram">
          <rect x="60" y="28" width="260" height="84" rx="8" fill="none" stroke="var(--text)" stroke-width="2.5" />
          <rect x="160" y="18" width="60" height="20" fill="var(--surface)" />
          <line x1="176" y1="14" x2="176" y2="42" stroke="#dc2626" stroke-width="3" />
          <line x1="186" y1="21" x2="186" y2="35" stroke="var(--text)" stroke-width="4" />
          ${cells > 1 ? `
            <line x1="198" y1="14" x2="198" y2="42" stroke="#dc2626" stroke-width="3" />
            <line x1="208" y1="21" x2="208" y2="35" stroke="var(--text)" stroke-width="4" />
          ` : ''}
          <text x="190" y="56" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">${cells} Cell${cells > 1 ? 's' : ''}</text>
          ${bulbs === 1 ? `
            <circle cx="190" cy="112" r="15" fill="${glow}" stroke="var(--text)" stroke-width="2.5" class="anim-flow-pulse" />
            <line x1="180" y1="102" x2="200" y2="122" stroke="var(--text)" stroke-width="2" />
            <line x1="200" y1="102" x2="180" y2="122" stroke="var(--text)" stroke-width="2" />
          ` : `
            <circle cx="148" cy="112" r="14" fill="${glow}" stroke="var(--text)" stroke-width="2.5" />
            <line x1="139" y1="103" x2="157" y2="121" stroke="var(--text)" stroke-width="2" />
            <line x1="157" y1="103" x2="139" y2="121" stroke="var(--text)" stroke-width="2" />
            <circle cx="232" cy="112" r="14" fill="${glow}" stroke="var(--text)" stroke-width="2.5" />
            <line x1="223" y1="103" x2="241" y2="121" stroke="var(--text)" stroke-width="2" />
            <line x1="241" y1="103" x2="223" y2="121" stroke="var(--text)" stroke-width="2" />
          `}
          <text x="315" y="132" text-anchor="end" font-size="10.5" font-weight="800" fill="var(--primary)">${glowText}</text>
        </svg>
      `;
    }

    case 'circulation_loop':
      return `
        <svg viewBox="0 0 380 140" width="100%" style="max-width:400px;" aria-label="Double circulation loop">
          <rect x="26" y="42" width="84" height="44" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2" />
          <text x="68" y="68" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0369a1">LUNGS (O₂)</text>
          <rect x="148" y="42" width="84" height="44" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2" class="anim-flow-pulse" />
          <text x="190" y="68" text-anchor="middle" font-size="11.5" font-weight="800" fill="#991b1b">HEART Pump</text>
          <rect x="270" y="42" width="84" height="44" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2" />
          <text x="312" y="68" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">BODY Cells</text>
          <path d="M 110 54 L 148 54" stroke="#dc2626" stroke-width="3" />
          <path d="M 232 54 L 270 54" stroke="#dc2626" stroke-width="3" />
          <path d="M 270 76 L 232 76" stroke="#2563eb" stroke-width="3" stroke-dasharray="4 2" />
          <path d="M 148 76 L 110 76" stroke="#2563eb" stroke-width="3" stroke-dasharray="4 2" />
          <text x="190" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">Red = Oxygen-rich arteries · Blue = Returning veins</text>
        </svg>
      `;

    case 'evolution_adaptation':
      return `
        <svg viewBox="0 0 380 128" width="100%" style="max-width:400px;" aria-label="Natural selection and adaptation flow">
          <rect x="14" y="24" width="102" height="72" rx="10" fill="var(--surface-alt)" stroke="var(--border)" class="anim-flow-pop" style="animation-delay:0.05s;" />
          <text x="65" y="48" text-anchor="middle" font-size="11" font-weight="800" fill="var(--text)">1. Variation</text>
          <text x="65" y="66" text-anchor="middle" font-size="10" fill="var(--muted)">Thick vs thin</text>
          <text x="65" y="80" text-anchor="middle" font-size="10" fill="var(--muted)">beak shapes</text>
          <text x="128" y="64" font-size="14" font-weight="900" fill="var(--primary)">→</text>
          <rect x="142" y="24" width="102" height="72" rx="10" fill="var(--accent-bg)" stroke="var(--primary)" class="anim-flow-pop" style="animation-delay:0.3s;" />
          <text x="193" y="48" text-anchor="middle" font-size="11" font-weight="800" fill="var(--primary)">2. Selection</text>
          <text x="193" y="66" text-anchor="middle" font-size="10" fill="var(--text)">Hard nuts only</text>
          <text x="193" y="80" text-anchor="middle" font-size="10" fill="var(--text)">favour thick beaks</text>
          <text x="256" y="64" font-size="14" font-weight="900" fill="var(--primary)">→</text>
          <rect x="270" y="24" width="96" height="72" rx="10" fill="var(--success-bg)" stroke="var(--success)" class="anim-flow-pop" style="animation-delay:0.55s;" />
          <text x="318" y="48" text-anchor="middle" font-size="11" font-weight="800" fill="var(--success)">3. Inherited</text>
          <text x="318" y="66" text-anchor="middle" font-size="10" fill="var(--text)">Survivors pass</text>
          <text x="318" y="80" text-anchor="middle" font-size="10" fill="var(--text)">trait to chicks</text>
        </svg>
      `;

    case 'skeleton_muscles':
      return `
        <svg viewBox="0 0 380 142" width="100%" style="max-width:400px;" aria-label="Skeleton and paired muscles diagram">
          <rect x="24" y="18" width="136" height="106" rx="10" fill="var(--surface-alt)" stroke="var(--border)" />
          <text x="92" y="36" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--primary)">Skeleton: 3 Jobs</text>
          <text x="36" y="58" font-size="10.5" font-weight="700" fill="var(--text)">1. Support upright spine</text>
          <text x="36" y="80" font-size="10.5" font-weight="700" fill="var(--text)">2. Protect brain &amp; heart</text>
          <text x="36" y="102" font-size="10.5" font-weight="700" fill="var(--text)">3. Joints enable movement</text>

          <rect x="180" y="18" width="176" height="106" rx="10" fill="var(--accent-bg)" stroke="var(--primary)" />
          <text x="268" y="36" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--primary)">Paired Muscles Pull</text>
          <line x1="205" y1="62" x2="255" y2="62" stroke="#475569" stroke-width="6" stroke-linecap="round" />
          <line x1="255" y1="62" x2="295" y2="38" stroke="#475569" stroke-width="5" stroke-linecap="round" />
          <ellipse cx="232" cy="52" rx="22" ry="9" fill="#ef4444" class="anim-flow-pulse" />
          <text x="268" y="88" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">Biceps contracts (shortens)</text>
          <text x="268" y="105" text-anchor="middle" font-size="10" fill="var(--muted)">Triceps relaxes to bend arm!</text>
        </svg>
      `;

    case 'classification_key':
      return `
        <svg viewBox="0 0 380 140" width="100%" style="max-width:400px;" aria-label="Carl Linnaeus classification branching key">
          <rect x="122" y="10" width="136" height="26" rx="6" fill="var(--accent-bg)" stroke="var(--primary)" class="anim-flow-pop" />
          <text x="190" y="27" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--primary)">All Living Things</text>
          <line x1="190" y1="36" x2="75" y2="60" stroke="var(--border)" stroke-width="2" />
          <line x1="190" y1="36" x2="190" y2="60" stroke="var(--border)" stroke-width="2" />
          <line x1="190" y1="36" x2="305" y2="60" stroke="var(--border)" stroke-width="2" />
          <rect x="20" y="60" width="110" height="28" rx="6" fill="#dcfce7" stroke="#16a34a" class="anim-flow-pop" style="animation-delay:0.2s;" />
          <text x="75" y="78" text-anchor="middle" font-size="10" font-weight="800" fill="#166534">Animals</text>
          <rect x="140" y="60" width="100" height="28" rx="6" fill="#fef3c7" stroke="#d97706" class="anim-flow-pop" style="animation-delay:0.35s;" />
          <text x="190" y="78" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">Plants</text>
          <rect x="250" y="60" width="116" height="28" rx="6" fill="#e0f2fe" stroke="#0284c7" class="anim-flow-pop" style="animation-delay:0.5s;" />
          <text x="308" y="78" text-anchor="middle" font-size="10" font-weight="800" fill="#0369a1">Microorganisms</text>
          <text x="75" y="108" text-anchor="middle" font-size="9.5" fill="var(--muted)">Backbone (Vertebrates)</text>
          <text x="75" y="122" text-anchor="middle" font-size="9.5" fill="var(--muted)">vs Invertebrates</text>
          <text x="190" y="108" text-anchor="middle" font-size="9.5" fill="var(--muted)">Flowering vs</text>
          <text x="190" y="122" text-anchor="middle" font-size="9.5" fill="var(--muted)">Non-flowering (Ferns)</text>
          <text x="308" y="108" text-anchor="middle" font-size="9.5" fill="var(--muted)">Yeast, Bacteria,</text>
          <text x="308" y="122" text-anchor="middle" font-size="9.5" fill="var(--muted)">Moulds (Microscopic)</text>
        </svg>
      `;

    case 'states_matter':
      return `
        <svg viewBox="0 0 380 120" width="100%" style="max-width:400px;" aria-label="Solid, liquid and gas particle models">
          <rect x="14" y="18" width="96" height="72" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2" />
          <circle cx="42" cy="40" r="6" fill="#2563eb"/><circle cx="62" cy="40" r="6" fill="#2563eb"/><circle cx="82" cy="40" r="6" fill="#2563eb"/>
          <circle cx="42" cy="62" r="6" fill="#2563eb"/><circle cx="62" cy="62" r="6" fill="#2563eb"/><circle cx="82" cy="62" r="6" fill="#2563eb"/>
          <text x="62" y="106" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--text)">Solid (fixed)</text>
          <rect x="142" y="18" width="96" height="72" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2" />
          <circle cx="164" cy="70" r="6" fill="#16a34a"/><circle cx="186" cy="74" r="6" fill="#16a34a"/><circle cx="208" cy="68" r="6" fill="#16a34a"/>
          <circle cx="176" cy="54" r="6" fill="#16a34a"/><circle cx="198" cy="56" r="6" fill="#16a34a"/><circle cx="218" cy="52" r="6" fill="#16a34a"/>
          <text x="190" y="106" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--text)">Liquid (flows)</text>
          <rect x="270" y="18" width="96" height="72" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2" />
          <circle cx="290" cy="34" r="5.5" fill="#d97706"/><circle cx="342" cy="32" r="5.5" fill="#d97706"/>
          <circle cx="316" cy="54" r="5.5" fill="#d97706"/><circle cx="292" cy="76" r="5.5" fill="#d97706"/><circle cx="348" cy="74" r="5.5" fill="#d97706"/>
          <text x="318" y="106" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--text)">Gas (spreads)</text>
        </svg>
      `;

    case 'sound_wave':
      return `
        <svg viewBox="0 0 380 115" width="100%" style="max-width:400px;" aria-label="Sound wave pitch and volume">
          <path d="M20,56 Q40,14 60,56 T100,56 T140,56 T180,56" fill="none" stroke="#2563eb" stroke-width="3" />
          <text x="100" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">Low pitch (slow wave)</text>
          <path d="M210,56 Q220,14 230,56 T250,56 T270,56 T290,56 T310,56 T330,56 T350,56" fill="none" stroke="#7c3aed" stroke-width="3" />
          <text x="280" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">High pitch (fast wave)</text>
        </svg>
      `;

    case 'digestion_path':
      return `
        <svg viewBox="0 0 380 110" width="100%" style="max-width:400px;" aria-label="Human digestive pathway">
          <rect x="8" y="34" width="60" height="36" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/><text x="38" y="56" text-anchor="middle" font-size="9.5" font-weight="800">Mouth</text>
          <text x="77" y="56" text-anchor="middle" font-size="12" font-weight="800">→</text>
          <rect x="86" y="34" width="68" height="36" rx="8" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.8"/><text x="120" y="56" text-anchor="middle" font-size="9" font-weight="800">Oesophagus</text>
          <text x="163" y="56" text-anchor="middle" font-size="12" font-weight="800">→</text>
          <rect x="172" y="34" width="62" height="36" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><text x="203" y="56" text-anchor="middle" font-size="9.5" font-weight="800">Stomach</text>
          <text x="243" y="56" text-anchor="middle" font-size="12" font-weight="800">→</text>
          <rect x="252" y="34" width="58" height="36" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><text x="281" y="52" text-anchor="middle" font-size="8.5" font-weight="800">Small</text><text x="281" y="63" text-anchor="middle" font-size="8.5" font-weight="800">Intestine</text>
          <text x="319" y="56" text-anchor="middle" font-size="12" font-weight="800">→</text>
          <rect x="328" y="34" width="46" height="36" rx="8" fill="#fae8ff" stroke="#9333ea" stroke-width="1.8"/><text x="351" y="52" text-anchor="middle" font-size="8" font-weight="800">Large</text><text x="351" y="63" text-anchor="middle" font-size="8" font-weight="800">Int.</text>
          <text x="190" y="94" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--muted)">Nutrients absorb in small intestine · Water absorbs in large intestine</text>
        </svg>
      `;

    case 'materials_change':
      return `
        <svg viewBox="0 0 380 115" width="100%" style="max-width:400px;" aria-label="Reversible vs irreversible changes">
          <rect x="14" y="18" width="166" height="78" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2" />
          <text x="97" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#166534">Reversible (Physical)</text>
          <text x="97" y="62" text-anchor="middle" font-size="9.5" fill="var(--text)">Ice ⇄ Water · Salt solution</text>
          <text x="97" y="80" text-anchor="middle" font-size="9" fill="var(--muted)">No new substance formed</text>
          <rect x="200" y="18" width="166" height="78" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2" />
          <text x="283" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#991b1b">Irreversible (Chemical)</text>
          <text x="283" y="62" text-anchor="middle" font-size="9.5" fill="var(--text)">Baking · Burning · Rusting</text>
          <text x="283" y="80" text-anchor="middle" font-size="9" fill="var(--muted)">Brand-new material made</text>
        </svg>
      `;

    case 'solar_orbit':
      return `
        <svg viewBox="0 0 380 130" width="100%" style="max-width:400px;" aria-label="Sun, Earth orbit and Moon orbit">
          <circle cx="88" cy="65" r="26" fill="#facc15" stroke="#ca8a04" stroke-width="2.5" />
          <text x="88" y="69" text-anchor="middle" font-size="10.5" font-weight="800" fill="#713f12">Sun</text>
          <ellipse cx="195" cy="65" rx="150" ry="44" fill="none" stroke="var(--border)" stroke-width="2" stroke-dasharray="5 4" />
          <circle cx="272" cy="65" r="16" fill="#38bdf8" stroke="#0284c7" stroke-width="2" />
          <text x="272" y="69" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fff">Earth</text>
          <circle cx="272" cy="65" r="34" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3 3" />
          <circle cx="306" cy="65" r="6" fill="#cbd5e1" stroke="#475569" stroke-width="1.5" />
          <text x="322" y="69" font-size="9" font-weight="700" fill="var(--text)">Moon (28d)</text>
          <text x="195" y="122" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--muted)">Spin = 24h (day/night) · Orbit Sun = 365¼d (1 year)</text>
        </svg>
      `;

    case 'lever_pulley':
      return `
        <svg viewBox="0 0 380 120" width="100%" style="max-width:400px;" aria-label="Simple lever with fulcrum, load and effort">
          <polygon points="190,62 170,96 210,96" fill="#0284c7" stroke="#0369a1" stroke-width="2" />
          <line x1="56" y1="62" x2="324" y2="62" stroke="currentColor" stroke-width="6" stroke-linecap="round" />
          <rect x="64" y="34" width="38" height="26" rx="4" fill="#f59e0b" stroke="#b45309" stroke-width="2" />
          <text x="83" y="51" text-anchor="middle" font-size="9.5" font-weight="800" fill="#111">Load</text>
          <text x="296" y="42" text-anchor="middle" font-size="10" font-weight="800" fill="#16a34a">↓ Effort</text>
          <text x="190" y="112" text-anchor="middle" font-size="10" font-weight="800" fill="var(--text)">Fulcrum (pivot) — smaller effort lifts heavier load</text>
        </svg>
      `;

    case 'periscope_enquiry':
    default:
      return `
        <svg viewBox="0 0 380 135" width="100%" style="max-width:400px;" aria-label="Straight light rays reflecting off 45-degree mirrors">
          <path d="M90 22 L150 22 L150 112 L220 112 L220 48 L120 48" fill="none" stroke="var(--border)" stroke-width="2" />
          <line x1="138" y1="12" x2="164" y2="38" stroke="#0284c7" stroke-width="4" />
          <line x1="194" y1="98" x2="220" y2="124" stroke="#0284c7" stroke-width="4" />
          <polyline points="42,26 150,26 206,110 296,110" fill="none" stroke="#f59e0b" stroke-width="3" class="anim-draw-arc" />
          <text x="42" y="18" font-size="10.5" font-weight="800" fill="#d97706">Light Ray (Straight)</text>
          <text x="304" y="114" font-size="11" font-weight="800" fill="var(--text)">👁 Eye</text>
          <text x="190" y="128" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--muted)">45° Mirrors reflect straight light around obstacles</text>
        </svg>
      `;
  }
}
