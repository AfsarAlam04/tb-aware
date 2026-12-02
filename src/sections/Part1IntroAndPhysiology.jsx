import React from 'react';
import { ArrowDown } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { MedicalFigure } from '../components/MedicalFigure';
import { SplitHeadline } from '../components/SplitHeadline';

export function HeroSection({ onNavigate }) {
  return (
    <section id="hero" className="pres-section hero-section" aria-label="Introduction">
      <div className="pres-inner hero-grid">
        <div>
          <div className="hero-labels">
            <span className="mono-tag mono-tag--crimson">NORMAL PHYSIOLOGY</span>
            <span className="mono-tag">MEDICAL PRESENTATION</span>
          </div>

          <h1 className="hero-title">
            <SplitHeadline text="TUBERCULOSIS" immediate />
          </h1>

          <p className="hero-subtitle">
            Understanding the Disease, Its Pathophysiology, Diagnosis &amp; Prevention.
          </p>

          <p className="hero-intro">
            Tuberculosis is an infectious disease caused by{' '}
            <em>Mycobacterium tuberculosis</em>, primarily affecting the lungs and closely
            intertwined with human respiratory physiology and cell-mediated immunity.
          </p>

          <div className="hero-meta-bar">
            <div>
              <span className="hero-meta-label">Group Number</span>
              <span className="hero-meta-value">Group 32</span>
            </div>
            <div>
              <span className="hero-meta-label">Semester</span>
              <span className="hero-meta-value">Semester 1</span>
            </div>
            <div>
              <span className="hero-meta-label">Group Leader</span>
              <span className="hero-meta-value">Tanzil Rizwan</span>
            </div>
            <div>
              <span className="hero-meta-label">Subject</span>
              <span className="hero-meta-value">Normal Physiology</span>
            </div>
            <div>
              <span className="hero-meta-label">Navigation</span>
              <span className="hero-meta-value">Scroll or use ← → / PgDn</span>
            </div>
          </div>

          <button
            type="button"
            className="scroll-cue"
            onClick={() => onNavigate('gratitude')}
          >
            <span>Begin Presentation</span>
            <ArrowDown size={15} aria-hidden="true" />
          </button>
        </div>

        <div>
          <MedicalFigure id="HERO_LUNGS" reveal="iris" />
        </div>
      </div>
    </section>
  );
}

export function UnderstandingSection() {
  return (
    <section
      id="understanding"
      className="pres-section"
      aria-labelledby="understanding-title"
    >
      <div className="pres-inner">
        <SectionHeader
          number="03"
          eyebrow="Etiology & Transmission"
          title="Understanding Tuberculosis"
          titleId="understanding-title"
          lead="A look at the bacterium behind TB and why the lungs are its main target."
        />

        <div className="split-grid split-grid--55-45">
          <ul className="editorial-list" data-stagger-group>
            <li data-stagger-item>
              <div className="editorial-list-term">Causative Organism</div>
              <p className="editorial-list-desc">
                <strong>Mycobacterium tuberculosis</strong> is a slow-growing, rod-shaped bacterium
                that needs oxygen to survive (strict aerobe).
              </p>
            </li>
            <li data-stagger-item>
              <div className="editorial-list-term">Waxy Cell Wall</div>
              <p className="editorial-list-desc">
                Its thick <strong>mycolic acid</strong> coat protects it from drying out and makes
                it <strong>acid-fast</strong> under special lab stains.
              </p>
            </li>
            <li data-stagger-item>
              <div className="editorial-list-term">Why the Lungs?</div>
              <p className="editorial-list-desc">
                The upper lungs are rich in oxygen and receive bacteria directly through inhaled air.
              </p>
            </li>
            <li data-stagger-item>
              <div className="editorial-list-term">Infection vs. Active Disease</div>
              <p className="editorial-list-desc">
                <strong>TB infection</strong> means the immune system keeps the bacteria in check;{' '}
                <strong>active TB</strong> means they multiply and damage lung tissue.
              </p>
            </li>
          </ul>

          <MedicalFigure id="MYCOBACTERIUM_TUBERCULOSIS" reveal="wipe" scrubParallax />
        </div>

        <div className="transmission-strip">
          <h3 className="editorial-h3">Airborne Spread</h3>
          <p className="editorial-p">
            TB spreads through the air—not by touching surfaces, sharing utensils, or shaking hands.
          </p>
          <div className="transmission-steps" data-stagger-group>
            <div className="step-rule-card" data-stagger-item>
              <div className="step-rule-num">01 · COUGH OR SNEEZE</div>
              <p className="editorial-list-desc">
                Someone with active lung TB releases tiny droplets when coughing, sneezing, or speaking.
              </p>
            </div>
            <div className="step-rule-card" data-stagger-item>
              <div className="step-rule-num">02 · AIRBORNE DROPLETS</div>
              <p className="editorial-list-desc">
                Microscopic <strong>1–5 µm droplet nuclei</strong> stay floating in poorly ventilated air.
              </p>
            </div>
            <div className="step-rule-card" data-stagger-item>
              <div className="step-rule-num">03 · INHALATION</div>
              <p className="editorial-list-desc">
                Inhaled particles travel past airway mucus and settle deep in the alveoli.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function NormalPhysiologySection() {
  return (
    <section
      id="physiology"
      className="pres-section pres-section--alt"
      aria-labelledby="physiology-title"
    >
      <div className="pres-inner">
        <SectionHeader
          number="04"
          eyebrow="Normal Physiology"
          title="Normal Respiratory Physiology"
          titleId="physiology-title"
          lead="How healthy lungs move air, exchange oxygen and carbon dioxide, and defend against inhaled germs."
        />

        <div className="split-grid split-grid--45-55">
          <ul className="editorial-list" data-stagger-group>
            <li data-stagger-item>
              <div className="editorial-list-term">Airway Path</div>
              <p className="editorial-list-desc">
                Air passes through the trachea, bronchi, and bronchioles into millions of tiny air
                sacs called <strong>alveoli</strong>.
              </p>
            </li>
            <li data-stagger-item>
              <div className="editorial-list-term">Breathing (Ventilation)</div>
              <p className="editorial-list-desc">
                The diaphragm contracts to lower chest pressure, pulling fresh O₂-rich air in and
                pushing CO₂ out.
              </p>
            </li>
            <li data-stagger-item>
              <div className="editorial-list-term">Alveolar-Capillary Membrane</div>
              <p className="editorial-list-desc">
                A super-thin (~0.5 µm) wall separates air from blood, while surfactant keeps alveoli
                open.
              </p>
            </li>
            <li data-stagger-item>
              <div className="editorial-list-term">Gas Exchange</div>
              <p className="editorial-list-desc">
                By simple diffusion, <strong>O₂</strong> enters blood hemoglobin and{' '}
                <strong>CO₂</strong> leaves into the alveoli to be exhaled.
              </p>
            </li>
            <li data-stagger-item>
              <div className="editorial-list-term">Alveolar Macrophages</div>
              <p className="editorial-list-desc">
                Resident immune cells patrol the alveoli, engulfing and clearing inhaled dust and
                bacteria.
              </p>
            </li>
          </ul>

          <div className="physiology-stack">
            <MedicalFigure id="RESPIRATORY_SYSTEM" reveal="curtain" scrubParallax />
            <MedicalFigure id="ALVEOLAR_GAS_EXCHANGE" reveal="wipe" />
          </div>
        </div>

        <div style={{ marginTop: '2.25rem' }}>
          <MedicalFigure id="ALVEOLI_STRUCTURE" reveal="iris" scrubParallax />
        </div>
      </div>
    </section>
  );
}
