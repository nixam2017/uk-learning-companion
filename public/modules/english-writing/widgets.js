/**
 * Inline SVG Story Mountains, Writer Toolkits & Cohesion Diagrams for KS2 English Writing.
 */

export function renderWritingDiagramSVG(kind) {
  switch (kind) {
    case 'story_mountain':
      return `
        <svg viewBox="0 0 380 138" width="100%" style="max-width:410px;" aria-label="Five-stage Story Mountain structure">
          <polyline points="22,108 92,82 154,68 214,26 286,74 358,104" fill="none" stroke="#db2777" stroke-width="3" class="anim-draw-arc" />
          <circle cx="48" cy="99" r="5" fill="#db2777" /><text x="48" y="122" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--text)">1. Opening</text>
          <circle cx="122" cy="75" r="5" fill="#db2777" /><text x="122" y="96" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--text)">2. Build-up</text>
          <circle cx="214" cy="26" r="6" fill="#f59e0b" /><text x="214" y="16" text-anchor="middle" font-size="10" font-weight="800" fill="#b45309">3. Climax Problem</text>
          <circle cx="286" cy="74" r="5" fill="#db2777" /><text x="286" y="96" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--text)">4. Resolution</text>
          <circle cx="348" cy="100" r="5" fill="#16a34a" /><text x="342" y="122" text-anchor="middle" font-size="9.5" font-weight="800" fill="#166534">5. Ending</text>
        </svg>
      `;

    case 'speech_sandwich':
      return `
        <svg viewBox="0 0 380 128" width="100%" style="max-width:410px;" aria-label="Direct speech punctuation rules">
          <rect x="20" y="18" width="340" height="44" rx="10" fill="#fdf2f8" stroke="#db2777" stroke-width="2" class="anim-flow-pop" />
          <text x="190" y="44" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text)">“Hold the lantern steady<tspan fill="#dc2626">,</tspan>” whispered Maya.</text>
          <text x="80" y="84" text-anchor="middle" font-size="9.5" font-weight="700" fill="#be185d">1. Capital inside “</text>
          <text x="190" y="84" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">2. Comma / ? / ! BEFORE ”</text>
          <text x="305" y="84" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">3. Lowercase reporting verb</text>
          <text x="190" y="110" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">New Speaker = New Line!</text>
        </svg>
      `;

    case 'nonfiction_report':
      return `
        <svg viewBox="0 0 380 132" width="100%" style="max-width:410px;" aria-label="Non-chronological report anatomy">
          <rect x="30" y="14" width="320" height="26" rx="6" fill="#db2777" class="anim-flow-pop" />
          <text x="190" y="31" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">Title + General Introduction ("Did you know...?")</text>
          <rect x="30" y="48" width="154" height="68" rx="8" fill="#fdf2f8" stroke="#db2777" class="anim-flow-pop" style="animation-delay:0.25s;" />
          <text x="107" y="68" text-anchor="middle" font-size="10" font-weight="800" fill="#9d174d">Sub-heading 1</text>
          <text x="107" y="86" text-anchor="middle" font-size="9.5" fill="var(--text)">Topic sentence first,</text>
          <text x="107" y="100" text-anchor="middle" font-size="9.5" fill="var(--muted)">clear present tense facts</text>
          <rect x="196" y="48" width="154" height="68" rx="8" fill="#e0f2fe" stroke="#0284c7" class="anim-flow-pop" style="animation-delay:0.45s;" />
          <text x="273" y="68" text-anchor="middle" font-size="10" font-weight="800" fill="#0369a1">Sub-heading 2</text>
          <text x="273" y="86" text-anchor="middle" font-size="9.5" fill="var(--text)">Glossary, labelled box</text>
          <text x="273" y="100" text-anchor="middle" font-size="9.5" fill="var(--muted)">or technical terms</text>
        </svg>
      `;

    case 'show_dont_tell':
      return `
        <svg viewBox="0 0 380 128" width="100%" style="max-width:410px;" aria-label="Show Don't Tell craft upgrade">
          <rect x="20" y="22" width="144" height="82" rx="10" fill="var(--warning-bg)" stroke="#d97706" class="anim-flow-pop" />
          <text x="92" y="44" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">TELL (Weak)</text>
          <text x="92" y="68" text-anchor="middle" font-size="10" fill="var(--text)">“Sam felt very scared</text>
          <text x="92" y="84" text-anchor="middle" font-size="10" fill="var(--text)">by the dark door.”</text>
          <text x="186" y="68" text-anchor="middle" font-size="16" font-weight="900" fill="#db2777">⇒</text>
          <rect x="206" y="22" width="156" height="82" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2" class="anim-flow-pop" style="animation-delay:0.35s;" />
          <text x="284" y="44" text-anchor="middle" font-size="10.5" font-weight="800" fill="#166534">SHOW (Vivid!)</text>
          <text x="284" y="66" text-anchor="middle" font-size="9.8" font-weight="600" fill="var(--text)">“Sam’s knuckles whitened</text>
          <text x="284" y="82" text-anchor="middle" font-size="9.8" font-weight="600" fill="var(--text)">as icy hinges groaned.”</text>
        </svg>
      `;

    case 'cohesion_bridges':
      return `
        <svg viewBox="0 0 380 128" width="100%" style="max-width:410px;" aria-label="Cohesive bridges connecting paragraphs">
          <rect x="20" y="34" width="100" height="58" rx="8" fill="#fdf2f8" stroke="#db2777" />
          <text x="70" y="58" text-anchor="middle" font-size="10" font-weight="800" fill="#9d174d">Paragraph 1</text>
          <text x="70" y="76" text-anchor="middle" font-size="9" fill="var(--text)">Problem idea</text>
          <rect x="132" y="46" width="116" height="34" rx="17" fill="#db2777" class="anim-flow-pulse" />
          <text x="190" y="67" text-anchor="middle" font-size="9.8" font-weight="800" fill="#fff">Consequently / Despite...</text>
          <rect x="260" y="34" width="100" height="58" rx="8" fill="#e0f2fe" stroke="#0284c7" />
          <text x="310" y="58" text-anchor="middle" font-size="10" font-weight="800" fill="#0369a1">Paragraph 2</text>
          <text x="310" y="76" text-anchor="middle" font-size="9" fill="var(--text)">Linked response</text>
          <text x="190" y="114" text-anchor="middle" font-size="9.5" fill="var(--muted)">Adverbials + Pronouns/Synonyms glue ideas smoothly</text>
        </svg>
      `;

    case 'precision_punctuation':
    default:
      return `
        <svg viewBox="0 0 380 128" width="100%" style="max-width:410px;" aria-label="Year 6 Greater-Depth Punctuation">
          <rect x="18" y="20" width="106" height="86" rx="10" fill="#fdf2f8" stroke="#db2777" class="anim-flow-pop" />
          <text x="71" y="44" text-anchor="middle" font-size="16" font-weight="900" fill="#db2777">;</text>
          <text x="71" y="64" text-anchor="middle" font-size="10" font-weight="800" fill="var(--text)">Semi-colon</text>
          <text x="71" y="82" text-anchor="middle" font-size="9" fill="var(--muted)">Links 2 equal clauses</text>

          <rect x="137" y="20" width="106" height="86" rx="10" fill="#e0f2fe" stroke="#0284c7" class="anim-flow-pop" style="animation-delay:0.25s;" />
          <text x="190" y="44" text-anchor="middle" font-size="16" font-weight="900" fill="#0284c7">:</text>
          <text x="190" y="64" text-anchor="middle" font-size="10" font-weight="800" fill="var(--text)">Colon</text>
          <text x="190" y="82" text-anchor="middle" font-size="9" fill="var(--muted)">Reveal / List ahead!</text>

          <rect x="256" y="20" width="106" height="86" rx="10" fill="#fef3c7" stroke="#d97706" class="anim-flow-pop" style="animation-delay:0.5s;" />
          <text x="309" y="44" text-anchor="middle" font-size="16" font-weight="900" fill="#b45309">—  vs  -</text>
          <text x="309" y="64" text-anchor="middle" font-size="10" font-weight="800" fill="var(--text)">Dash / Hyphen</text>
          <text x="309" y="82" text-anchor="middle" font-size="9" fill="var(--muted)">Aside vs joined compound</text>
        </svg>
      `;
  }
}
