import React from 'react';
import { Reveal } from './Reveal';

export function SectionHeader({ number, eyebrow, title, lead }) {
  return (
    <Reveal>
      <header className="section-header-grid">
        <div>
          <div className="section-eyebrow">
            <span>{number}</span>
            <span className="section-eyebrow-rule" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>
          <h2 className="section-title">{title}</h2>
        </div>
        {lead && <p className="section-lead">{lead}</p>}
      </header>
    </Reveal>
  );
}
