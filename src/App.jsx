import React, { useCallback, useEffect, useState } from 'react';
import { PRESENTATION_SECTIONS } from './data/presentationData';
import { RightNav } from './components/RightNav';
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
  TreatmentSection,
  PreventionSection,
  GratitudeSection,
  ConclusionSection,
} from './sections/Part4TreatmentAndConclusion';

export default function App() {
  const [activeId, setActiveId] = useState(PRESENTATION_SECTIONS[0].id);
  const [scrollProgress, setScrollProgress] = useState(0);

  const navigateToSection = useCallback((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  }, []);

  // Track overall scroll progress and active presentation section
  useEffect(() => {
    const updateScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      const ratio = total > 0 ? window.scrollY / total : 0;
      setScrollProgress(Math.min(1, Math.max(0, ratio)));
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll);
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    PRESENTATION_SECTIONS.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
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
    <>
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
        <UnderstandingSection />
        <NormalPhysiologySection />
        <PathogenesisSection />
        <LatentVsActiveSection />
        <PhysiologyImpactSection />
        <ClinicalSection />
        <DiagnosisSection />
        <TreatmentSection />
        <PreventionSection />
        <GratitudeSection />
        <ConclusionSection />
      </main>
    </>
  );
}
