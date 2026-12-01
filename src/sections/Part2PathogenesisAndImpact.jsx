import React from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';
import { MedicalFigure } from '../components/MedicalFigure';

const PATHOGENESIS_STAGES = [
  {
    num: 'STAGE 01',
    title: 'Inhalation',
    bullets: [
      'Airborne droplet nuclei carrying M. tuberculosis are inhaled into the lower respiratory tract.',
      'Particles sized 1–5 µm evade upper-airway filtration and deposit in distal alveoli.',
    ],
  },
  {
    num: 'STAGE 02',
    title: 'Alveolar Macrophage',
    bullets: [
      'Resident alveolar macrophages phagocytose the inhaled bacilli.',
      'M. tuberculosis blocks phagosome–lysosome fusion and acidification, surviving and replicating intracellularly.',
    ],
  },
  {
    num: 'STAGE 03',
    title: 'Granuloma Formation',
    bullets: [
      'Cell-mediated immunity activates CD4+ T lymphocytes (IFN-γ, TNF-α) and epithelioid macrophages.',
      'Bacilli are walled off inside granulomas with central caseous necrosis—forming the Ghon focus and Ghon complex.',
    ],
  },
  {
    num: 'STAGE 04',
    title: 'Active Disease / Reactivation',
    bullets: [
      'If immune containment weakens, the caseous center liquefies and bacilli multiply rapidly.',
      'Tissue necrosis erodes into bronchi, creating cavities and enabling endobronchial or hematogenous spread.',
    ],
  },
];

export function PathogenesisSection({ showPlaceholders }) {
  return (
    <section
      id="pathogenesis"
      className="pres-section pres-section--alt"
      aria-labelledby="pathogenesis-title"
    >
      <div className="pres-inner">
        <SectionHeader
          number="04"
          eyebrow="Immunopathogenesis"
          title={<span id="pathogenesis-title">Pathogenesis of Tuberculosis</span>}
          lead="The outcome of tuberculosis depends on a dynamic contest between mycobacterial virulence factors and host cell-mediated immunity across four progressive stages."
        />

        <div className="stages-journey">
          {PATHOGENESIS_STAGES.map((stage, idx) => (
            <Reveal key={stage.num} delay={idx * 0.07}>
              <article className="stage-node">
                <span className="stage-badge">{stage.num}</span>
                <h3 className="stage-title">{stage.title}</h3>
                <ul className="stage-list">
                  {stage.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="pathogenesis-figures">
          <Reveal delay={0.1}>
            <MedicalFigure id="TB_PATHOGENESIS" showPlaceholders={showPlaceholders} />
          </Reveal>
          <Reveal delay={0.16}>
            <MedicalFigure id="GRANULOMA_HISTOLOGY" showPlaceholders={showPlaceholders} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function LatentVsActiveSection({ showPlaceholders }) {
  return (
    <section
      id="latent-active"
      className="pres-section"
      aria-labelledby="latent-active-title"
    >
      <div className="pres-inner">
        <SectionHeader
          number="05"
          eyebrow="Clinical Spectrum"
          title={<span id="latent-active-title">Latent TB vs. Active TB</span>}
          lead="Most immunocompetent individuals contain the initial infection inside stable granulomas. Distinguishing latent infection from active disease guides both clinical care and infection control."
        />

        <Reveal>
          <div className="comparison-table">
            <div className="comparison-col comparison-col--latent">
              <span className="mono-tag mono-tag--blue">CONTAINED INFECTION</span>
              <h3 className="editorial-h3" style={{ marginTop: '0.85rem' }}>
                Latent TB Infection (LTBI)
              </h3>
              <ul className="comparison-list">
                <li>
                  <CheckCircle2 size={18} color="#2f5470" style={{ flexShrink: 0, marginTop: 3 }} />
                  <span>Bacilli remain viable yet metabolically dormant and controlled by host immunity.</span>
                </li>
                <li>
                  <CheckCircle2 size={18} color="#2f5470" style={{ flexShrink: 0, marginTop: 3 }} />
                  <span>No clinical symptoms of active pulmonary or systemic illness.</span>
                </li>
                <li>
                  <CheckCircle2 size={18} color="#2f5470" style={{ flexShrink: 0, marginTop: 3 }} />
                  <span><strong>Not contagious</strong>—cannot transmit bacteria to other people.</span>
                </li>
                <li>
                  <CheckCircle2 size={18} color="#2f5470" style={{ flexShrink: 0, marginTop: 3 }} />
                  <span>Carries a lifetime risk of reactivation into active disease, especially if immunity declines.</span>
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
                  <span>Active bacterial multiplication accompanied by caseous necrosis and parenchymal damage.</span>
                </li>
                <li>
                  <AlertCircle size={18} color="#8b1e2d" style={{ flexShrink: 0, marginTop: 3 }} />
                  <span>Produces pulmonary and/or constitutional clinical symptoms.</span>
                </li>
                <li>
                  <AlertCircle size={18} color="#8b1e2d" style={{ flexShrink: 0, marginTop: 3 }} />
                  <span><strong>Pulmonary TB may be contagious</strong> via airborne droplet nuclei.</span>
                </li>
                <li>
                  <AlertCircle size={18} color="#8b1e2d" style={{ flexShrink: 0, marginTop: 3 }} />
                  <span>Requires prompt diagnostic confirmation and multi-drug medical treatment.</span>
                </li>
              </ul>
            </div>
          </div>
        </Reveal>

        <div className="comparison-figures">
          <Reveal delay={0.08}>
            <MedicalFigure id="LATENT_VS_ACTIVE_TB" showPlaceholders={showPlaceholders} />
          </Reveal>
          <Reveal delay={0.14}>
            <MedicalFigure id="NORMAL_VS_TB_LUNGS" showPlaceholders={showPlaceholders} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function PhysiologyImpactSection() {
  const effects = [
    {
      num: '01 · LUNG COMPLIANCE',
      title: 'Reduced Compliance & Increased Work of Breathing',
      desc: 'Chronic granulomatous inflammation, exudate, and progressive parenchymal fibrosis stiffen lung tissue. Lower compliance requires greater inspiratory muscular effort to expand the lungs.',
    },
    {
      num: '02 · GAS EXCHANGE',
      title: 'Impaired Alveolar-Capillary Diffusion',
      desc: 'Destruction of alveolar walls, interstitial thickening, and intra-alveolar debris disrupt the ultra-thin alveolar-capillary membrane, reducing surface area and slowing O₂ diffusion.',
    },
    {
      num: '03 · VENTILATION / PERFUSION',
      title: 'Ventilation–Perfusion (V/Q) Mismatch',
      desc: 'Consolidated lobes, obstructed bronchioles, and cavitary zones receive irregular airflow relative to capillary blood flow, creating physiological shunt and dead-space regions.',
    },
    {
      num: '04 · HYPOXEMIA',
      title: 'Arterial Oxygen Desaturation',
      desc: 'Combined diffusion limitation and V/Q mismatch prevent full oxygenation of pulmonary capillary blood, leading to progressive hypoxemia in extensive disease.',
    },
    {
      num: '05 · RESPIRATORY COMPENSATION',
      title: 'Chemoreceptor Drive & Tachypnea',
      desc: 'Hypoxemia and mechanoreceptor signals from stiff lungs stimulate central respiratory drive, increasing respiratory rate (tachypnea) and minute ventilation to maintain oxygen delivery.',
      wide: true,
    },
  ];

  return (
    <section
      id="effects"
      className="pres-section pres-section--alt"
      aria-labelledby="effects-title"
    >
      <div className="pres-inner">
        <SectionHeader
          number="06"
          eyebrow="Pathophysiology"
          title={<span id="effects-title">Effects on Respiratory Physiology</span>}
          lead="Active pulmonary tuberculosis directly degrades the mechanical and diffusive properties of normal lungs described in Section 03."
        />

        <div className="physio-effects-grid">
          {effects.map((item, idx) => (
            <Reveal
              key={item.num}
              delay={idx * 0.05}
              className={item.wide ? 'physio-effect-item physio-effect-item--wide' : 'physio-effect-item'}
            >
              <div className="editorial-list-term">{item.num}</div>
              <h3 className="editorial-h3">{item.title}</h3>
              <p className="editorial-p">{item.desc}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.14}>
          <div className="physio-compare-strip">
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
        </Reveal>
      </div>
    </section>
  );
}
