import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Orchestrates GSAP + ScrollTrigger storytelling across all 12 sections:
 * - Split-text reveals
 * - Clip-path image mask & zoom unveils
 * - Scrubbed parallax & scroll-progress transformations
 * - Desktop-only pinned Pathogenesis 4-stage journey
 * - Subtle 3D perspective depth & staggered entrances
 * Respects `prefers-reduced-motion: reduce` automatically via gsap.matchMedia().
 */
export function useGsapPresentation(rootRef) {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // 1. Hero Opening Choreography
        const heroWords = gsap.utils.toArray('#hero [data-split-reveal="immediate"] .split-line-inner');
        const heroTimeline = gsap.timeline({ defaults: { ease: 'power3.out' } });

        heroTimeline
          .from('#hero .hero-labels', { y: 18, opacity: 0, duration: 0.6 })
          .from(
            heroWords,
            { yPercent: 115, opacity: 0, duration: 0.8, stagger: 0.06 },
            '-=0.35'
          )
          .from('#hero .hero-subtitle, #hero .hero-intro', {
            y: 22,
            opacity: 0,
            duration: 0.7,
            stagger: 0.1,
          }, '-=0.45')
          .from('#hero .hero-meta-bar, #hero .scroll-cue', {
            y: 16,
            opacity: 0,
            duration: 0.6,
            stagger: 0.08,
          }, '-=0.4')
          .fromTo(
            '#hero .med-figure-frame',
            { clipPath: 'inset(12% 0% 12% 0%)', opacity: 0.2 },
            { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 1.05, ease: 'power4.out' },
            0.15
          )
          .from(
            '#hero .med-figure-media-inner',
            { scale: 1.1, duration: 1.2, ease: 'power3.out' },
            0.15
          );

        // Hero scrubbed parallax on scroll
        gsap.to('#hero .med-figure-media-inner', {
          yPercent: 10,
          scale: 0.97,
          ease: 'none',
          scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });

        // 2. Scroll-triggered Split-Text Reveals for Section Headlines
        gsap.utils.toArray('[data-split-reveal="scroll"]').forEach((headline) => {
          const words = headline.querySelectorAll('.split-line-inner');
          if (!words.length) return;
          gsap.from(words, {
            yPercent: 110,
            opacity: 0,
            duration: 0.82,
            stagger: 0.04,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headline,
              start: 'top 86%',
              once: true,
            },
          });
        });

        // 3. Clip-Path Image Mask Unveils & Zoom Transitions (non-hero figures)
        gsap.utils.toArray('.pres-section:not(#hero) .med-figure-frame').forEach((frame) => {
          const mode = frame.getAttribute('data-reveal') || 'curtain';
          const inner = frame.querySelector('.med-figure-media-inner');
          const fromClip =
            mode === 'wipe'
              ? 'inset(0% 100% 0% 0%)'
              : mode === 'iris'
                ? 'inset(18% 12% 18% 12%)'
                : 'inset(14% 0% 14% 0%)';

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: frame,
              start: 'top 84%',
              once: true,
            },
          });

          tl.fromTo(
            frame,
            { clipPath: fromClip, opacity: 0.15 },
            { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 0.95, ease: 'power3.out' }
          );

          if (inner) {
            tl.fromTo(
              inner,
              { scale: 1.09 },
              { scale: 1, duration: 1.15, ease: 'power3.out' },
              0
            );
          }
        });

        // 4. Scrubbed Scroll-Progress Image Parallax / Scale
        gsap.utils.toArray('[data-scrub-parallax]').forEach((el) => {
          const inner = el.querySelector('.med-figure-media-inner') || el;
          gsap.fromTo(
            inner,
            { yPercent: -5, scale: 1.04 },
            {
              yPercent: 6,
              scale: 0.98,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.8,
              },
            }
          );
        });

        // 5. Subtle 3D Depth & Perspective Cards
        gsap.utils.toArray('[data-depth-card]').forEach((card) => {
          gsap.from(card, {
            transformPerspective: 1000,
            rotateX: 5,
            y: 34,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              once: true,
            },
          });
        });

        // 6. Staggered Content Groups
        gsap.utils.toArray('[data-stagger-group]').forEach((group) => {
          const items = group.querySelectorAll('[data-stagger-item]');
          if (!items.length) return;
          gsap.from(items, {
            y: 26,
            opacity: 0,
            duration: 0.72,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: group,
              start: 'top 83%',
              once: true,
            },
          });
        });
      }, rootRef);

      return () => ctx.revert();
    });

    // Desktop-only Pinned Pathogenesis Storytelling (min-width: 960px + no reduced motion)
    mm.add('(min-width: 960px) and (prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const pinWrap = document.querySelector('.pathogenesis-pin-wrap');
        const stages = gsap.utils.toArray('.pathogenesis-pin-wrap .stage-node');
        const bar = document.querySelector('.pathogenesis-pin-bar');

        if (!pinWrap || !stages.length) return;

        ScrollTrigger.create({
          trigger: pinWrap,
          start: 'top 14%',
          end: '+=95%',
          pin: true,
          scrub: 0.5,
          onUpdate: (self) => {
            if (bar) {
              gsap.set(bar, { scaleX: self.progress });
            }
            const activeIdx = Math.min(
              stages.length - 1,
              Math.floor(self.progress * stages.length)
            );
            stages.forEach((node, idx) => {
              node.classList.toggle('is-stage-active', idx <= activeIdx);
            });
          },
        });
      }, rootRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [rootRef]);
}
