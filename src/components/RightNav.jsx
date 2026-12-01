import React, { useState } from 'react';
import { ChevronUp, ChevronDown, List } from 'lucide-react';
import { PRESENTATION_SECTIONS } from '../data/presentationData';

export function RightNav({ activeId, progress, onNavigate }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const currentIndex = Math.max(
    0,
    PRESENTATION_SECTIONS.findIndex((s) => s.id === activeId)
  );
  const activeSection = PRESENTATION_SECTIONS[currentIndex];
  const isOnDark = Boolean(activeSection?.dark);

  const handleSelect = (id) => {
    setDrawerOpen(false);
    onNavigate(id);
  };

  return (
    <>
      {/* Desktop Fixed Right-Side Presentation Index */}
      <nav
        className={`right-nav ${isOnDark ? 'right-nav--on-dark' : ''}`}
        aria-label="Presentation sections"
      >
        <ul className="right-nav-list">
          {PRESENTATION_SECTIONS.map((sec) => {
            const isActive = sec.id === activeId;
            return (
              <li key={sec.id}>
                <button
                  type="button"
                  className={`right-nav-btn ${isActive ? 'is-active' : ''}`}
                  onClick={() => onNavigate(sec.id)}
                  aria-current={isActive ? 'location' : undefined}
                >
                  <span className="right-nav-label">{sec.label}</span>
                  <span className="right-nav-num">{sec.num}</span>
                  <span className="right-nav-dot" aria-hidden="true" />
                </button>
              </li>
            );
          })}
        </ul>

        <div className="right-nav-track" aria-hidden="true">
          <div
            className="right-nav-progress"
            style={{ height: `${Math.min(100, Math.max(4, progress * 100))}%` }}
          />
        </div>
      </nav>

      {/* Mobile Compact Bottom Presentation Bar */}
      {drawerOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Jump to presentation section">
          {PRESENTATION_SECTIONS.map((sec) => {
            const isActive = sec.id === activeId;
            return (
              <button
                key={sec.id}
                type="button"
                className={`mobile-drawer-item ${isActive ? 'is-active' : ''}`}
                onClick={() => handleSelect(sec.id)}
              >
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}>
                  {sec.num}
                </span>
                <span>{sec.label}</span>
              </button>
            );
          })}
        </div>
      )}

      <nav className="mobile-nav" aria-label="Mobile section navigation">
        <button
          type="button"
          className="mobile-nav-btn"
          aria-label="Previous section"
          disabled={currentIndex <= 0}
          onClick={() => onNavigate(PRESENTATION_SECTIONS[currentIndex - 1].id)}
        >
          <ChevronUp size={16} />
        </button>

        <button
          type="button"
          className="mobile-nav-select-trigger"
          onClick={() => setDrawerOpen((prev) => !prev)}
          aria-expanded={drawerOpen}
        >
          <List size={14} />
          <span>
            {activeSection?.num} / {PRESENTATION_SECTIONS.length} · {activeSection?.label}
          </span>
        </button>

        <button
          type="button"
          className="mobile-nav-btn"
          aria-label="Next section"
          disabled={currentIndex >= PRESENTATION_SECTIONS.length - 1}
          onClick={() => onNavigate(PRESENTATION_SECTIONS[currentIndex + 1].id)}
        >
          <ChevronDown size={16} />
        </button>
      </nav>
    </>
  );
}
