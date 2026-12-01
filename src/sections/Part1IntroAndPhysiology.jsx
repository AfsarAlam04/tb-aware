import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';
import { MedicalFigure } from '../components/MedicalFigure';

export function HeroSection({ showPlaceholders, onNavigate }) {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  return (
    <section id="hero" ref={heroRef} className="pres-section hero-section" aria-label="Introduction">
      <div className="pres-inner hero-grid">
        <div>
          <Reveal>
            <div className="hero-labels">
              <span className="mono-tag mono-tag--crimson">NORMAL PHYSIOLOGY</span>
              <span className="mono-tag">SECTION 01 · MEDICAL PRESENTATION</span>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="hero-title">TUBERCULOSIS</h1>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="hero-subtitle">
              Understanding the Disease, Its Pathophysiology, Diagnosis &amp; Prevention.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="hero-intro">
              Tuberculosis is an infectious disease caused by{' '}
              <em>Mycobacterium tuberculosis</em>, primarily affecting the lungs and closely
              intertwined with human respiratory physiology and cell-mediated immunity.
            </p>
          </Reveal>

          <Reveal delay={0.26}>
            <div className="hero-meta-bar">
              <div>
                <span className="hero-meta-label">Presenter</span>
                <span className="hero-meta-value">[Presenter Name — Medical Student]</span>
              </div>
              <div>
                <span className="hero-meta-label">Course / Forum</span>
                <span className="hero-meta-value">[University Classroom Seminar]</span>
              </div>
              <div>
                <span className="hero-meta-label">Navigation</span>
                <span className="hero-meta-value">Scroll or use ← → / PgDn</span>
              </div>
            </div>

            <button
              type="button"
              className="scroll-cue"
              onClick={() => onNavigate('understanding')}
            >
              <span>Begin Presentation</span>
              <ArrowDown size={15} aria-hidden="true" />
            </button>
          </Reveal>
        </div>

        <motion.div style={{ y: imageY }}>
          <Reveal delay={0.12}>
            <MedicalFigure id="HERO_LUNGS" showPlaceholders={showPlaceholders} />
          </Reveal>
        </motion.div>
      </div>
    </section>
  );
}

export function UnderstandingSection({ showPlaceholders }) {
  return (
    <section
      id="understanding"
      className="pres-section pres-section--alt"
      aria-labelledby="understanding-title"
    >
      <div className="pres-inner">
        <SectionHeader
          number="02"
          eyebrow="Etiology & Transmission"
          title={<span id="understanding-title">Understanding Tuberculosis</span>}
          lead="Before examining tissue pathology, we must understand the unique biology of Mycobacterium tuberculosis and why the lungs serve as its primary portal and niche."
        />

        <div className="split-grid split-grid--55-45">
          <Reveal>
            <ul className="editorial-list">
              <li>
                <div className="editorial-list-term">Causative Organism</div>
                <p className="editorial-list-desc">
                  <strong>Mycobacterium tuberculosis</strong> is a slow-growing, obligate aerobic,
                  non-motile, rod-shaped bacillus (2–4 µm long).
                </p>
              </li>
              <li>
                <div className="editorial-list-term">Distinctive Cell Wall</div>
                <p className="editorial-list-desc">
                  Rich in waxy <strong>mycolic acids</strong>, rendering it impermeable to standard
                  Gram dyes, resistant to drying and disinfectants, and visibly{' '}
                  <strong>acid-fast</strong> under specialized staining.
                </p>
              </li>
              <li>
                <div className="editorial-list-term">Why the Lungs?</div>
                <p className="editorial-list-desc">
                  As a strict aerobe, <em>M. tuberculosis</em> thrives in high alveolar oxygen
                  tension—especially in the well-ventilated, relatively under-perfused lung apices—and
                  enters directly via inhaled air.
                </p>
              </li>
              <li>
                <div className="editorial-list-term">Infection vs. Active Disease</div>
                <p className="editorial-list-desc">
                  Harboring viable bacilli contained by host immunity (<strong>TB infection</strong>)
                  is distinct from uncontrolled bacterial replication producing tissue destruction and
                  symptoms (<strong>active TB disease</strong>).
                </p>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <MedicalFigure id="MYCOBACTERIUM_TUBERCULOSIS" showPlaceholders={showPlaceholders} />
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <div className="transmission-strip">
            <h3 className="editorial-h3">Airborne Droplet Nuclei Transmission</h3>
            <p className="editorial-p">
              Tuberculosis spreads almost exclusively through the air—not via casual surface
              contact, shared utensils, or shaking hands.
            </p>
            <div className="transmission-steps">
              <div className="step-rule-card">
                <div className="step-rule-num">STEP 01 · AEROSOLIZATION</div>
                <p className="editorial-list-desc">
                  Coughing, sneezing, speaking, or singing by an individual with active pulmonary or
                  laryngeal TB expels microscopic respiratory droplets.
                </p>
              </div>
              <div className="step-rule-card">
                <div className="step-rule-num">STEP 02 · DROPLET NUCLEI</div>
                <p className="editorial-list-desc">
                  Larger droplets evaporate rapidly into tiny <strong>1–5 µm droplet nuclei</strong>{' '}
                  that remain suspended in poorly ventilated indoor air for hours.
                </p>
              </div>
              <div className="step-rule-card">
                <div className="step-rule-num">STEP 03 · ALVEOLAR DEPOSITION</div>
                <p className="editorial-list-desc">
                  When inhaled by a close contact, these small particles bypass upper-airway
                  mucociliary clearance and deposit directly in terminal alveoli.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function NormalPhysiologySection({ showPlaceholders }) {
  return (
    <section
      id="physiology"
      className="pres-section"
      aria-labelledby="physiology-title"
    >
      <div className="pres-inner">
        <SectionHeader
          number="03"
          eyebrow="Normal Physiology"
          title={<span id="physiology-title">Normal Respiratory Physiology</span>}
          lead="Understanding normal ventilation, alveolar-capillary gas diffusion, and innate macrophage defense establishes the baseline needed to appreciate how TB disrupts breathing."
        />

        <div className="split-grid split-grid--45-55">
          <Reveal>
            <ul className="editorial-list">
              <li>
                <div className="editorial-list-term">Conducting &amp; Respiratory Anatomy</div>
                <p className="editorial-list-desc">
                  Air travels through the trachea, primary bronchi, and branching bronchioles into
                  millions of terminal respiratory bronchioles and alveolar sacs.
                </p>
              </li>
              <li>
                <div className="editorial-list-term">Pulmonary Ventilation</div>
                <p className="editorial-list-desc">
                  Diaphragmatic and intercostal contraction lowers intrathoracic pressure, drawing
                  oxygen-rich ambient air into compliant alveoli while exhaling CO₂-rich gas.
                </p>
              </li>
              <li>
                <div className="editorial-list-term">Alveolar-Capillary Membrane</div>
                <p className="editorial-list-desc">
                  Thin Type I pneumocytes, fused basement membranes, and capillary endothelium form a
                  ~0.5 µm barrier engineered for rapid passive gas diffusion, kept open by Type II
                  pneumocyte surfactant.
                </p>
              </li>
              <li>
                <div className="editorial-list-term">O₂ Diffusion &amp; CO₂ Elimination</div>
                <p className="editorial-list-desc">
                  Driven by partial pressure gradients, oxygen diffuses from alveoli into
                  hemoglobin within pulmonary capillaries while carbon dioxide diffuses out into the
                  alveolar space for exhalation.
                </p>
              </li>
              <li>
                <div className="editorial-list-term">Alveolar Macrophage Defense</div>
                <p className="editorial-list-desc">
                  Resident alveolar macrophages patrol the sterile alveolar surface, engulfing
                  inhaled particulates and microbes to preserve both sterility and delicate gas
                  exchange.
                </p>
              </li>
            </ul>
          </Reveal>

          <div className="physiology-stack">
            <Reveal delay={0.08}>
              <MedicalFigure id="RESPIRATORY_SYSTEM" showPlaceholders={showPlaceholders} />
            </Reveal>
            <Reveal delay={0.14}>
              <MedicalFigure id="ALVEOLAR_GAS_EXCHANGE" showPlaceholders={showPlaceholders} />
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.16}>
          <div style={{ marginTop: '2.25rem' }}>
            <MedicalFigure id="ALVEOLI_STRUCTURE" showPlaceholders={showPlaceholders} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
