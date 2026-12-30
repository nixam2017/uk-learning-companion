/**
 * Inline SVG Geographical Diagrams & OS Grid Models for KS2 Geography.
 */

export function renderGeographyDiagramSVG(kind, opts = {}) {
  switch (kind) {
    case 'uk_map_regions':
      return `
        <svg viewBox="0 0 380 140" width="100%" style="max-width:400px;" aria-label="UK Nations Capitals and Seas">
          <rect x="20" y="16" width="154" height="108" rx="10" fill="#ecfdf5" stroke="#059669" class="anim-flow-pop" />
          <text x="97" y="36" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">4 UK Nations &amp; Capitals</text>
          <text x="32" y="56" font-size="10" fill="var(--text)">• England → London</text>
          <text x="32" y="72" font-size="10" fill="var(--text)">• Scotland → Edinburgh</text>
          <text x="32" y="88" font-size="10" fill="var(--text)">• Wales → Cardiff</text>
          <text x="32" y="104" font-size="10" fill="var(--text)">• N. Ireland → Belfast</text>

          <rect x="196" y="16" width="164" height="108" rx="10" fill="#e0f2fe" stroke="#0284c7" class="anim-flow-pop" style="animation-delay:0.25s;" />
          <text x="278" y="36" text-anchor="middle" font-size="11" font-weight="800" fill="#0369a1">Key UK Physical Landmarks</text>
          <text x="208" y="56" font-size="10" fill="var(--text)">⛰ Highest: Ben Nevis (1345 m)</text>
          <text x="208" y="72" font-size="10" fill="var(--text)">〰 Longest: R. Severn (354 km)</text>
          <text x="208" y="88" font-size="10" fill="var(--text)">🌊 Seas: North, Irish &amp;</text>
          <text x="220" y="102" font-size="10" fill="var(--text)">English Channel</text>
        </svg>
      `;

    case 'water_cycle':
      return `
        <svg viewBox="0 0 380 140" width="100%" style="max-width:400px;" aria-label="Continuous Water Cycle process">
          <circle cx="52" cy="34" r="18" fill="#fbbf24" class="anim-flow-pulse" />
          <text x="52" y="64" text-anchor="middle" font-size="9.5" font-weight="700" fill="#d97706">Solar Heat</text>
          <rect x="20" y="102" width="150" height="26" rx="4" fill="#0284c7" />
          <text x="95" y="119" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">Ocean / Sea</text>
          <path d="M 95 100 L 95 44" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="4 3" class="anim-draw-arc" />
          <text x="103" y="78" font-size="9.5" font-weight="800" fill="#0284c7">1. Evaporation ↑</text>

          <ellipse cx="220" cy="32" rx="48" ry="16" fill="#cbd5e1" stroke="#64748b" />
          <text x="220" y="36" text-anchor="middle" font-size="10" font-weight="800" fill="#1e293b">2. Condensation</text>
          <path d="M 274 36 L 316 58" stroke="#0284c7" stroke-width="2.5" />
          <text x="296" y="76" font-size="9.5" font-weight="800" fill="#2563eb">3. Rain / Snow</text>
          <polygon points="270,126 322,64 366,126" fill="#86efac" stroke="#15803d" />
          <path d="M 304 88 C 280 100 220 112 170 115" stroke="#0284c7" stroke-width="3" fill="none" />
          <text x="236" y="122" font-size="9.5" font-weight="700" fill="#065f46">4. Rivers return to sea</text>
        </svg>
      `;

    case 'tectonic_volcano':
      return `
        <svg viewBox="0 0 380 138" width="100%" style="max-width:400px;" aria-label="Volcano magma chamber and Earth layers">
          <rect x="20" y="108" width="340" height="22" rx="4" fill="#ea580c" opacity="0.85" />
          <text x="190" y="123" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">Hot Mantle Magma Chamber Beneath Tectonic Plates</text>
          <polygon points="105,108 168,36 212,36 275,108" fill="#78716c" stroke="#44403c" stroke-width="2" />
          <rect x="182" y="36" width="16" height="72" fill="#f97316" class="anim-flow-pulse" />
          <circle cx="190" cy="24" r="10" fill="#cbd5e1" class="anim-flow-pop" />
          <circle cx="206" cy="20" r="8" fill="#94a3b8" class="anim-flow-pop" style="animation-delay:0.25s;" />
          <text x="285" y="42" font-size="9.5" font-weight="700" fill="var(--text)">Ash cloud &amp; crater</text>
          <text x="285" y="68" font-size="9.5" font-weight="700" fill="#dc2626">Lava flows outside</text>
          <text x="92" y="54" text-anchor="end" font-size="9.5" font-weight="700" fill="var(--muted)">Crust plates collide</text>
        </svg>
      `;

    case 'latitude_globe':
      return `
        <svg viewBox="0 0 380 140" width="100%" style="max-width:400px;" aria-label="Global latitude lines and Prime Meridian">
          <circle cx="110" cy="70" r="56" fill="#e0f2fe" stroke="#0284c7" stroke-width="2" />
          <line x1="54" y1="70" x2="166" y2="70" stroke="#dc2626" stroke-width="2.5" />
          <line x1="60" y1="48" x2="160" y2="48" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="4 2" />
          <line x1="60" y1="92" x2="160" y2="92" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="4 2" />
          <line x1="110" y1="14" x2="110" y2="126" stroke="#059669" stroke-width="2" />
          <text x="190" y="34" font-size="10" font-weight="700" fill="#b45309">— Tropic of Cancer (23.5° N)</text>
          <text x="190" y="56" font-size="10" font-weight="800" fill="#dc2626">— Equator (0° Latitude)</text>
          <text x="190" y="78" font-size="10" font-weight="700" fill="#b45309">— Tropic of Capricorn (23.5° S)</text>
          <text x="190" y="102" font-size="10" font-weight="800" fill="#059669">| Prime Meridian (0° Greenwich GMT)</text>
          <text x="190" y="122" font-size="9.5" fill="var(--muted)">15° East = +1 hr · 15° West = −1 hr</text>
        </svg>
      `;

    case 'world_biomes':
      return `
        <svg viewBox="0 0 380 132" width="100%" style="max-width:400px;" aria-label="Major World Biomes and Trade">
          <rect x="16" y="18" width="106" height="94" rx="10" fill="#dcfce7" stroke="#16a34a" class="anim-flow-pop" />
          <text x="69" y="40" text-anchor="middle" font-size="10.5" font-weight="800" fill="#166534">Rainforest</text>
          <text x="69" y="60" text-anchor="middle" font-size="9.5" fill="var(--text)">Equator hot &amp; wet</text>
          <text x="69" y="76" text-anchor="middle" font-size="9.5" fill="var(--muted)">Amazon (S. America)</text>

          <rect x="137" y="18" width="106" height="94" rx="10" fill="#fef3c7" stroke="#d97706" class="anim-flow-pop" style="animation-delay:0.2s;" />
          <text x="190" y="40" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">Arid Desert</text>
          <text x="190" y="60" text-anchor="middle" font-size="9.5" fill="var(--text)">Dry near Tropics</text>
          <text x="190" y="76" text-anchor="middle" font-size="9.5" fill="var(--muted)">&lt; 25 cm rain/year</text>

          <rect x="258" y="18" width="106" height="94" rx="10" fill="#e0f2fe" stroke="#0284c7" class="anim-flow-pop" style="animation-delay:0.4s;" />
          <text x="311" y="40" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">Arctic Tundra</text>
          <text x="311" y="60" text-anchor="middle" font-size="9.5" fill="var(--text)">Frozen permafrost</text>
          <text x="311" y="76" text-anchor="middle" font-size="9.5" fill="var(--muted)">Treeless near poles</text>
        </svg>
      `;

    case 'europe_region':
      return `
        <svg viewBox="0 0 380 124" width="100%" style="max-width:400px;" aria-label="Climate contrast: UK vs Mediterranean Bay of Naples">
          <rect x="14" y="16" width="166" height="92" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2" />
          <text x="97" y="40" text-anchor="middle" font-size="11" font-weight="800" fill="#0369a1">United Kingdom</text>
          <text x="97" y="60" text-anchor="middle" font-size="9.5" fill="var(--text)">Temperate Maritime</text>
          <text x="97" y="78" text-anchor="middle" font-size="9" fill="var(--muted)">Mild winters · Rain all year</text>
          <text x="97" y="96" text-anchor="middle" font-size="9" font-weight="700" fill="#0284c7">Rolling green hills</text>
          <rect x="200" y="16" width="166" height="92" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2" />
          <text x="283" y="40" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">Bay of Naples (Italy)</text>
          <text x="283" y="60" text-anchor="middle" font-size="9.5" fill="var(--text)">Mediterranean Climate</text>
          <text x="283" y="78" text-anchor="middle" font-size="9" fill="var(--muted)">Hot dry summers · Mild winters</text>
          <text x="283" y="96" text-anchor="middle" font-size="9" font-weight="700" fill="#d97706">Volcanic soil &amp; olives</text>
        </svg>
      `;

    case 'ordnance_grid':
    default: {
      const targetE = opts.targetE ?? 43;
      const targetN = opts.targetN ?? 12;
      return `
        <svg viewBox="0 0 380 144" width="100%" style="max-width:400px;" aria-label="OS 4-figure Grid Reference map">
          <rect x="70" y="16" width="180" height="100" fill="#ecfdf5" stroke="var(--text)" stroke-width="1.5" />
          <line x1="130" y1="16" x2="130" y2="116" stroke="var(--border)" stroke-width="1.5" />
          <line x1="190" y1="16" x2="190" y2="116" stroke="var(--border)" stroke-width="1.5" />
          <line x1="70" y1="50" x2="250" y2="50" stroke="var(--border)" stroke-width="1.5" />
          <line x1="70" y1="84" x2="250" y2="84" stroke="var(--border)" stroke-width="1.5" />
          <rect x="130" y="50" width="60" height="34" fill="#fde047" opacity="0.7" class="anim-flow-pulse" />
          <circle cx="160" cy="67" r="6" fill="#059669" />
          <text x="160" y="61" text-anchor="middle" font-size="9" font-weight="800" fill="#065f46">⛺ Camp</text>
          <text x="70" y="130" text-anchor="middle" font-size="10" font-weight="800" fill="var(--text)">42</text>
          <text x="130" y="130" text-anchor="middle" font-size="10" font-weight="800" fill="#dc2626">43</text>
          <text x="190" y="130" text-anchor="middle" font-size="10" font-weight="800" fill="var(--text)">44</text>
          <text x="250" y="130" text-anchor="middle" font-size="10" font-weight="800" fill="var(--text)">45</text>
          <text x="58" y="88" text-anchor="end" font-size="10" font-weight="800" fill="#dc2626">12</text>
          <text x="58" y="54" text-anchor="end" font-size="10" font-weight="800" fill="var(--text)">13</text>
          <text x="58" y="22" text-anchor="end" font-size="10" font-weight="800" fill="var(--text)">14</text>
          <text x="266" y="46" font-size="10" font-weight="800" fill="var(--primary)">Eastings → ${targetE}</text>
          <text x="266" y="64" font-size="10" font-weight="800" fill="var(--primary)">Northings ↑ ${targetN}</text>
          <text x="266" y="84" font-size="11" font-weight="800" fill="#059669">Grid: ${targetE} ${targetN}</text>
        </svg>
      `;
    }
  }
}
