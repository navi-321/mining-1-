'use client';

import React, { useEffect, useState } from 'react';

export default function PersistentCTABar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling past the hero
      setVisible(window.scrollY > window.innerHeight * 0.7);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className={`persistent-cta ${visible ? 'visible' : ''}`}
      style={{
        background: 'var(--forest-deep)',
        borderTop: '1px solid rgba(107,123,108,0.15)',
        backdropFilter: 'blur(12px)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className="flex-shrink-0 flex items-center justify-center rounded-full"
            style={{ width: '2rem', height: '2rem', background: 'rgba(224,122,95,0.1)' }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 1v6m0 0l-3-3m3 3l3-3M1 10h12" stroke="var(--coral)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div>
            <p className="font-sans" style={{ fontSize: '0.8125rem', color: 'var(--cream)', fontWeight: 500 }}>
              Carbon capture technology package available.
            </p>
            <p className="font-sans" style={{ fontSize: '0.6875rem', color: 'var(--sage)' }}>
              Verified by TÜV Rheinland · ISO 14064-2 certified · Partnership slots Q3–Q4 2026
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => scrollTo('compare')}
            className="btn-ghost text-xs"
          >
            Compare Tech
          </button>
          <button
            onClick={() => scrollTo('offtake')}
            className="btn-coral text-xs"
          >
            Download Package
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 2v6m0 0l-3-3m3 3l3-3M2 10h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}