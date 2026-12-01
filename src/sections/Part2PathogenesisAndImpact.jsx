import React from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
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
          eyebrow="Immunopathogenesis"
          title="Pathogenesis of Tuberculosis"
          titleId="pathogenesis-title"
          lead="The outcome of tuberculosis depends on a dynamic contest between mycobacterial virulence factors and host cell-mediated immunity across four progressive stages."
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
          lead="Most immunocompetent individuals contain the initial infection inside stable granulomas. Distinguishing latent infection from active disease guides both clinical care and infection control."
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
      className="pres-section"
      aria-labelledby="effects-title"
    >
      <div className="pres-inner">
        <SectionHeader
          number="07"
          eyebrow="Pathophysiology"
          title="Effects on Respiratory Physiology"
          titleId="effects-title"
          lead="Active pulmonary tuberculosis directly degrades the mechanical and diffusive properties of normal lungs described in Section 04."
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
