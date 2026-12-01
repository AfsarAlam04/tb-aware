import React from 'react';
import { ShieldCheck, ExternalLink } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { MedicalFigure } from '../components/MedicalFigure';
import { SplitHeadline } from '../components/SplitHeadline';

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
      className="pres-section pres-section--alt"
      aria-labelledby="gratitude-title"
    >
      <div className="pres-inner">
        <SectionHeader
          number="02"
          eyebrow="Mentor Dedication · AZMU"
          title="With Gratitude to Our Mentor"
          titleId="gratitude-title"
          lead="Ykyval Taalaibekovna Taalaibekova (Таалайбекова Ыкывал Таалайбековна) — Normal Physiology Mentor at AZMU and recipient of the Best Teacher of Central Asia distinction."
        />

        <div className="split-grid split-grid--45-55">
          <MedicalFigure id="TEACHER_MENTOR" reveal="iris" scrubParallax />

          <div>
            <span className="mono-tag mono-tag--crimson">BEST TEACHER OF CENTRAL ASIA</span>
            <h3 className="editorial-h3" style={{ marginTop: '0.9rem', fontSize: '1.65rem' }}>
              &ldquo;Guiding Future Doctors with Wisdom, Warmth &amp; Excellence.&rdquo;
            </h3>

            <ul className="editorial-list" style={{ marginTop: '1.25rem' }} data-stagger-group>
              {qualities.map((q) => (
                <li key={q.term} data-stagger-item>
                  <div className="editorial-list-term">{q.term}</div>
                  <p className="editorial-list-desc">{q.desc}</p>
                </li>
              ))}
            </ul>

            <div className="clinical-note" data-depth-card>
              <strong>Dear Ykyval Taalaibekovna Taalaibekova,</strong> thank you for inspiring{' '}
              <strong>Group 32</strong> to think creatively, master Normal Physiology with joy,
              and care deeply about public health. Your kindness and excellence make every class
              unforgettable.
              <div style={{ marginTop: '0.6rem', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                — Dedicated with gratitude by Group 32 · Normal Physiology · AZMU
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TreatmentSection() {
  return (
    <section
      id="treatment"
      className="pres-section pres-section--alt"
      aria-labelledby="treatment-title"
    >
      <div className="pres-inner">
        <SectionHeader
          number="10"
          eyebrow="Pharmacotherapy"
          title="Principles of Treatment"
          titleId="treatment-title"
          lead="TB treatment uses a combination of antibiotics over several months to kill all bacteria and prevent resistance."
        />

        <div className="split-grid split-grid--55-45">
          <div>
            <h3 className="editorial-h3">Standard Drug-Susceptible Lung TB</h3>
            <p className="editorial-p">
              Using multiple drugs together stops bacteria from developing resistance and leads to
              cure when the full course is completed.
            </p>

            <div className="regimen-timeline" data-depth-card>
              <div className="regimen-phase regimen-phase--intensive">
                <div className="editorial-list-term">Intensive Phase · 2 Months</div>
                <p className="editorial-list-desc">
                  Quickly kills active bacteria and lowers spread using four drugs:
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
                  Continuation Phase · 4 Months
                </div>
                <p className="editorial-list-desc">
                  Clears remaining dormant bacteria to prevent relapse:
                </p>
                <div className="drug-pills">
                  <span className="drug-pill">Isoniazid (H)</span>
                  <span className="drug-pill">Rifampicin (R)</span>
                </div>
              </div>
            </div>

            <ul className="editorial-list" data-stagger-group>
              <li data-stagger-item>
                <div className="editorial-list-term">DOTS Support</div>
                <p className="editorial-list-desc">
                  Directly Observed Treatment (DOTS) supports patients so they complete every dose
                  safely.
                </p>
              </li>
              <li data-stagger-item>
                <div className="editorial-list-term">Never Stop Early</div>
                <p className="editorial-list-desc">
                  Stopping medicines once symptoms fade lets surviving bacteria regrow and become
                  drug-resistant.
                </p>
              </li>
              <li data-stagger-item>
                <div className="editorial-list-term">Multidrug-Resistant TB (MDR-TB)</div>
                <p className="editorial-list-desc">
                  TB resistant to <strong>isoniazid and rifampicin</strong> needs specialized
                  second-line medicines guided by lab testing.
                </p>
              </li>
            </ul>

            <div className="clinical-note">
              <strong>Note:</strong> Exact drugs and duration depend on the patient&apos;s health,
              drug-sensitivity results, and national/WHO guidelines.
            </div>
          </div>

          <MedicalFigure id="TB_TREATMENT" reveal="wipe" scrubParallax />
        </div>
      </div>
    </section>
  );
}

export function PreventionSection() {
  const measures = [
    {
      title: 'Early Diagnosis & Treatment',
      desc: 'Finding and treating active cases quickly stops bacteria from spreading to others.',
    },
    {
      title: 'BCG Vaccination',
      desc: 'Given in infancy to protect young children from severe TB like miliary TB and TB meningitis.',
    },
    {
      title: 'Contact Screening & Preventive Therapy',
      desc: 'Checking close household contacts and offering preventive medicine when eligible.',
    },
    {
      title: 'Good Ventilation',
      desc: 'Fresh airflow dilutes and clears airborne droplets indoors.',
    },
    {
      title: 'Cough Hygiene & Masks',
      desc: 'Covering coughs and using N95/FFP2 respirators in clinics lowers airborne exposure.',
    },
  ];

  return (
    <section
      id="prevention"
      className="pres-section"
      aria-labelledby="prevention-title"
    >
      <div className="pres-inner">
        <SectionHeader
          number="11"
          eyebrow="Public Health & Infection Control"
          title="Prevention & Public Health"
          titleId="prevention-title"
          lead="Stopping TB requires early treatment, vaccination, contact screening, and clean airflow."
        />

        <div className="split-grid split-grid--55-45">
          <ul className="prevention-checklist" data-stagger-group>
            {measures.map((m) => (
              <li key={m.title} data-stagger-item>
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

          <div className="prevention-figures">
            <MedicalFigure id="BCG_VACCINATION" reveal="curtain" />
            <MedicalFigure id="TB_PREVENTION" reveal="wipe" scrubParallax />
          </div>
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
        <div className="section-eyebrow">
          <span>12</span>
          <span className="section-eyebrow-rule" aria-hidden="true" />
          <span>Conclusion &amp; Authoritative Sources</span>
        </div>
        <h2 id="conclusion-title" className="conclusion-headline">
          <SplitHeadline text="UNDERSTANDING TB IS THE FIRST STEP TOWARD ENDING IT." />
        </h2>

        <div className="takeaways-grid" data-stagger-group>
          {takeaways.map((text, idx) => (
            <div key={idx} className="takeaway-item" data-stagger-item>
              <span className="takeaway-num">KEY POINT 0{idx + 1}</span>
              {text}
            </div>
          ))}
        </div>

        <div className="references-block" data-depth-card>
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
      </div>
    </section>
  );
}
