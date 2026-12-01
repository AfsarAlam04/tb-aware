import React from 'react';
import { ShieldCheck, ExternalLink } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';
import { MedicalFigure } from '../components/MedicalFigure';

export function TreatmentSection({ showPlaceholders }) {
  return (
    <section
      id="treatment"
      className="pres-section"
      aria-labelledby="treatment-title"
    >
      <div className="pres-inner">
        <SectionHeader
          number="09"
          eyebrow="Pharmacotherapy"
          title={<span id="treatment-title">Principles of Treatment</span>}
          lead="Effective tuberculosis therapy relies on multi-drug combinations sustained long enough to eradicate both rapidly dividing bacilli and slowly persistent subpopulations."
        />

        <div className="split-grid split-grid--55-45">
          <Reveal>
            <div>
              <h3 className="editorial-h3">Standard Drug-Susceptible Pulmonary TB Framework</h3>
              <p className="editorial-p">
                Single-agent therapy rapidly selects for spontaneous drug-resistant mutants.
                Combination therapy prevents resistance and achieves high cure rates when completed
                in full.
              </p>

              <div className="regimen-timeline">
                <div className="regimen-phase regimen-phase--intensive">
                  <div className="editorial-list-term">Intensive Phase · Commonly 2 Months</div>
                  <p className="editorial-list-desc">
                    Rapidly reduces bacillary load and contagiousness using four first-line agents:
                  </p>
                  <div className="drug-pills">
                    <span className="drug-pill">Isoniazid (H)</span>
                    <span className="drug-pill">Rifampicin (R)</span>
                    <span className="drug-pill">Pyrazinamide (Z)</span>
                    <span className="drug-pill">Ethambutol (E)</span>
                  </div>
                </div>

                <div className="regimen-phase regimen-phase--continuation">
                  <div className="editorial-list-term" style={{ color: '#2f5470' }}>
                    Continuation Phase · Commonly 4 Months
                  </div>
                  <p className="editorial-list-desc">
                    Eliminates residual dormant bacilli to prevent relapse:
                  </p>
                  <div className="drug-pills">
                    <span className="drug-pill">Isoniazid (H)</span>
                    <span className="drug-pill">Rifampicin (R)</span>
                  </div>
                </div>
              </div>

              <ul className="editorial-list">
                <li>
                  <div className="editorial-list-term">DOTS &amp; Patient-Centered Support</div>
                  <p className="editorial-list-desc">
                    Directly Observed Treatment (DOTS) and structured adherence support help patients
                    complete prolonged regimens safely while monitoring for adverse effects.
                  </p>
                </li>
                <li>
                  <div className="editorial-list-term">Why Premature Cessation Is Dangerous</div>
                  <p className="editorial-list-desc">
                    Stopping antibiotics early once symptoms improve allows surviving bacilli to
                    regrow, leading to treatment failure, relapse, and acquired drug resistance.
                  </p>
                </li>
                <li>
                  <div className="editorial-list-term">Multidrug-Resistant TB (MDR-TB)</div>
                  <p className="editorial-list-desc">
                    Defined by resistance to at least <strong>isoniazid and rifampicin</strong>,
                    MDR-TB requires specialized second-line regimens guided by rapid molecular and
                    culture-based susceptibility testing.
                  </p>
                </li>
              </ul>

              <div className="clinical-note">
                <strong>Clinical Guidance Note:</strong> Actual drug combinations and treatment
                duration depend on the individual patient&apos;s clinical status, site of disease,
                drug susceptibility profile, comorbidities, and current national or WHO guidelines.
                No single regimen is appropriate for every TB patient.
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <MedicalFigure id="TB_TREATMENT" showPlaceholders={showPlaceholders} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function PreventionSection({ showPlaceholders }) {
  const measures = [
    {
      title: 'Early Diagnosis & Prompt Appropriate Treatment',
      desc: 'Rapidly identifying infectious cases and initiating effective therapy is the single most impactful measure to render patients non-infectious and halt transmission.',
    },
    {
      title: 'BCG Vaccination',
      desc: 'Bacillus Calmette–Guérin (BCG) immunization in infancy protects young children against severe disseminated forms such as miliary TB and tuberculous meningitis.',
    },
    {
      title: 'Close-Contact Screening & Preventive Therapy',
      desc: 'Evaluating household and close contacts enables early case detection and provides TB preventive treatment (TPT) to eligible individuals with latent infection.',
    },
    {
      title: 'Adequate Ventilation & Airflow Control',
      desc: 'Natural cross-ventilation, mechanical air changes, and negative-pressure isolation rooms dilute and remove airborne droplet nuclei.',
    },
    {
      title: 'Respiratory Hygiene & Healthcare Masks',
      desc: 'Cough etiquette, surgical masks for infectious patients during transport, and fit-tested particulate respirators (e.g., N95/FFP2) for healthcare workers reduce inhalation exposure.',
    },
  ];

  return (
    <section
      id="prevention"
      className="pres-section pres-section--alt"
      aria-labelledby="prevention-title"
    >
      <div className="pres-inner">
        <SectionHeader
          number="10"
          eyebrow="Public Health & Infection Control"
          title={<span id="prevention-title">Prevention &amp; Public Health</span>}
          lead="Interrupting tuberculosis transmission requires combining timely clinical care with preventive therapy, immunization, and airborne infection control."
        />

        <div className="split-grid split-grid--55-45">
          <Reveal>
            <ul className="prevention-checklist">
              {measures.map((m) => (
                <li key={m.title}>
                  <ShieldCheck size={20} className="prevention-icon" aria-hidden="true" />
                  <div>
                    <h3 className="editorial-h3" style={{ fontSize: '1.22rem', marginBottom: '0.25rem' }}>
                      {m.title}
                    </h3>
                    <p className="editorial-list-desc">{m.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="prevention-figures">
            <Reveal delay={0.08}>
              <MedicalFigure id="BCG_VACCINATION" showPlaceholders={showPlaceholders} />
            </Reveal>
            <Reveal delay={0.14}>
              <MedicalFigure id="TB_PREVENTION" showPlaceholders={showPlaceholders} />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export function GratitudeSection() {
  const qualities = [
    {
      term: 'Crystal Clear Physiology',
      desc: 'Turns intricate Normal Physiology mechanisms into intuitive, lasting clinical understanding.',
    },
    {
      term: 'Hands-on Microscopy & Lab Guidance',
      desc: 'Guides practical microscopy sessions—such as examining Caseous Pneumonia (TB) slides—with patience, humor, and genuine care.',
    },
    {
      term: 'Creative Active Learning',
      desc: 'Encourages interactive presentations, visual thinking, and meaningful public health awareness.',
    },
    {
      term: 'Dedicated Mentorship at AZMU',
      desc: 'Honored as Best Teacher of Central Asia for inspiring and shaping compassionate future physicians.',
    },
  ];

  return (
    <section
      id="gratitude"
      className="pres-section"
      aria-labelledby="gratitude-title"
    >
      <div className="pres-inner">
        <SectionHeader
          number="11"
          eyebrow="Mentor Dedication · AZMU"
          title={<span id="gratitude-title">With Gratitude to Our Mentor</span>}
          lead="Ykyval Taalaibekovna Taalaibekova (Таалайбекова Ыкывал Таалайбековна) — Normal Physiology Mentor at AZMU and recipient of the Best Teacher of Central Asia distinction."
        />

        <div className="split-grid split-grid--45-55">
          <Reveal>
            <MedicalFigure id="TEACHER_MENTOR" />
          </Reveal>

          <Reveal delay={0.08}>
            <div>
              <span className="mono-tag mono-tag--crimson">BEST TEACHER OF CENTRAL ASIA</span>
              <h3 className="editorial-h3" style={{ marginTop: '0.9rem', fontSize: '1.65rem' }}>
                &ldquo;Guiding Future Doctors with Wisdom, Warmth &amp; Excellence.&rdquo;
              </h3>

              <ul className="editorial-list" style={{ marginTop: '1.25rem' }}>
                {qualities.map((q) => (
                  <li key={q.term}>
                    <div className="editorial-list-term">{q.term}</div>
                    <p className="editorial-list-desc">{q.desc}</p>
                  </li>
                ))}
              </ul>

              <div className="clinical-note">
                <strong>Dear Ykyval Taalaibekovna Taalaibekova,</strong> thank you for inspiring{' '}
                <strong>Group 32</strong> to think creatively, master Normal Physiology with joy,
                and care deeply about public health. Your kindness and excellence make every class
                unforgettable.
                <div style={{ marginTop: '0.6rem', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  — Dedicated with gratitude by Group 32 · Normal Physiology · AZMU
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function ConclusionSection() {
  const takeaways = [
    'TB is an airborne infectious disease caused by Mycobacterium tuberculosis that primarily targets the lungs.',
    'Cell-mediated immunity and granuloma formation determine whether infection stays latent or progresses to active tissue damage.',
    'Pulmonary TB disrupts normal respiratory physiology by reducing compliance, impairing gas diffusion, and causing V/Q mismatch.',
    'Integrating clinical suspicion with radiography, AFB microscopy, GeneXpert MTB/RIF, and culture enables timely, targeted therapy.',
    'TB is preventable and curable in most cases with appropriate, completed treatment and coordinated public health measures.',
  ];

  const references = [
    {
      org: 'World Health Organization (WHO)',
      title: 'Global Tuberculosis Programme & Consolidated Guidelines',
      url: 'https://www.who.int/health-topics/tuberculosis',
    },
    {
      org: 'Centers for Disease Control and Prevention (CDC)',
      title: 'Tuberculosis (TB) — Clinical & Diagnostic Resources',
      url: 'https://www.cdc.gov/tb/',
    },
    {
      org: 'ATS / CDC / IDSA Clinical Practice Guidelines',
      title: 'Treatment of Drug-Susceptible & Drug-Resistant Tuberculosis',
      url: 'https://www.thoracic.org/statements/tuberculosis.php',
    },
    {
      org: 'Foundational Medical Textbooks',
      title: 'Hall JE. Guyton and Hall Textbook of Medical Physiology; Kumar V et al. Robbins & Cotran Pathologic Basis of Disease',
      url: 'https://www.ncbi.nlm.nih.gov/books/',
    },
  ];

  return (
    <section
      id="conclusion"
      className="pres-section pres-section--dark"
      aria-labelledby="conclusion-title"
    >
      <div className="pres-inner">
        <Reveal>
          <div className="section-eyebrow">
            <span>12</span>
            <span className="section-eyebrow-rule" aria-hidden="true" />
            <span>Conclusion &amp; Authoritative Sources</span>
          </div>
          <h2 id="conclusion-title" className="conclusion-headline">
            UNDERSTANDING TB IS THE FIRST STEP TOWARD ENDING IT.
          </h2>
        </Reveal>

        <div className="takeaways-grid">
          {takeaways.map((text, idx) => (
            <Reveal key={idx} delay={idx * 0.05}>
              <div className="takeaway-item">
                <span className="takeaway-num">KEY POINT 0{idx + 1}</span>
                {text}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.16}>
          <div className="references-block">
            <div className="section-eyebrow" style={{ marginBottom: '0.5rem' }}>
              <span>Authoritative References</span>
            </div>
            <ul className="references-list">
              {references.map((ref) => (
                <li key={ref.org} style={{ fontSize: 'var(--text-sm)', color: 'var(--text-on-dark-muted)' }}>
                  <strong style={{ color: 'var(--text-on-dark)' }}>{ref.org}:</strong>{' '}
                  <a href={ref.url} target="_blank" rel="noopener noreferrer">
                    {ref.title}{' '}
                    <ExternalLink size={12} style={{ display: 'inline', verticalAlign: 'middle' }} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
