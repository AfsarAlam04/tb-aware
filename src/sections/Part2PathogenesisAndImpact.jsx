import React from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { MedicalFigure } from '../components/MedicalFigure';

const PATHOGENESIS_STAGES = [
  {
    num: 'STAGE 01',
    title: 'Inhalation',
    bullets: [
      'Tiny 1–5 µm airborne droplets carrying TB bacteria are breathed in.',
      'They pass upper-airway defenses and settle in the alveoli.',
    ],
  },
  {
    num: 'STAGE 02',
    title: 'Alveolar Macrophage',
    bullets: [
      'Alveolar macrophages engulf the bacteria.',
      'M. tuberculosis stops the cell from digesting it and multiplies inside.',
    ],
  },
  {
    num: 'STAGE 03',
    title: 'Granuloma Formation',
    bullets: [
      'T-cells activate macrophages to wall off the bacteria into a granuloma.',
      'The center develops cheese-like (caseous) necrosis, forming a Ghon focus.',
    ],
  },
  {
    num: 'STAGE 04',
    title: 'Active Disease / Reactivation',
    bullets: [
      'If immunity weakens, the granuloma breaks down and bacteria multiply.',
      'Tissue destruction forms lung cavities and spreads infection.',
    ],
  },
];

export function PathogenesisSection() {
  return (
    <section
      id="pathogenesis"
      className="pres-section"
      aria-labelledby="pathogenesis-title"
    >
      <div className="pres-inner">
        <SectionHeader
          number="05"
          eyebrow="Pathogenesis"
          title="Pathogenesis of Tuberculosis"
          titleId="pathogenesis-title"
          lead="How TB bacteria enter the lungs, hide inside immune cells, and form granulomas."
        />

        <div className="pathogenesis-pin-wrap">
          <div className="pathogenesis-pin-progress" aria-hidden="true">
            <div className="pathogenesis-pin-bar" />
          </div>

          <div className="stages-journey" data-stagger-group>
            {PATHOGENESIS_STAGES.map((stage) => (
              <article key={stage.num} className="stage-node" data-stagger-item>
                <span className="stage-badge">{stage.num}</span>
                <h3 className="stage-title">{stage.title}</h3>
                <ul className="stage-list">
                  {stage.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <div className="pathogenesis-figures">
          <MedicalFigure id="TB_PATHOGENESIS" reveal="wipe" scrubParallax />
          <MedicalFigure id="GRANULOMA_HISTOLOGY" reveal="iris" />
        </div>
      </div>
    </section>
  );
}

export function LatentVsActiveSection() {
  return (
    <section
      id="latent-active"
      className="pres-section pres-section--alt"
      aria-labelledby="latent-active-title"
    >
      <div className="pres-inner">
        <SectionHeader
          number="06"
          eyebrow="Clinical Spectrum"
          title="Latent TB vs. Active TB"
          titleId="latent-active-title"
          lead="Most healthy people keep TB bacteria trapped inside granulomas. Knowing latent from active TB guides treatment and prevents spread."
        />

        <div className="comparison-table" data-depth-card>
          <div className="comparison-col comparison-col--latent">
            <span className="mono-tag mono-tag--blue">CONTAINED INFECTION</span>
            <h3 className="editorial-h3" style={{ marginTop: '0.85rem' }}>
              Latent TB Infection (LTBI)
            </h3>
            <ul className="comparison-list">
              <li>
                <CheckCircle2 size={18} color="#2f5470" style={{ flexShrink: 0, marginTop: 3 }} />
                <span>Bacteria stay alive but dormant, controlled by the immune system.</span>
              </li>
              <li>
                <CheckCircle2 size={18} color="#2f5470" style={{ flexShrink: 0, marginTop: 3 }} />
                <span>No symptoms of illness.</span>
              </li>
              <li>
                <CheckCircle2 size={18} color="#2f5470" style={{ flexShrink: 0, marginTop: 3 }} />
                <span><strong>Not contagious</strong>—cannot spread to others.</span>
              </li>
              <li>
                <CheckCircle2 size={18} color="#2f5470" style={{ flexShrink: 0, marginTop: 3 }} />
                <span>Can reactivate into active TB later if immunity drops.</span>
              </li>
            </ul>
          </div>

          <div className="comparison-col comparison-col--active">
            <span className="mono-tag mono-tag--crimson">PROGRESSIVE DISEASE</span>
            <h3 className="editorial-h3" style={{ marginTop: '0.85rem' }}>
              Active TB Disease
            </h3>
            <ul className="comparison-list">
              <li>
                <AlertCircle size={18} color="#8b1e2d" style={{ flexShrink: 0, marginTop: 3 }} />
                <span>Bacteria actively multiply and damage lung tissue.</span>
              </li>
              <li>
                <AlertCircle size={18} color="#8b1e2d" style={{ flexShrink: 0, marginTop: 3 }} />
                <span>Causes noticeable lung and whole-body symptoms.</span>
              </li>
              <li>
                <AlertCircle size={18} color="#8b1e2d" style={{ flexShrink: 0, marginTop: 3 }} />
                <span><strong>Lung TB may be contagious</strong> through coughing or sneezing.</span>
              </li>
              <li>
                <AlertCircle size={18} color="#8b1e2d" style={{ flexShrink: 0, marginTop: 3 }} />
                <span>Requires prompt testing and full antibiotic treatment.</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="comparison-figures">
          <MedicalFigure id="LATENT_VS_ACTIVE_TB" reveal="curtain" />
          <MedicalFigure id="NORMAL_VS_TB_LUNGS" reveal="wipe" scrubParallax />
        </div>
      </div>
    </section>
  );
}

export function PhysiologyImpactSection() {
  const effects = [
    {
      num: '01 · LUNG COMPLIANCE',
      title: 'Stiffer Lungs & Harder Breathing',
      desc: 'Inflammation and scarring (fibrosis) make lung tissue less elastic, so breathing muscles must work harder to expand the chest.',
    },
    {
      num: '02 · GAS EXCHANGE',
      title: 'Slower Oxygen Diffusion',
      desc: 'Damaged alveoli and thickened walls reduce surface area and slow oxygen movement into the blood.',
    },
    {
      num: '03 · VENTILATION / PERFUSION',
      title: 'Ventilation–Perfusion (V/Q) Mismatch',
      desc: 'Blocked or damaged lung areas get uneven air compared to blood flow, wasting part of each breath.',
    },
    {
      num: '04 · HYPOXEMIA',
      title: 'Lower Blood Oxygen',
      desc: 'Poor diffusion and V/Q mismatch drop arterial oxygen levels in severe disease.',
    },
    {
      num: '05 · RESPIRATORY COMPENSATION',
      title: 'Faster Breathing (Tachypnea)',
      desc: 'Low oxygen signals the brain’s respiratory center to speed up breathing to maintain oxygen supply.',
      wide: true,
    },
  ];

  return (
    <section
      id="effects"
      className="pres-section"
      aria-labelledby="effects-title"
    >
      <div className="pres-inner">
        <SectionHeader
          number="07"
          eyebrow="Pathophysiology"
          title="Effects on Respiratory Physiology"
          titleId="effects-title"
          lead="How active pulmonary TB disturbs the normal lung mechanics and gas exchange shown in Section 04."
        />

        <div className="physio-effects-grid" data-stagger-group>
          {effects.map((item) => (
            <div
              key={item.num}
              data-stagger-item
              className={item.wide ? 'physio-effect-item physio-effect-item--wide' : 'physio-effect-item'}
            >
              <div className="editorial-list-term">{item.num}</div>
              <h3 className="editorial-h3">{item.title}</h3>
              <p className="editorial-p">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="physio-compare-strip" data-depth-card>
          <div>
            <span className="mono-tag mono-tag--blue">NORMAL LUNGS</span>
            <ul className="editorial-list" style={{ marginTop: '0.9rem' }}>
              <li>
                <div className="editorial-list-term">Mechanics</div>
                <p className="editorial-list-desc">Elastic, high compliance; effortless tidal inspiration.</p>
              </li>
              <li>
                <div className="editorial-list-term">Diffusion &amp; V/Q</div>
                <p className="editorial-list-desc">Intact ~0.5 µm membrane; matched alveolar ventilation and perfusion.</p>
              </li>
              <li>
                <div className="editorial-list-term">Blood Gases</div>
                <p className="editorial-list-desc">Normal arterial oxygenation without compensatory tachypnea.</p>
              </li>
            </ul>
          </div>

          <div>
            <span className="mono-tag mono-tag--crimson">TB-AFFECTED LUNGS</span>
            <ul className="editorial-list" style={{ marginTop: '0.9rem' }}>
              <li>
                <div className="editorial-list-term">Mechanics</div>
                <p className="editorial-list-desc">Fibrotic, stiffened parenchyma; reduced compliance and elevated work of breathing.</p>
              </li>
              <li>
                <div className="editorial-list-term">Diffusion &amp; V/Q</div>
                <p className="editorial-list-desc">Alveolar destruction, cavitation, and regional V/Q mismatch.</p>
              </li>
              <li>
                <div className="editorial-list-term">Blood Gases</div>
                <p className="editorial-list-desc">Risk of hypoxemia accompanied by compensatory tachypnea.</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
