import React, { useCallback, useEffect, useRef, useState } from 'react';
import { PRESENTATION_SECTIONS } from './data/presentationData';
import { RightNav } from './components/RightNav';
import { useGsapPresentation } from './hooks/useGsapPresentation';
import {
  HeroSection,
  UnderstandingSection,
  NormalPhysiologySection,
} from './sections/Part1IntroAndPhysiology';
import {
  PathogenesisSection,
  LatentVsActiveSection,
  PhysiologyImpactSection,
} from './sections/Part2PathogenesisAndImpact';
import {
  ClinicalSection,
  DiagnosisSection,
} from './sections/Part3ClinicalAndDiagnosis';
import {
  GratitudeSection,
  TreatmentSection,
  PreventionSection,
  ConclusionSection,
} from './sections/Part4TreatmentAndConclusion';

export default function App() {
  const rootRef = useRef(null);
  const [activeId, setActiveId] = useState(PRESENTATION_SECTIONS[0].id);
  const [scrollProgress, setScrollProgress] = useState(0);

  useGsapPresentation(rootRef);

  const navigateToSection = useCallback((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  }, []);

  // Deterministic scroll-position tracking for both overall progress and active section
  useEffect(() => {
    let rafId = 0;

    const updateOnScroll = () => {
      rafId = 0;
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      const ratio = total > 0 ? window.scrollY / total : 0;
      setScrollProgress(Math.min(1, Math.max(0, ratio)));

      const threshold = window.innerHeight * 0.36;
      let current = PRESENTATION_SECTIONS[0].id;

      for (const sec of PRESENTATION_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= threshold) {
          current = sec.id;
        }
      }

      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 24) {
        current = PRESENTATION_SECTIONS[PRESENTATION_SECTIONS.length - 1].id;
      }

      setActiveId(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateOnScroll);
      }
    };

    updateOnScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Classroom clicker / keyboard presentation support (Left/Right or PageUp/PageDown)
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      const idx = PRESENTATION_SECTIONS.findIndex((s) => s.id === activeId);
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        if (idx < PRESENTATION_SECTIONS.length - 1) {
          e.preventDefault();
          navigateToSection(PRESENTATION_SECTIONS[idx + 1].id);
        }
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        if (idx > 0) {
          e.preventDefault();
          navigateToSection(PRESENTATION_SECTIONS[idx - 1].id);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeId, navigateToSection]);

  return (
    <div ref={rootRef}>
      <a href="#hero" className="skip-link">
        Skip to presentation content
      </a>

      <div className="pres-topbar">
        <a
          href="#hero"
          className="pres-brand-pill"
          onClick={(e) => {
            e.preventDefault();
            navigateToSection('hero');
          }}
        >
          <span className="pres-brand-dot" aria-hidden="true" />
          <span>TB AWARE</span>
        </a>
      </div>

      <RightNav
        activeId={activeId}
        progress={scrollProgress}
        onNavigate={navigateToSection}
      />

      <main className="presentation-main">
        <HeroSection onNavigate={navigateToSection} />
        <GratitudeSection />
        <UnderstandingSection />
        <NormalPhysiologySection />
        <PathogenesisSection />
        <LatentVsActiveSection />
        <PhysiologyImpactSection />
        <ClinicalSection />
        <DiagnosisSection />
        <TreatmentSection />
        <PreventionSection />
        <ConclusionSection />
      </main>
    </div>
  );
}
