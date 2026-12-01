import React from 'react';

export function MycobacteriumSvg() {
  return (
    <svg viewBox="0 0 500 300" width="100%" height="100%" role="img" aria-label="Mycobacterium tuberculosis cell wall structure">
      {/* Outer Bacilli Shapes */}
      <g transform="translate(250,145) rotate(-14)">
        <rect x="-150" y="-44" width="300" height="88" rx="44" fill="#8b1e2d" fillOpacity="0.12" stroke="#8b1e2d" strokeWidth="3" />
        <rect x="-138" y="-32" width="276" height="64" rx="32" fill="#faf7f2" stroke="#6b1420" strokeWidth="1.6" strokeDasharray="6 3" />
        <rect x="-126" y="-22" width="252" height="44" rx="22" fill="#e9dfd0" stroke="#4a453f" strokeWidth="1.2" />
        <path d="M-85 0 Q-40 -14 0 0 T85 0" fill="none" stroke="#2f5470" strokeWidth="2.2" />
      </g>
      <g transform="translate(120,238) rotate(12)">
        <rect x="-56" y="-12" width="112" height="24" rx="12" fill="#8b1e2d" fillOpacity="0.24" stroke="#8b1e2d" strokeWidth="1.6" />
      </g>
      <g transform="translate(390,74) rotate(20)">
        <rect x="-48" y="-11" width="96" height="22" rx="11" fill="#8b1e2d" fillOpacity="0.24" stroke="#8b1e2d" strokeWidth="1.6" />
      </g>
      <g fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#1c1917">
        <text x="26" y="42">MYCOLIC ACID WAXY COAT (ACID-FAST)</text>
        <line x1="175" y1="50" x2="195" y2="95" stroke="#706960" strokeWidth="1" />
        <text x="285" y="256">AEROBIC ROD BACILLUS (2–4 µm)</text>
        <text x="26" y="274" fill="#8b1e2d">RESISTS DESICCATION &amp; MACROPHAGE LYSIS</text>
      </g>
    </svg>
  );
}

export function PathogenesisSvg() {
  const stages = [
    { x: 24, num: '01', title: 'INHALATION', sub: '1–5 µm droplet nuclei' },
    { x: 158, num: '02', title: 'MACROPHAGE', sub: 'Phagosome arrest' },
    { x: 292, num: '03', title: 'GRANULOMA', sub: 'Caseous containment' },
    { x: 426, num: '04', title: 'REACTIVATION', sub: 'Cavitation & spread' },
  ];
  return (
    <svg viewBox="0 0 560 240" width="100%" height="100%" role="img" aria-label="Four-stage pathogenesis progression">
      <line x1="70" y1="95" x2="490" y2="95" stroke="#8b1e2d" strokeWidth="1.8" strokeDasharray="5 5" />
      {stages.map((s) => (
        <g key={s.num} transform={`translate(${s.x}, 36)`}>
          <rect width="110" height="148" rx="4" fill="#faf7f2" stroke="#1c1917" strokeOpacity="0.2" strokeWidth="1.2" />
          <circle cx="55" cy="58" r="24" fill="rgba(139,30,45,0.1)" stroke="#8b1e2d" strokeWidth="1.6" />
          <text x="55" y="62" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="12" fontWeight="600" fill="#8b1e2d">
            {s.num}
          </text>
          <text x="55" y="108" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="600" fill="#1c1917">
            {s.title}
          </text>
          <text x="55" y="128" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="9.5" fill="#4a453f">
            {s.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function GranulomaSvg() {
  return (
    <svg viewBox="0 0 420 310" width="100%" height="100%" role="img" aria-label="Tuberculous granuloma structure">
      <circle cx="210" cy="155" r="118" fill="rgba(47,84,112,0.08)" stroke="#2f5470" strokeWidth="2" strokeDasharray="6 4" />
      <circle cx="210" cy="155" r="82" fill="rgba(139,30,45,0.12)" stroke="#8b1e2d" strokeWidth="1.8" />
      <circle cx="210" cy="155" r="44" fill="#e5d9c5" stroke="#6b1420" strokeWidth="1.8" />
      {/* Bacilli inside caseous core */}
      <line x1="196" y1="148" x2="210" y2="154" stroke="#8b1e2d" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="214" y1="162" x2="226" y2="155" stroke="#8b1e2d" strokeWidth="2.5" strokeLinecap="round" />
      <g fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#1c1917">
        <text x="210" y="138" textAnchor="middle" fill="#6b1420">CASEOUS NECROSIS</text>
        <text x="210" y="92" textAnchor="middle">EPITHELIOID MACROPHAGES</text>
        <text x="210" y="28" textAnchor="middle" fill="#2f5470">CD4+ T-LYMPHOCYTE CUFF &amp; FIBROSIS</text>
      </g>
    </svg>
  );
}

export function LatentVsActiveSvg() {
  return (
    <svg viewBox="0 0 540 240" width="100%" height="100%" role="img" aria-label="Healthy vs Latent TB vs Active TB tissue">
      {[
        { x: 24, title: 'HEALTHY ALVEOLI', fill: '#ebe3d5', stroke: '#2f5470', note: 'Clear air spaces' },
        { x: 196, title: 'LATENT GRANULOMA', fill: 'rgba(47,84,112,0.14)', stroke: '#2f5470', note: 'Contained bacilli' },
        { x: 368, title: 'ACTIVE CAVITATION', fill: 'rgba(139,30,45,0.18)', stroke: '#8b1e2d', note: 'Airway spill & spread' },
      ].map((panel, idx) => (
        <g key={panel.title} transform={`translate(${panel.x}, 24)`}>
          <rect width="148" height="190" rx="4" fill="#faf7f2" stroke="#1c1917" strokeOpacity="0.18" />
          <circle cx="74" cy="88" r="44" fill={panel.fill} stroke={panel.stroke} strokeWidth="2" />
          {idx === 1 && <circle cx="74" cy="88" r="18" fill="#dfd2bc" stroke="#4a453f" strokeWidth="1.5" />}
          {idx === 2 && (
            <>
              <path d="M54 70 Q74 96 94 74 L98 110 Q74 126 50 108 Z" fill="#8b1e2d" fillOpacity="0.45" />
              <path d="M74 132 L74 152" stroke="#8b1e2d" strokeWidth="3" />
            </>
          )}
          <text x="74" y="160" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="600" fill="#1c1917">
            {panel.title}
          </text>
          <text x="74" y="176" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10" fill="#4a453f">
            {panel.note}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function NormalVsTbLungsSvg() {
  return (
    <svg viewBox="0 0 500 280" width="100%" height="100%" role="img" aria-label="Normal lung vs tuberculosis affected lung">
      {/* Left: Normal */}
      <path d="M168 56 C125 60, 80 108, 72 184 C66 226, 98 242, 140 236 C172 230, 174 176, 168 56 Z" fill="rgba(47,84,112,0.1)" stroke="#2f5470" strokeWidth="2" />
      <text x="122" y="262" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#2f5470">NORMAL COMPLIANCE</text>
      {/* Right: TB Affected */}
      <path d="M332 56 C375 60, 420 108, 428 184 C434 226, 402 242, 360 236 C328 230, 326 176, 332 56 Z" fill="rgba(139,30,45,0.12)" stroke="#8b1e2d" strokeWidth="2" />
      <circle cx="378" cy="108" r="22" fill="#8b1e2d" fillOpacity="0.28" stroke="#6b1420" strokeWidth="2" />
      <circle cx="378" cy="108" r="10" fill="#faf7f2" stroke="#6b1420" strokeWidth="1.5" />
      <path d="M342 150 L414 174 M350 186 L406 204" stroke="#8b1e2d" strokeWidth="1.6" strokeDasharray="3 3" />
      <text x="380" y="262" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#8b1e2d">APICAL CAVITATION &amp; FIBROSIS</text>
    </svg>
  );
}

export function ChestXraySvg({ cavitary = false }) {
  return (
    <svg viewBox="0 0 340 340" width="100%" height="100%" role="img" aria-label={cavitary ? 'Apical cavitary lesion radiograph schematic' : 'Pulmonary TB chest X-ray schematic'}>
      <rect width="340" height="340" rx="4" fill="#1b1d20" />
      {/* Ribcage & Lung Fields */}
      <path d="M158 54 C110 58, 66 112, 58 212 C52 262, 86 284, 134 276 C152 272, 158 222, 158 54 Z" fill="#2b2f35" stroke="#636b75" strokeWidth="1.5" />
      <path d="M182 54 C230 58, 274 112, 282 212 C288 262, 254 284, 206 276 C188 272, 182 222, 182 54 Z" fill="#2b2f35" stroke="#636b75" strokeWidth="1.5" />
      {/* Infiltrates / Cavity */}
      <ellipse cx="116" cy="108" rx="28" ry="20" fill="#cfd6df" fillOpacity="0.32" />
      {cavitary && (
        <g>
          <circle cx="222" cy="104" r="24" fill="#cfd6df" fillOpacity="0.48" stroke="#f0f4f8" strokeWidth="2.5" />
          <circle cx="222" cy="104" r="14" fill="#1b1d20" />
        </g>
      )}
      {!cavitary && <circle cx="152" cy="148" r="14" fill="#cfd6df" fillOpacity="0.35" />}
      <text x="16" y="320" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#cfd6df">
        {cavitary ? 'UPPER-LOBE CAVITARY LESION' : 'UPPER-LOBE INFILTRATES + HILAR NODES'}
      </text>
    </svg>
  );
}

export function ZiehlNeelsenSvg() {
  const rods = [
    [95, 110, 28],
    [130, 145, -18],
    [195, 92, 42],
    [225, 198, -32],
    [148, 224, 15],
    [255, 128, -8],
  ];
  return (
    <svg viewBox="0 0 340 340" width="100%" height="100%" role="img" aria-label="Ziehl Neelsen acid-fast microscopy schematic">
      <rect width="340" height="340" fill="#dce7f2" />
      <circle cx="170" cy="170" r="142" fill="#e9f1f8" stroke="#2f5470" strokeWidth="2.5" />
      {rods.map(([x, y, rot], i) => (
        <g key={i} transform={`translate(${x},${y}) rotate(${rot})`}>
          <rect x="-18" y="-3.2" width="36" height="6.4" rx="3.2" fill="#b31b34" />
        </g>
      ))}
      <text x="170" y="326" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#2f5470">
        AFB (+) CARBOL FUCHSIN RODS
      </text>
    </svg>
  );
}

export function GenericLabSvg({ title, subtitle }) {
  return (
    <svg viewBox="0 0 460 280" width="100%" height="100%" role="img" aria-label={title}>
      <rect x="30" y="30" width="400" height="220" rx="6" fill="#faf7f2" stroke="#1c1917" strokeOpacity="0.18" />
      <rect x="64" y="64" width="140" height="150" rx="4" fill="rgba(47,84,112,0.09)" stroke="#2f5470" strokeWidth="1.6" />
      <path d="M94 166 L116 110 L138 148 L158 96 L176 166" fill="none" stroke="#8b1e2d" strokeWidth="2.4" />
      <text x="232" y="118" fontFamily="JetBrains Mono, monospace" fontSize="12" fontWeight="600" fill="#8b1e2d">
        {title}
      </text>
      <text x="232" y="144" fontFamily="Inter, sans-serif" fontSize="12" fill="#4a453f">
        {subtitle}
      </text>
    </svg>
  );
}

export function TeacherPortraitSvg() {
  return (
    <svg viewBox="0 0 360 450" width="100%" height="100%" role="img" aria-label="Portrait frame for Ykyval Taalaibekovna Taalaibekova">
      <rect x="18" y="18" width="324" height="414" rx="4" fill="#faf7f2" stroke="#8b1e2d" strokeOpacity="0.28" strokeWidth="1.5" />
      <circle cx="180" cy="158" r="52" fill="#ebe3d5" stroke="#8b1e2d" strokeWidth="1.8" />
      <path d="M96 318 C102 252, 138 228, 180 228 C222 228, 258 252, 264 318 Z" fill="#ebe3d5" stroke="#8b1e2d" strokeWidth="1.8" />
      <text x="180" y="362" textAnchor="middle" fontFamily="Cormorant Garamond, Georgia, serif" fontSize="18" fontWeight="600" fill="#1c1917">
        Ykyval Taalaibekovna Taalaibekova
      </text>
      <text x="180" y="384" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#8b1e2d">
        NORMAL PHYSIOLOGY MENTOR · AZMU
      </text>
      <text x="180" y="408" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10" fill="#706960">
        Place photo at public/image-assets/ykyval-taalaibekovna.jpg
      </text>
    </svg>
  );
}
