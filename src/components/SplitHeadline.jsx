import React from 'react';

/**
 * Splits a headline string into overflow-masked word spans so GSAP can
 * animate line-by-line / word-by-word reveals without paid SplitText plugins.
 */
export function SplitHeadline({ text, className = '', as: Tag = 'span', immediate = false }) {
  const words = String(text).split(/\s+/).filter(Boolean);

  return (
    <Tag
      className={className}
      data-split-reveal={immediate ? 'immediate' : 'scroll'}
    >
      {words.map((word, idx) => (
        <React.Fragment key={`${word}-${idx}`}>
          <span className="split-line-mask">
            <span className="split-line-inner">{word}</span>
          </span>
          {idx < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </Tag>
  );
}
