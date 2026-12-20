// Animal data + hand-drawn SVG illustrations (200×200 viewBox).
// Style: soft flat shapes, dark warm eyes with a highlight, rosy cheeks.

const INK = '#2B1D14';

const eye = (x, y, r = 6, ink = INK) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${ink}"/>` +
  `<circle cx="${x + r * 0.35}" cy="${y - r * 0.4}" r="${r * 0.38}" fill="#fff"/>`;

const cheeks = (x1, x2, y, rx = 8, ry = 5, c = '#F0857A', o = 0.35) =>
  `<ellipse cx="${x1}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="${o}"/>` +
  `<ellipse cx="${x2}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="${o}"/>`;

// circles arranged in a ring — for manes and fluffy edges
const ring = (cx, cy, rad, n, r, fill, phase = 0) => {
  let s = '';
  for (let i = 0; i < n; i++) {
    const a = phase + (i / n) * Math.PI * 2;
    s += `<circle cx="${(cx + Math.cos(a) * rad).toFixed(1)}" cy="${(cy + Math.sin(a) * rad).toFixed(1)}" r="${r}" fill="${fill}"/>`;
  }
  return s;
};

const water = (y, c1 = '#A7D6F0', c2 = '#8CC6E8') =>
  `<path d="M0 ${y} Q25 ${y - 8} 50 ${y} T100 ${y} T150 ${y} T200 ${y} V200 H0Z" fill="${c1}"/>` +
  `<path d="M0 ${y + 14} Q25 ${y + 7} 50 ${y + 14} T100 ${y + 14} T150 ${y + 14} T200 ${y + 14} V200 H0Z" fill="${c2}"/>`;

const svg = (body) =>
  `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;

const ART = {
  lion: () => svg(`
    ${ring(100, 104, 60, 14, 24, '#D0802A', 0.2)}
    <circle cx="100" cy="104" r="64" fill="#D98B2F"/>
    ${ring(100, 104, 50, 14, 16, '#E39A3E', 0.4)}
    <circle cx="66" cy="62" r="14" fill="#F2B655"/><circle cx="66" cy="62" r="7" fill="#E3964A"/>
    <circle cx="134" cy="62" r="14" fill="#F2B655"/><circle cx="134" cy="62" r="7" fill="#E3964A"/>
    <ellipse cx="100" cy="108" rx="44" ry="42" fill="#F5BF5F"/>
    <ellipse cx="88" cy="128" rx="16" ry="13" fill="#FCE7BD"/>
    <ellipse cx="112" cy="128" rx="16" ry="13" fill="#FCE7BD"/>
    <ellipse cx="100" cy="140" rx="9" ry="6" fill="#FCE7BD"/>
    ${cheeks(70, 130, 118)}
    ${eye(83, 99)}${eye(117, 99)}
    <path d="M90 114 Q100 108 110 114 Q105 123 100 124 Q95 123 90 114Z" fill="#7A4A2A"/>
    <path d="M100 124 V130 M100 130 Q94 137 87 133 M100 130 Q106 137 113 133" stroke="#7A4A2A" stroke-width="3" fill="none" stroke-linecap="round"/>
  `),

  tiger: () => svg(`
    <circle cx="62" cy="58" r="18" fill="#EE8A2A"/><circle cx="62" cy="58" r="9" fill="#FFF1DE"/>
    <circle cx="138" cy="58" r="18" fill="#EE8A2A"/><circle cx="138" cy="58" r="9" fill="#FFF1DE"/>
    <ellipse cx="58" cy="124" rx="20" ry="16" fill="#F59A3A"/>
    <ellipse cx="142" cy="124" rx="20" ry="16" fill="#F59A3A"/>
    <ellipse cx="100" cy="106" rx="56" ry="52" fill="#F59A3A"/>
    <ellipse cx="80" cy="96" rx="15" ry="11" fill="#FFF6EA"/>
    <ellipse cx="120" cy="96" rx="15" ry="11" fill="#FFF6EA"/>
    <ellipse cx="100" cy="140" rx="20" ry="12" fill="#FFF6EA"/>
    <ellipse cx="87" cy="127" rx="17" ry="14" fill="#FFF6EA"/>
    <ellipse cx="113" cy="127" rx="17" ry="14" fill="#FFF6EA"/>
    <g stroke="#3A2A20" stroke-linecap="round" fill="none">
      <path d="M100 56 V76" stroke-width="6"/>
      <path d="M86 60 Q90 68 89 77" stroke-width="5"/>
      <path d="M114 60 Q110 68 111 77" stroke-width="5"/>
      <path d="M44 96 Q54 98 60 94" stroke-width="5"/>
      <path d="M42 110 Q54 112 62 107" stroke-width="5"/>
      <path d="M156 96 Q146 98 140 94" stroke-width="5"/>
      <path d="M158 110 Q146 112 138 107" stroke-width="5"/>
      <path d="M46 126 Q54 126 60 122" stroke-width="4"/>
      <path d="M154 126 Q146 126 140 122" stroke-width="4"/>
    </g>
    ${cheeks(68, 132, 118)}
    ${eye(81, 97)}${eye(119, 97)}
    <path d="M91 114 Q100 109 109 114 Q105 121 100 122 Q95 121 91 114Z" fill="#E07B72"/>
    <path d="M100 122 V128 M100 128 Q94 135 88 131 M100 128 Q106 135 112 131" stroke="#3A2A20" stroke-width="3" fill="none" stroke-linecap="round"/>
  `),

  elephant: () => svg(`
    <ellipse cx="46" cy="96" rx="40" ry="48" fill="#A3ADBB" transform="rotate(-12 46 96)"/>
    <ellipse cx="154" cy="96" rx="40" ry="48" fill="#A3ADBB" transform="rotate(12 154 96)"/>
    <ellipse cx="50" cy="98" rx="27" ry="34" fill="#E3B3BA" transform="rotate(-12 50 98)"/>
    <ellipse cx="150" cy="98" rx="27" ry="34" fill="#E3B3BA" transform="rotate(12 150 98)"/>
    <ellipse cx="100" cy="88" rx="44" ry="44" fill="#B5BECA"/>
    <path d="M84 106 Q80 148 94 168 Q103 180 115 172 Q123 165 115 158 Q106 163 103 150 Q99 132 116 106Z" fill="#B5BECA"/>
    <g stroke="#97A1AF" stroke-width="3" stroke-linecap="round">
      <path d="M88 132 H100"/><path d="M90 144 H102"/><path d="M95 156 H105"/>
    </g>
    <path d="M78 116 Q72 130 80 136" stroke="#FFFDF7" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M122 116 Q128 130 120 136" stroke="#FFFDF7" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M96 46 Q94 36 90 32 M102 45 Q103 35 106 30" stroke="#8D97A5" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${cheeks(72, 128, 104)}
    ${eye(82, 88, 5.5)}${eye(118, 88, 5.5)}
  `),

  hippo: () => svg(`
    <circle cx="64" cy="54" r="11" fill="#9A85A5"/><circle cx="64" cy="54" r="5.5" fill="#D9A3B8"/>
    <circle cx="136" cy="54" r="11" fill="#9A85A5"/><circle cx="136" cy="54" r="5.5" fill="#D9A3B8"/>
    <ellipse cx="100" cy="84" rx="44" ry="38" fill="#A893B2"/>
    <circle cx="80" cy="70" r="13" fill="#A893B2"/><circle cx="120" cy="70" r="13" fill="#A893B2"/>
    <ellipse cx="100" cy="132" rx="62" ry="44" fill="#BAA7C3"/>
    ${eye(80, 72, 6)}${eye(120, 72, 6)}
    <ellipse cx="80" cy="116" rx="7" ry="5" fill="#6E5878"/>
    <ellipse cx="120" cy="116" rx="7" ry="5" fill="#6E5878"/>
    ${cheeks(52, 148, 136, 10, 6)}
    <path d="M60 146 Q100 166 140 146" stroke="#7E6888" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <rect x="80" y="150" width="9" height="10" rx="3" fill="#FFFDF7"/>
    <rect x="111" y="150" width="9" height="10" rx="3" fill="#FFFDF7"/>
  `),

  bear: () => svg(`
    <circle cx="58" cy="58" r="19" fill="#8A5A3C"/><circle cx="58" cy="58" r="9.5" fill="#C48B63"/>
    <circle cx="142" cy="58" r="19" fill="#8A5A3C"/><circle cx="142" cy="58" r="9.5" fill="#C48B63"/>
    <ellipse cx="100" cy="106" rx="57" ry="53" fill="#96623F"/>
    <ellipse cx="100" cy="128" rx="27" ry="21" fill="#D9AA79"/>
    ${cheeks(68, 132, 120)}
    ${eye(80, 98)}${eye(120, 98)}
    <ellipse cx="100" cy="118" rx="10.5" ry="7.5" fill="#3B2618"/>
    <ellipse cx="97" cy="115.5" rx="3.5" ry="2" fill="#fff" opacity=".6"/>
    <path d="M100 125 V132 M100 132 Q94 138 88 134 M100 132 Q106 138 112 134" stroke="#3B2618" stroke-width="3" fill="none" stroke-linecap="round"/>
  `),

  monkey: () => svg(`
    <circle cx="46" cy="102" r="19" fill="#8A5A3B"/><circle cx="46" cy="102" r="11" fill="#F1C99A"/>
    <circle cx="154" cy="102" r="19" fill="#8A5A3B"/><circle cx="154" cy="102" r="11" fill="#F1C99A"/>
    <circle cx="100" cy="100" r="54" fill="#8A5A3B"/>
    <path d="M88 48 Q96 36 104 48 Q110 38 116 50" stroke="#8A5A3B" stroke-width="7" fill="none" stroke-linecap="round"/>
    <circle cx="84" cy="94" r="23" fill="#F1C99A"/>
    <circle cx="116" cy="94" r="23" fill="#F1C99A"/>
    <ellipse cx="100" cy="126" rx="32" ry="24" fill="#F1C99A"/>
    ${cheeks(72, 128, 116)}
    ${eye(86, 94)}${eye(114, 94)}
    <circle cx="96" cy="112" r="2.2" fill="#6B4329"/><circle cx="104" cy="112" r="2.2" fill="#6B4329"/>
    <path d="M84 126 Q100 142 116 126" stroke="#6B4329" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  `),

  wolf: () => svg(`
    <path d="M56 80 L62 26 L98 60Z" fill="#7F8896"/>
    <path d="M144 80 L138 26 L102 60Z" fill="#7F8896"/>
    <path d="M65 68 L68 40 L88 60Z" fill="#DCC6C6"/>
    <path d="M135 68 L132 40 L112 60Z" fill="#DCC6C6"/>
    <path d="M52 98 L34 128 L64 122Z" fill="#8C95A3"/>
    <path d="M148 98 L166 128 L136 122Z" fill="#8C95A3"/>
    <ellipse cx="100" cy="100" rx="52" ry="48" fill="#8C95A3"/>
    <path d="M56 110 Q66 146 100 152 Q134 146 144 110 Q124 128 100 128 Q76 128 56 110Z" fill="#E9ECF1"/>
    <ellipse cx="100" cy="128" rx="24" ry="20" fill="#E9ECF1"/>
    <ellipse cx="82" cy="84" rx="9" ry="5" fill="#E9ECF1"/>
    <ellipse cx="118" cy="84" rx="9" ry="5" fill="#E9ECF1"/>
    ${cheeks(70, 130, 118)}
    ${eye(83, 98, 5.5)}${eye(117, 98, 5.5)}
    <ellipse cx="100" cy="118" rx="10" ry="7" fill="#2B2D35"/>
    <path d="M100 125 V131 M100 131 Q94 137 88 133 M100 131 Q106 137 112 133" stroke="#2B2D35" stroke-width="3" fill="none" stroke-linecap="round"/>
  `),

  owl: () => svg(`
    <rect x="28" y="172" width="144" height="14" rx="7" fill="#7A5232"/>
    <ellipse cx="50" cy="124" rx="15" ry="36" fill="#7E5639" transform="rotate(10 50 124)"/>
    <ellipse cx="150" cy="124" rx="15" ry="36" fill="#7E5639" transform="rotate(-10 150 124)"/>
    <ellipse cx="100" cy="116" rx="52" ry="60" fill="#8E6446"/>
    <circle cx="100" cy="76" r="50" fill="#8E6446"/>
    <g fill="#F3E7D6">
      <circle cx="74" cy="40" r="3.2"/><circle cx="90" cy="33" r="3.2"/><circle cx="110" cy="33" r="3.2"/><circle cx="126" cy="40" r="3.2"/>
      <circle cx="60" cy="56" r="3"/><circle cx="140" cy="56" r="3"/>
      <circle cx="44" cy="110" r="3"/><circle cx="54" cy="128" r="3"/><circle cx="46" cy="146" r="3"/>
      <circle cx="156" cy="110" r="3"/><circle cx="146" cy="128" r="3"/><circle cx="154" cy="146" r="3"/>
    </g>
    <ellipse cx="100" cy="142" rx="34" ry="30" fill="#E6D2B6"/>
    <g fill="#9C7352">
      <ellipse cx="86" cy="130" rx="5" ry="3.4"/><ellipse cx="104" cy="128" rx="5" ry="3.4"/><ellipse cx="118" cy="136" rx="5" ry="3.4"/>
      <ellipse cx="80" cy="146" rx="5" ry="3.4"/><ellipse cx="96" cy="144" rx="5" ry="3.4"/><ellipse cx="112" cy="150" rx="5" ry="3.4"/>
      <ellipse cx="90" cy="160" rx="5" ry="3.4"/><ellipse cx="106" cy="164" rx="5" ry="3.4"/>
    </g>
    <circle cx="78" cy="82" r="25" fill="#EADBC5"/>
    <circle cx="122" cy="82" r="25" fill="#EADBC5"/>
    <circle cx="78" cy="82" r="17" fill="none" stroke="#D3BC9C" stroke-width="2.5"/>
    <circle cx="122" cy="82" r="17" fill="none" stroke="#D3BC9C" stroke-width="2.5"/>
    ${eye(78, 82, 10)}${eye(122, 82, 10)}
    ${cheeks(64, 136, 102, 7, 4)}
    <path d="M93 98 H107 L100 112Z" fill="#E8B23A" stroke="#E8B23A" stroke-width="3" stroke-linejoin="round"/>
    <g fill="#E8B23A"><circle cx="84" cy="174" r="5"/><circle cx="92" cy="175" r="5"/><circle cx="108" cy="175" r="5"/><circle cx="116" cy="174" r="5"/></g>
  `),

  frog: () => svg(`
    <ellipse cx="62" cy="176" rx="20" ry="9" fill="#58A83A"/>
    <ellipse cx="138" cy="176" rx="20" ry="9" fill="#58A83A"/>
    <ellipse cx="100" cy="142" rx="58" ry="40" fill="#6CC04A"/>
    <ellipse cx="100" cy="106" rx="58" ry="40" fill="#6CC04A"/>
    <circle cx="68" cy="74" r="22" fill="#6CC04A"/>
    <circle cx="132" cy="74" r="22" fill="#6CC04A"/>
    <circle cx="68" cy="72" r="15" fill="#fff"/>
    <circle cx="132" cy="72" r="15" fill="#fff"/>
    ${eye(70, 73, 8)}${eye(130, 73, 8)}
    <ellipse cx="100" cy="150" rx="34" ry="24" fill="#C9EB9B"/>
    <g fill="#58A83A"><circle cx="100" cy="88" r="5"/><circle cx="86" cy="96" r="3.5"/><circle cx="116" cy="94" r="4"/></g>
    ${cheeks(56, 144, 116, 10, 6)}
    <circle cx="94" cy="104" r="2" fill="#3E7F2A"/><circle cx="106" cy="104" r="2" fill="#3E7F2A"/>
    <path d="M64 112 Q100 136 136 112" stroke="#3E7F2A" stroke-width="4" fill="none" stroke-linecap="round"/>
    <g fill="#58A83A"><circle cx="48" cy="178" r="5"/><circle cx="58" cy="182" r="5"/><circle cx="152" cy="178" r="5"/><circle cx="142" cy="182" r="5"/></g>
  `),

  snake: () => svg(`
    <ellipse cx="100" cy="164" rx="64" ry="20" fill="#4E9A66"/>
    <ellipse cx="100" cy="160" rx="62" ry="18" fill="#5DB075"/>
    <ellipse cx="96" cy="142" rx="48" ry="16" fill="#4E9A66"/>
    <ellipse cx="96" cy="138" rx="46" ry="15" fill="#5DB075"/>
    <ellipse cx="102" cy="122" rx="34" ry="13" fill="#4E9A66"/>
    <ellipse cx="102" cy="118" rx="32" ry="12" fill="#5DB075"/>
    <g fill="#F2D06B">
      <circle cx="56" cy="160" r="4"/><circle cx="78" cy="166" r="4"/><circle cx="102" cy="168" r="4"/><circle cx="126" cy="166" r="4"/><circle cx="148" cy="160" r="4"/>
      <circle cx="62" cy="140" r="3.5"/><circle cx="84" cy="146" r="3.5"/><circle cx="108" cy="146" r="3.5"/><circle cx="130" cy="140" r="3.5"/>
      <circle cx="82" cy="122" r="3"/><circle cx="124" cy="122" r="3"/>
    </g>
    <path d="M116 120 Q134 96 118 76" stroke="#5DB075" stroke-width="22" fill="none" stroke-linecap="round"/>
    <path d="M118 82 L118 94 L113 100 M118 94 L123 100" stroke="#E0475B" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse cx="118" cy="64" rx="27" ry="21" fill="#5DB075"/>
    <circle cx="118" cy="50" r="3.5" fill="#F2D06B"/>
    ${cheeks(100, 136, 72, 6, 4)}
    ${eye(107, 60, 5.5)}${eye(129, 60, 5.5)}
    <path d="M108 74 Q118 81 128 74" stroke="#2F6B43" stroke-width="3" fill="none" stroke-linecap="round"/>
  `),

  whale: () => svg(`
    <g fill="#8EC9F0">
      <path d="M66 58 Q56 36 44 30 Q58 34 66 48 Q72 32 86 28 Q74 38 70 58Z"/>
      <circle cx="44" cy="26" r="4"/><circle cx="88" cy="24" r="4"/><circle cx="64" cy="20" r="4"/>
    </g>
    ${water(150)}
    <path d="M24 112 Q32 70 96 70 Q148 72 166 100 L188 80 Q186 104 176 112 Q188 122 190 140 L164 122 Q138 148 88 148 Q30 148 24 112Z" fill="#4D6E9C"/>
    <path d="M28 118 Q44 146 92 146 Q134 146 156 128 Q120 136 86 134 Q48 132 28 118Z" fill="#DDE7F2"/>
    <g stroke="#B7C8DC" stroke-width="2" stroke-linecap="round">
      <path d="M46 132 Q70 140 96 140"/><path d="M60 138 Q84 144 110 142"/>
    </g>
    <path d="M80 126 Q72 158 50 170 Q76 168 96 134Z" fill="#5E80AE"/>
    ${cheeks(52, 52, 118, 7, 4)}
    ${eye(56, 104, 5.5)}
    <path d="M30 116 Q40 124 50 120" stroke="#2F4C75" stroke-width="3" fill="none" stroke-linecap="round"/>
  `),

  parrot: () => svg(`
    <rect x="24" y="174" width="152" height="13" rx="6.5" fill="#7A5232"/>
    <path d="M112 166 L98 200 L132 200Z" fill="#2F7FD8"/>
    <ellipse cx="104" cy="126" rx="40" ry="52" fill="#E23D3D"/>
    <ellipse cx="124" cy="134" rx="25" ry="40" fill="#F7C948" transform="rotate(-8 124 134)"/>
    <ellipse cx="128" cy="150" rx="21" ry="28" fill="#2F7FD8" transform="rotate(-8 128 150)"/>
    <g stroke="#2365B4" stroke-width="2.5" stroke-linecap="round"><path d="M118 150 Q128 158 138 150"/><path d="M118 162 Q128 170 138 162"/></g>
    <circle cx="100" cy="76" r="37" fill="#E23D3D"/>
    <ellipse cx="88" cy="78" rx="19" ry="17" fill="#FFF4EC"/>
    <path d="M70 66 Q48 66 46 86 Q46 102 58 108 Q56 94 66 90 Q74 86 74 76Z" fill="#F2E6D8"/>
    <path d="M58 108 Q66 106 72 96 Q70 88 64 90 Q58 96 58 108Z" fill="#3A3A3A"/>
    ${eye(90, 74, 5.5)}
    <g fill="#F2B4A8"><circle cx="82" cy="86" r="1.6"/><circle cx="88" cy="88" r="1.6"/><circle cx="94" cy="87" r="1.6"/></g>
    <g fill="#5B5B5B"><circle cx="90" cy="176" r="5"/><circle cx="100" cy="177" r="5"/><circle cx="110" cy="176" r="5"/></g>
  `),

  orca: () => svg(`
    ${water(152)}
    <path d="M96 82 L108 30 Q114 58 128 84Z" fill="#1F2633"/>
    <path d="M22 116 Q34 80 94 78 Q148 78 168 104 L192 86 Q188 110 180 118 Q192 128 192 144 L166 126 Q138 150 90 150 Q30 150 22 116Z" fill="#1F2633"/>
    <path d="M26 122 Q40 148 90 148 Q120 148 140 138 Q118 130 96 132 Q70 136 54 128 Q40 126 26 122Z" fill="#FFFFFF"/>
    <ellipse cx="66" cy="98" rx="15" ry="7" fill="#FFFFFF" transform="rotate(-12 66 98)"/>
    <ellipse cx="126" cy="86" rx="16" ry="5" fill="#8C96A6"/>
    <path d="M82 128 Q78 160 60 172 Q84 168 98 136Z" fill="#1F2633"/>
    ${eye(50, 108, 4.5, '#0D1118')}
    <path d="M26 118 Q36 126 48 123" stroke="#5B6577" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  `),

  sealion: () => svg(`
    ${water(168)}
    <path d="M40 176 Q60 150 100 152 Q150 152 166 176Z" fill="#9AA5AE"/>
    <path d="M78 176 Q62 132 84 96 Q94 74 114 72 Q132 74 134 102 Q138 140 132 176Z" fill="#7B5B45"/>
    <path d="M92 176 Q84 140 98 110 Q118 112 124 140 Q126 160 122 176Z" fill="#94735C"/>
    <path d="M90 138 Q60 158 64 178 Q84 172 102 150Z" fill="#664A38"/>
    <ellipse cx="112" cy="66" rx="25" ry="23" fill="#7B5B45"/>
    <ellipse cx="136" cy="74" rx="17" ry="12" fill="#94735C"/>
    <ellipse cx="150" cy="70" rx="5" ry="4" fill="#2B1D14"/>
    <g stroke="#E8DCCD" stroke-width="1.6" stroke-linecap="round">
      <path d="M140 76 L162 72"/><path d="M140 79 L162 80"/><path d="M138 82 L158 88"/>
    </g>
    <path d="M132 82 Q138 86 146 82" stroke="#4E3828" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    ${cheeks(124, 124, 80, 6, 4)}
    ${eye(116, 60, 5.5)}
  `),

  elk: () => svg(`
    <g stroke="#E6D3B0" stroke-width="7" stroke-linecap="round" fill="none">
      <path d="M80 62 Q62 40 52 10"/><path d="M68 46 Q52 46 38 38"/><path d="M60 30 Q46 26 38 14"/><path d="M56 20 Q62 10 68 4"/>
      <path d="M120 62 Q138 40 148 10"/><path d="M132 46 Q148 46 162 38"/><path d="M140 30 Q154 26 162 14"/><path d="M144 20 Q138 10 132 4"/>
    </g>
    <path d="M80 116 C74 150 66 178 60 200 H140 C134 178 126 150 120 116Z" fill="#7A5239"/>
    <path d="M82 132 Q78 150 80 164 L88 156 L92 170 L100 158 L106 172 L112 158 L118 168 L120 150 Q122 140 118 132Z" fill="#5E3F2B"/>
    <ellipse cx="62" cy="76" rx="18" ry="9" fill="#A9724A" transform="rotate(-20 62 76)"/>
    <ellipse cx="138" cy="76" rx="18" ry="9" fill="#A9724A" transform="rotate(20 138 76)"/>
    <ellipse cx="62" cy="76" rx="11" ry="4.5" fill="#E3B98F" transform="rotate(-20 62 76)"/>
    <ellipse cx="138" cy="76" rx="11" ry="4.5" fill="#E3B98F" transform="rotate(20 138 76)"/>
    <path d="M74 66 Q100 52 126 66 Q134 104 120 140 Q100 158 80 140 Q66 104 74 66Z" fill="#B07A4F"/>
    <ellipse cx="100" cy="140" rx="19" ry="15" fill="#7C553C"/>
    <ellipse cx="93" cy="140" rx="3" ry="4" fill="#3B2618"/><ellipse cx="107" cy="140" rx="3" ry="4" fill="#3B2618"/>
    ${cheeks(80, 120, 114, 7, 4)}
    ${eye(86, 98, 5.5)}${eye(114, 98, 5.5)}
  `),

  eagle: () => svg(`
    <path d="M56 200 Q54 150 84 128 L148 126 Q178 158 172 200Z" fill="#5A3E2B"/>
    <path d="M70 140 Q76 150 86 146 Q92 156 102 150 Q110 160 120 152 Q130 160 140 150 Q150 156 156 144 L150 112 L78 112Z" fill="#FFFFFF"/>
    <circle cx="112" cy="92" r="46" fill="#FFFFFF"/>
    <path d="M140 60 Q160 84 154 120 Q146 136 128 140 Q150 116 140 60Z" fill="#E7ECF2"/>
    <path d="M74 80 Q42 80 34 104 Q36 118 46 116 Q48 104 60 102 Q68 112 80 108Z" fill="#F5B83D"/>
    <path d="M46 116 Q42 110 46 104" stroke="#D99A22" stroke-width="2" fill="none"/>
    <path d="M62 102 Q70 104 80 102" stroke="#D99A22" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <circle cx="94" cy="80" r="9" fill="#F5D36B"/>
    ${eye(94, 80, 5.5)}
    <path d="M82 70 Q94 64 106 70" stroke="#9AA3AE" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${cheeks(104, 104, 98, 7, 4)}
  `),

  raven: () => svg(`
    <rect x="30" y="172" width="140" height="13" rx="6.5" fill="#7A5232"/>
    <path d="M146 128 L192 152 L186 164 L142 148Z" fill="#23263A"/>
    <path d="M96 150 L94 174 M114 150 L114 174" stroke="#1B1D2B" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="108" cy="122" rx="52" ry="38" fill="#2D3142" transform="rotate(-14 108 122)"/>
    <ellipse cx="122" cy="118" rx="38" ry="22" fill="#3B4058" transform="rotate(-18 122 118)"/>
    <path d="M100 112 Q124 102 150 106" stroke="#5B6188" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
    <circle cx="72" cy="80" r="29" fill="#2D3142"/>
    <path d="M48 72 Q20 78 14 92 Q32 92 50 88Z" fill="#1E2130"/>
    <path d="M48 72 Q36 72 30 78" stroke="#3B4058" stroke-width="2" fill="none"/>
    <circle cx="70" cy="74" r="7" fill="#fff"/>
    ${eye(70, 74, 5, '#141622')}
    <path d="M58 64 Q66 58 78 60" stroke="#5B6188" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".8"/>
  `),

  woodpecker: () => svg(`
    <rect x="10" y="0" width="54" height="200" fill="#9B6B43"/>
    <g stroke="#82552F" stroke-width="3" stroke-linecap="round"><path d="M22 20 V60"/><path d="M40 70 V120"/><path d="M26 130 V180"/><path d="M52 10 V40"/><path d="M50 150 V196"/></g>
    <ellipse cx="44" cy="40" rx="6" ry="9" fill="#6E4A2C"/>
    <path d="M112 150 L128 200 L104 196Z" fill="#262A33"/>
    <ellipse cx="108" cy="120" rx="29" ry="50" fill="#262A33" transform="rotate(14 108 120)"/>
    <ellipse cx="116" cy="118" rx="18" ry="34" fill="#353A46" transform="rotate(14 116 118)"/>
    <path d="M78 148 L66 150 M80 160 L66 166" stroke="#4A4F5C" stroke-width="4" stroke-linecap="round"/>
    <circle cx="100" cy="68" r="26" fill="#262A33"/>
    <path d="M82 54 Q98 12 140 40 Q128 52 116 52 Q100 46 82 54Z" fill="#E0352B"/>
    <path d="M80 70 L56 70 L80 78Z" fill="#4A4F5C" stroke="#4A4F5C" stroke-width="2" stroke-linejoin="round"/>
    <path d="M82 82 Q96 90 104 110" stroke="#FFFFFF" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M86 60 Q100 58 120 64" stroke="#FFFFFF" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M84 76 Q90 80 96 80" stroke="#E0352B" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${eye(98, 68, 5)}
  `),

  goose: () => svg(`
    ${water(160)}
    <path d="M156 130 Q180 122 186 132 Q176 144 160 144Z" fill="#F4F1EA"/>
    <ellipse cx="114" cy="138" rx="58" ry="32" fill="#9B8B78"/>
    <ellipse cx="80" cy="138" rx="28" ry="25" fill="#D2C6B5"/>
    <ellipse cx="128" cy="130" rx="40" ry="20" fill="#7E6E5E" transform="rotate(-6 128 130)"/>
    <g stroke="#6A5B4D" stroke-width="2" stroke-linecap="round"><path d="M110 128 Q130 124 150 128"/><path d="M114 138 Q134 134 156 136"/></g>
    <path d="M80 128 Q72 96 82 60" stroke="#23262D" stroke-width="19" fill="none" stroke-linecap="round"/>
    <ellipse cx="86" cy="52" rx="22" ry="16" fill="#23262D"/>
    <path d="M66 48 Q46 50 44 58 Q54 64 68 60Z" fill="#23262D"/>
    <ellipse cx="92" cy="60" rx="11" ry="7" fill="#FFFFFF" transform="rotate(-25 92 60)"/>
    ${eye(80, 46, 4.5, '#0D0F14')}
  `),

  loon: () => svg(`
    ${water(146)}
    <path d="M36 140 Q58 108 118 110 Q160 112 178 128 Q154 150 100 150 Q56 150 36 140Z" fill="#1F2430"/>
    <g fill="#FFFFFF">
      ${[[96, 120], [110, 118], [124, 118], [138, 120], [152, 124], [102, 130], [116, 128], [130, 128], [144, 130], [158, 132], [110, 138], [124, 138], [138, 138]]
        .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6"/>`).join('')}
    </g>
    <path d="M62 128 Q52 98 66 78" stroke="#1F2430" stroke-width="20" fill="none" stroke-linecap="round"/>
    <g stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"><path d="M54 98 L60 96"/><path d="M55 103 L61 101"/><path d="M71 96 L77 98"/><path d="M71 101 L77 103"/></g>
    <ellipse cx="74" cy="70" rx="23" ry="17" fill="#1F2430"/>
    <path d="M62 64 Q74 58 88 62" stroke="#2E5A55" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/>
    <path d="M54 68 L22 76 L54 78Z" fill="#1F2430" stroke="#1F2430" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="66" cy="66" r="5" fill="#D8342C"/>
    <circle cx="66" cy="66" r="2.4" fill="#1A0A08"/>
    <circle cx="67.4" cy="64.6" r="1.2" fill="#fff"/>
  `),
};

// Ordered for the grid: familiar favorites first, then the Pacific Northwest, then birds.
export const ANIMALS = [
  { id: 'lion',       name: 'Lion',       bg: '#FBE6C2' },
  { id: 'elephant', focus: '35% 50%',   name: 'Elephant',   bg: '#E2E8F1' },
  { id: 'monkey',     name: 'Monkey',     bg: '#E3F0D3' },
  { id: 'tiger',      name: 'Tiger',      bg: '#FDE0C6' },
  { id: 'hippo', focus: '8% 50%',      name: 'Hippo',      bg: '#EBE2F2' },
  { id: 'bear', focus: '25% 50%',       name: 'Bear',       bg: '#F1E3D2' },
  { id: 'wolf',       name: 'Wolf',       bg: '#E1E7EF' },
  { id: 'owl',        name: 'Owl',        bg: '#F4E7D1' },
  { id: 'frog',       name: 'Frog',       bg: '#DDF1D0' },
  { id: 'snake',      name: 'Snake',      bg: '#EAF3D6' },
  { id: 'whale', focus: '38% 50%',      name: 'Whale',      bg: '#D9EAF8' },
  { id: 'parrot', focus: '40% 50%',     name: 'Parrot',     bg: '#FCE0DC' },
  { id: 'orca',       name: 'Orca',       bg: '#D6E9F4' },
  { id: 'sealion',    name: 'Sea Lion',   bg: '#DDEBF2' },
  { id: 'elk',        name: 'Elk',        bg: '#EFE5D4' },
  { id: 'eagle', focus: '45% 50%',      name: 'Eagle',      bg: '#D9E7F5' },
  { id: 'raven',      name: 'Raven',      bg: '#E7E3F1' },
  { id: 'woodpecker', focus: '35% 40%', name: 'Woodpecker', bg: '#F7E0DA' },
  { id: 'goose',      name: 'Goose',      bg: '#ECE8DA' },
  { id: 'loon',       name: 'Loon',       bg: '#D8E8EF' },
].map((a) => ({ ...a, svg: ART[a.id]() }));
