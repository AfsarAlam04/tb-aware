import React from 'react';
import { SplitHeadline } from './SplitHeadline';

export function SectionHeader({ number, eyebrow, title, titleId, lead }) {
  return (
    <header className="section-header-grid">
      <div>
        <div className="section-eyebrow">
          <span>{number}</span>
          <span className="section-eyebrow-rule" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
        <h2 id={titleId} className="section-title">
          {typeof title === 'string' ? <SplitHeadline text={title} /> : title}
        </h2>
      </div>
      {lead && <p className="section-lead">{lead}</p>}
    </header>
  );
}
