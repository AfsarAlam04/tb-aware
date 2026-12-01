import React, { useState } from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { MedicalFigure } from '../components/MedicalFigure';
import { CLINICAL_SYMPTOMS } from '../data/presentationData';

function ClinicalBodyMap({ activeRegion, onSelectRegion }) {
  const regions = [
    { id: 'lymph', label: 'Cervical Lymph Nodes', cx: 148, cy: 108, r: 9 },
    { id: 'airways', label: 'Trachea & Bronchi', cx: 130, cy: 145, r: 10 },
    { id: 'lungs', label: 'Pulmonary Parenchyma', cx: 95, cy: 185, r: 13 },
    { id: 'pleura', label: 'Pleura & Chest Wall', cx: 168, cy: 205, r: 11 },
    { id: 'systemic', label: 'Systemic / Metabolic', cx: 130, cy: 270, r: 12 },
  ];

  return (
    <div className="med-figure" data-depth-card>
      <div className="med-figure-frame" data-reveal="iris" style={{ aspectRatio: '4 / 5', padding: '1rem' }}>
        <div className="med-figure-media-inner">
          <svg viewBox="0 0 260 360" width="100%" height="100%" role="img" aria-label="Anatomical symptom map">
            {/* Silhouette */}
            <circle cx="130" cy="54" r="28" fill="#ebe3d5" stroke="#4a453f" strokeWidth="1.6" />
            <path
              d="M84 102 C68 112, 56 142, 54 220 L74 224 L82 152 L82 328 L120 328 L124 242 L136 242 L140 328 L178 328 L178 152 L186 224 L206 220 C204 142, 192 112, 176 102 Z"
              fill="#ebe3d5"
              stroke="#4a453f"
              strokeWidth="1.6"
            />
            {/* Lungs Outline */}
            <path d="M124 126 C100 130, 86 154, 86 198 C86 218, 102 226, 122 218 Z" fill="rgba(139,30,45,0.14)" stroke="#8b1e2d" strokeWidth="1.4" />
            <path d="M136 126 C160 130, 174 154, 174 198 C174 218, 158 226, 138 218 Z" fill="rgba(139,30,45,0.14)" stroke="#8b1e2d" strokeWidth="1.4" />
            {/* Interactive Markers */}
            {regions.map((reg) => {
              const isActive = activeRegion === reg.id;
              return (
                <g
                  key={reg.id}
                  style={{ cursor: 'pointer' }}
                  onClick={() => onSelectRegion(reg.id)}
                >
                  <circle
                    cx={reg.cx}
                    cy={reg.cy}
                    r={isActive ? reg.r + 6 : reg.r + 3}
                    fill="#8b1e2d"
                    fillOpacity={isActive ? 0.25 : 0.1}
                  />
                  <circle
                    cx={reg.cx}
                    cy={reg.cy}
                    r={reg.r - 3}
                    fill={isActive ? '#8b1e2d' : '#faf7f2'}
                    stroke="#8b1e2d"
                    strokeWidth="2"
                  />
                </g>
              );
            })}
            <text x="130" y="350" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#4a453f">
              SELECT A REGION OR SYMPTOM TO HIGHLIGHT
            </text>
          </svg>
        </div>
      </div>
      <div className="med-figure-caption">
        <span>Interactive anatomical distribution of pulmonary, systemic, and extrapulmonary TB signs.</span>
      </div>
    </div>
  );
}

export function ClinicalSection() {
  const [selectedId, setSelectedId] = useState('cough');
  const activeSymptom = CLINICAL_SYMPTOMS.find((s) => s.id === selectedId) || CLINICAL_SYMPTOMS[0];

  const handleRegionSelect = (region) => {
    const match = CLINICAL_SYMPTOMS.find((s) => s.region === region);
    if (match) setSelectedId(match.id);
  };

  return (
    <section
      id="clinical"
      className="pres-section pres-section--alt"
      aria-labelledby="clinical-title"
    >
      <div className="pres-inner">
        <SectionHeader
          number="08"
          eyebrow="Clinical Presentation"
          title="Clinical Manifestations"
          titleId="clinical-title"
          lead="Active TB usually develops slowly over weeks, causing both lung symptoms and general body signs."
        />

        <div className="clinical-layout">
          <ClinicalBodyMap
            activeRegion={activeSymptom.region}
            onSelectRegion={handleRegionSelect}
          />

          <div className="symptom-group">
            <div className="symptom-grid" data-stagger-group>
              {CLINICAL_SYMPTOMS.map((symptom) => {
                const isSelected = symptom.id === selectedId;
                return (
                  <button
                    key={symptom.id}
                    type="button"
                    data-stagger-item
                    className={`symptom-item ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => setSelectedId(symptom.id)}
                    aria-pressed={isSelected}
                  >
                    <div className="symptom-name">
                      <span>{symptom.name}</span>
                      <span className="mono-tag" style={{ fontSize: '0.62rem', padding: '0.12rem 0.38rem' }}>
                        {symptom.category}
                      </span>
                    </div>
                    <p className="symptom-desc">{symptom.desc}</p>
                  </button>
                );
              })}
            </div>

            <div className="clinical-note">
              <strong>Note:</strong> Symptoms vary from person to person—not every patient has all
              of these signs.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function DiagnosisSection() {
  const modalities = [
    {
      num: '01 · SKIN TEST',
      title: 'Mantoux Skin Test (TST)',
      desc: 'A small PPD injection under the skin; a raised bump measured at 48–72 hours shows immune exposure to TB.',
    },
    {
      num: '02 · BLOOD TEST',
      title: 'IGRA Blood Test',
      desc: 'Measures T-cell immune response to TB proteins in blood, with fewer false positives after BCG vaccination.',
    },
    {
      num: '03 · IMAGING',
      title: 'Chest X-Ray',
      desc: 'Shows upper-lung patches, cavities, or swollen chest lymph nodes typical of lung TB.',
    },
    {
      num: '04 · MICROSCOPY',
      title: 'Sputum Stain (Ziehl-Neelsen)',
      desc: 'Special acid-fast staining highlights TB bacteria as thin red rods against a blue background.',
    },
    {
      num: '05 · MOLECULAR TEST',
      title: 'GeneXpert MTB/RIF',
      desc: 'Rapid PCR test that detects TB DNA and rifampicin drug resistance within hours.',
    },
    {
      num: '06 · CONFIRMATION',
      title: 'Bacterial Culture & Drug Testing',
      desc: 'Growing TB bacteria in the lab confirms diagnosis and checks which antibiotics work best.',
    },
  ];

  return (
    <section
      id="diagnosis"
      className="pres-section"
      aria-labelledby="diagnosis-title"
    >
      <div className="pres-inner">
        <SectionHeader
          number="09"
          eyebrow="Diagnostic Workup"
          title="Diagnosis of Tuberculosis"
          titleId="diagnosis-title"
          lead="Doctors combine immune tests, chest X-rays, sputum staining, PCR, and lab culture to confirm TB."
        />

        <div className="diagnosis-grid" data-stagger-group>
          {modalities.map((m) => (
            <article key={m.num} className="diag-item" data-stagger-item>
              <div className="diag-item-num">{m.num}</div>
              <h3 className="editorial-h3">{m.title}</h3>
              <p className="editorial-p">{m.desc}</p>
            </article>
          ))}
        </div>

        <div className="diag-gallery">
          <MedicalFigure id="TB_CHEST_XRAY" reveal="curtain" />
          <MedicalFigure id="TB_CAVITATION" reveal="iris" />
          <MedicalFigure id="ZIEHL_NEELSEN_STAIN" reveal="wipe" />
        </div>

        <div className="diag-gallery--secondary">
          <MedicalFigure id="GENEXPERT_MACHINE" reveal="curtain" scrubParallax />
          <MedicalFigure id="TB_DIAGNOSTIC_LAB" reveal="wipe" scrubParallax />
        </div>
      </div>
    </section>
  );
}
