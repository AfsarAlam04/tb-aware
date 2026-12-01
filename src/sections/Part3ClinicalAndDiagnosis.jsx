import React, { useState } from 'react';
import { Reveal } from '../components/Reveal';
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
    <div className="med-figure">
      <div className="med-figure-frame" style={{ aspectRatio: '4 / 5', padding: '1rem' }}>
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
      <div className="med-figure-caption">
        <span>Interactive anatomical distribution of pulmonary, systemic, and extrapulmonary TB signs.</span>
        <span className="med-figure-code">CLINICAL MAP</span>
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
      className="pres-section"
      aria-labelledby="clinical-title"
    >
      <div className="pres-inner">
        <SectionHeader
          number="07"
          eyebrow="Clinical Presentation"
          title={<span id="clinical-title">Clinical Manifestations</span>}
          lead="Active tuberculosis typically develops insidiously over weeks to months, combining local respiratory symptoms with systemic cytokine-mediated manifestations."
        />

        <div className="clinical-layout">
          <Reveal>
            <ClinicalBodyMap
              activeRegion={activeSymptom.region}
              onSelectRegion={handleRegionSelect}
            />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="symptom-group">
              <div className="symptom-grid">
                {CLINICAL_SYMPTOMS.map((symptom) => {
                  const isSelected = symptom.id === selectedId;
                  return (
                    <button
                      key={symptom.id}
                      type="button"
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
                <strong>Clinical Variability:</strong> Symptom presentation varies significantly
                across individuals. Not every patient experiences all of these manifestations—older
                adults, children, and immunocompromised hosts may present atypically or with
                predominantly extrapulmonary findings.
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function DiagnosisSection({ showPlaceholders }) {
  const modalities = [
    {
      num: '01 · IMMUNOLOGIC SKIN TEST',
      title: 'Tuberculin Skin Test (Mantoux)',
      desc: 'Intradermal injection of purified protein derivative (PPD) elicits a delayed-type hypersensitivity reaction. Measured at 48–72 hours by induration diameter (mm), interpreted according to individual clinical and exposure risk factors.',
    },
    {
      num: '02 · IMMUNOLOGIC BLOOD ASSAY',
      title: 'IGRA Blood Test',
      desc: 'Interferon-gamma release assay quantifies IFN-γ secreted by sensitized T lymphocytes in response to M. tuberculosis–specific antigens, offering improved specificity in BCG-vaccinated individuals.',
    },
    {
      num: '03 · THORACIC IMAGING',
      title: 'Chest Radiography (Chest X-Ray)',
      desc: 'Identifies characteristic upper-lobe infiltrates, thick-walled cavitary lesions, hilar or mediastinal lymphadenopathy, and diffuse miliary patterns—guiding further microbiologic evaluation.',
    },
    {
      num: '04 · MICROSCOPY',
      title: 'Sputum Microscopy (AFB)',
      desc: 'Ziehl-Neelsen staining uses carbol fuchsin and acid-alcohol decolorization so M. tuberculosis appears as slender red-magenta acid-fast rods against a blue background.',
    },
    {
      num: '05 · MOLECULAR ASSAY',
      title: 'GeneXpert MTB/RIF',
      desc: 'Rapid nucleic acid amplification test detecting M. tuberculosis complex DNA alongside mutations in the rpoB gene that predict rifampicin resistance within hours.',
    },
    {
      num: '06 · GOLD STANDARD',
      title: 'Mycobacterial Culture & DST',
      desc: 'Solid or liquid culture remains the definitive confirmation standard due to high sensitivity and enables full phenotypic drug susceptibility testing (DST) to guide therapy.',
    },
  ];

  return (
    <section
      id="diagnosis"
      className="pres-section pres-section--alt"
      aria-labelledby="diagnosis-title"
    >
      <div className="pres-inner">
        <SectionHeader
          number="08"
          eyebrow="Diagnostic Workup"
          title={<span id="diagnosis-title">Diagnosis of Tuberculosis</span>}
          lead="Accurate diagnosis integrates immune-response screening (for infection) with radiographic, microscopic, molecular, and culture-based confirmation (for active disease)."
        />

        <div className="diagnosis-grid">
          {modalities.map((m, idx) => (
            <Reveal key={m.num} delay={idx * 0.05}>
              <article className="diag-item">
                <div className="diag-item-num">{m.num}</div>
                <h3 className="editorial-h3">{m.title}</h3>
                <p className="editorial-p">{m.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="diag-gallery">
          <Reveal delay={0.05}>
            <MedicalFigure id="TB_CHEST_XRAY" showPlaceholders={showPlaceholders} />
          </Reveal>
          <Reveal delay={0.1}>
            <MedicalFigure id="TB_CAVITATION" showPlaceholders={showPlaceholders} />
          </Reveal>
          <Reveal delay={0.15}>
            <MedicalFigure id="ZIEHL_NEELSEN_STAIN" showPlaceholders={showPlaceholders} />
          </Reveal>
        </div>

        <div className="diag-gallery--secondary">
          <Reveal delay={0.1}>
            <MedicalFigure id="GENEXPERT_MACHINE" showPlaceholders={showPlaceholders} />
          </Reveal>
          <Reveal delay={0.15}>
            <MedicalFigure id="TB_DIAGNOSTIC_LAB" showPlaceholders={showPlaceholders} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
