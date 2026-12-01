import React from 'react';

export function HeroLungsSvg() {
  return (
    <svg viewBox="0 0 420 480" width="100%" height="100%" role="img" aria-label="Anatomical lungs diagram">
      <defs>
        <linearGradient id="lungGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9e2a39" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#8b1e2d" stopOpacity="0.06" />
        </linearGradient>
      </defs>
      {/* Trachea */}
      <rect x="197" y="28" width="26" height="118" rx="6" fill="#ebe3d5" stroke="#4a453f" strokeWidth="1.8" />
      {[44, 62, 80, 98, 116].map((y) => (
        <line key={y} x1="199" y1={y} x2="221" y2={y} stroke="#8b1e2d" strokeOpacity="0.45" strokeWidth="2" />
      ))}
      {/* Carina & Main Bronchi */}
      <path d="M210 142 C185 162, 155 180, 125 202" fill="none" stroke="#4a453f" strokeWidth="8" strokeLinecap="round" />
      <path d="M210 142 C235 162, 265 180, 295 202" fill="none" stroke="#4a453f" strokeWidth="8" strokeLinecap="round" />

      {/* Right Lung (anatomical right = viewer left) */}
      <path
        d="M182 140 C138 142, 86 188, 66 266 C50 328, 52 390, 82 414 C112 436, 174 422, 184 374 C190 342, 186 218, 182 140 Z"
        fill="url(#lungGrad)"
        stroke="#8b1e2d"
        strokeWidth="2.2"
      />
      {/* Right Lung Fissures */}
      <path d="M74 268 C112 266, 152 258, 184 252" fill="none" stroke="#8b1e2d" strokeDasharray="4 4" strokeWidth="1.2" opacity="0.65" />
      <path d="M68 326 C112 318, 152 292, 184 274" fill="none" stroke="#8b1e2d" strokeDasharray="4 4" strokeWidth="1.2" opacity="0.65" />

      {/* Left Lung (anatomical left = viewer right, with cardiac notch) */}
      <path
        d="M238 140 C282 142, 334 188, 354 266 C370 328, 368 390, 338 414 C308 436, 258 422, 244 388 C236 368, 256 346, 250 320 C244 294, 232 284, 234 242 Z"
        fill="url(#lungGrad)"
        stroke="#8b1e2d"
        strokeWidth="2.2"
      />
      {/* Left Oblique Fissure */}
      <path d="M236 254 C278 282, 320 314, 355 344" fill="none" stroke="#8b1e2d" strokeDasharray="4 4" strokeWidth="1.2" opacity="0.65" />

      {/* Bronchial Tree Branches */}
      <g stroke="#6b1420" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.72">
        <path d="M140 192 L112 178 M132 198 L96 226 M125 202 L104 282 M104 282 L84 334 M104 282 L134 342" />
        <path d="M280 192 L308 178 M288 198 L324 226 M295 202 L316 282 M316 282 L336 334 M316 282 L288 344" />
      </g>

      {/* Labels */}
      <g fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#4a453f">
        <line x1="226" y1="68" x2="295" y2="68" stroke="#706960" strokeWidth="0.9" />
        <text x="300" y="71">TRACHEA</text>
        <line x1="125" y1="162" x2="54" y2="122" stroke="#706960" strokeWidth="0.9" />
        <text x="16" y="116">APEX (O₂-RICH)</text>
        <line x1="295" y1="202" x2="352" y2="174" stroke="#706960" strokeWidth="0.9" />
        <text x="315" y="166">BRONCHI</text>
        <text x="86" y="452" fill="#8b1e2d">RIGHT LUNG (3 LOBES)</text>
        <text x="238" y="452" fill="#8b1e2d">LEFT LUNG (2 LOBES)</text>
      </g>
    </svg>
  );
}

export function RespiratorySystemSvg() {
  return (
    <svg viewBox="0 0 480 340" width="100%" height="100%" role="img" aria-label="Human respiratory system anatomy">
      {/* Conducting Airway */}
      <rect x="226" y="20" width="28" height="86" rx="6" fill="#ebe3d5" stroke="#1c1917" strokeWidth="1.6" />
      <path d="M240 106 L186 154 M240 106 L294 154" stroke="#1c1917" strokeWidth="7" strokeLinecap="round" />
      {/* Lungs silhouette */}
      <path d="M214 108 C160 112, 108 164, 96 238 C88 286, 118 308, 168 300 C206 294, 218 258, 214 108 Z" fill="rgba(47,84,112,0.08)" stroke="#2f5470" strokeWidth="1.8" />
      <path d="M266 108 C320 112, 372 164, 384 238 C392 286, 362 308, 312 300 C274 294, 262 258, 266 108 Z" fill="rgba(47,84,112,0.08)" stroke="#2f5470" strokeWidth="1.8" />
      {/* Bronchioles */}
      <g stroke="#2f5470" strokeWidth="2" fill="none">
        <path d="M186 154 L148 188 L126 226 M148 188 L168 238" />
        <path d="M294 154 L332 188 L354 226 M332 188 L312 238" />
      </g>
      {/* Diaphragm */}
      <path d="M84 316 Q240 278 396 316" fill="none" stroke="#8b1e2d" strokeWidth="2.4" strokeDasharray="6 4" />
      <g fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#1c1917">
        <text x="268" y="48">CONDUCTING ZONE</text>
        <text x="268" y="64" fill="#706960">Trachea → Bronchi</text>
        <text x="20" y="198">BRONCHIOLES</text>
        <text x="355" y="254">ALVEOLAR SACS</text>
        <text x="190" y="332" fill="#8b1e2d">DIAPHRAGM (VENTILATION)</text>
      </g>
    </svg>
  );
}

export function AlveoliStructureSvg() {
  return (
    <svg viewBox="0 0 460 320" width="100%" height="100%" role="img" aria-label="Alveoli and alveolar macrophage diagram">
      {/* Terminal bronchiole */}
      <path d="M210 20 L210 92 L152 140 M250 20 L250 92 L308 140" fill="none" stroke="#4a453f" strokeWidth="2" />
      {/* Alveolar cluster */}
      <circle cx="155" cy="186" r="54" fill="rgba(235, 227, 213, 0.55)" stroke="#8b1e2d" strokeWidth="1.8" />
      <circle cx="230" cy="212" r="58" fill="rgba(235, 227, 213, 0.55)" stroke="#8b1e2d" strokeWidth="1.8" />
      <circle cx="305" cy="184" r="54" fill="rgba(235, 227, 213, 0.55)" stroke="#8b1e2d" strokeWidth="1.8" />
      {/* Capillary wrap */}
      <path d="M86 205 C115 262, 195 292, 275 276 C332 265, 372 222, 378 176" fill="none" stroke="#2f5470" strokeWidth="7" strokeLinecap="round" opacity="0.65" />
      <path d="M86 205 C115 262, 195 292, 275 276 C332 265, 372 222, 378 176" fill="none" stroke="#8b1e2d" strokeWidth="3" strokeDasharray="10 10" />
      {/* Alveolar Macrophage */}
      <path d="M215 198 C222 186, 240 186, 246 198 C252 210, 242 222, 228 220 C216 218, 208 208, 215 198 Z" fill="#8b1e2d" fillOpacity="0.22" stroke="#8b1e2d" strokeWidth="1.6" />
      <circle cx="231" cy="204" r="6" fill="#8b1e2d" />
      <g fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#1c1917">
        <text x="266" y="48">TERMINAL BRONCHIOLE</text>
        <text x="122" y="182">ALVEOLAR LUMEN</text>
        <text x="180" y="246" fill="#8b1e2d">ALVEOLAR MACROPHAGE</text>
        <text x="275" y="298" fill="#2f5470">PULMONARY CAPILLARY</text>
      </g>
    </svg>
  );
}

export function GasExchangeSvg() {
  return (
    <svg viewBox="0 0 500 300" width="100%" height="100%" role="img" aria-label="Alveolar capillary membrane gas exchange">
      {/* Alveolar space */}
      <rect x="24" y="24" width="452" height="105" rx="8" fill="#faf7f2" stroke="#4a453f" strokeWidth="1.5" />
      <text x="40" y="50" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#4a453f">ALVEOLAR AIR SPACE (PAO₂ ≈ 104 mmHg)</text>
      {/* Type I Pneumocyte & Basement Membrane */}
      <rect x="24" y="135" width="452" height="18" fill="#e6ddd0" stroke="#706960" strokeWidth="1" />
      <text x="135" y="148" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#1c1917">ALVEOLAR-CAPILLARY MEMBRANE (~0.5 µm)</text>
      {/* Capillary lumen */}
      <rect x="24" y="160" width="452" height="108" rx="8" fill="rgba(47, 84, 112, 0.12)" stroke="#2f5470" strokeWidth="1.8" />
      <text x="40" y="252" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#2f5470">PULMONARY CAPILLARY BLOOD FLOW →</text>
      {/* Erythrocytes */}
      {[120, 240, 360].map((cx, i) => (
        <ellipse key={cx} cx={cx} cy="204" rx="28" ry="15" fill={i === 0 ? '#5c6b7a' : '#8b1e2d'} fillOpacity="0.82" />
      ))}
      {/* Diffusion Arrows */}
      <path d="M165 78 L165 190" stroke="#8b1e2d" strokeWidth="2.8" />
      <text x="176" y="102" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="600" fill="#8b1e2d">O₂ DIFFUSION IN</text>

      <path d="M335 192 L335 78" stroke="#2f5470" strokeWidth="2.8" />
      <polygon points="335,70 329,84 341,84" fill="#2f5470" />
      <polygon points="165,198 159,184 171,184" fill="#8b1e2d" />
      <text x="348" y="102" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="600" fill="#2f5470">CO₂ OUT</text>
    </svg>
  );
}
