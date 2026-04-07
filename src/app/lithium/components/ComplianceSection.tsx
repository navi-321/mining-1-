'use client';

import React, { useEffect, useRef } from 'react';

const waterMetrics = [
  { value: '0.85 MWh', label: 'Energy per tCO₂', sub: 'Amine scrubbing baseline: 1.4 MWh', good: true },
  { value: '94%', label: 'Waste Heat Utilization', sub: 'Low-grade thermal energy recovery', good: true },
  { value: 'Zero', label: 'Process Water Consumed', sub: 'Closed-loop cooling system', good: true },
];

const carbonMetrics = [
  { value: '0.12 t', label: 'CO₂ emitted / tCO₂ captured', sub: 'Our system lifecycle emissions', good: true },
  { value: '0.45 t', label: 'Amine Scrubbing Average', sub: 'MEA solvent-based capture', good: false },
  { value: '0.38 t', label: 'Calcium Looping', sub: 'Solid sorbent alternative', good: false },
];

const audits = [
  { body: 'TÜV Rheinland', scope: 'Carbon Capture Efficiency', date: 'Q1 2026', cert: 'TUV-CC-2026-0156' },
  { body: 'DNV', scope: 'ISO 14064-2 GHG Verification', date: 'Q1 2026', cert: 'DNV-GHG-2026-289' },
  { body: 'Bureau Veritas', scope: 'Lifecycle Carbon Audit', date: 'Q4 2025', cert: 'BV-LCA-2025-892' },
  { body: 'SGS Group', scope: 'Renewable Energy Standard', date: 'Q3 2025', cert: 'SGS-RES-2025-067' },
];

export default function ComplianceSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elements = sectionRef?.current?.querySelectorAll('.reveal, .stagger-children');
    if (!elements) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('revealed'); });
      },
      { threshold: 0.1 }
    );
    elements?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  return (
    <section
      id="compliance"
      ref={sectionRef}
      className="noise-overlay relative"
      style={{ background: 'var(--forest-deep)', padding: 'clamp(4rem, 8vw, 8rem) clamp(1.5rem, 4vw, 4rem)' }}
    >
      {/* Glow blobs */}
      <div
        className="absolute pointer-events-none"
        style={{ top: '10%', left: '-5%', width: '500px', height: '500px', background: 'rgba(16,43,32,0.8)', borderRadius: '50%', filter: 'blur(120px)' }}
      />
      <div
        className="absolute pointer-events-none"
        style={{ bottom: '10%', right: '-5%', width: '400px', height: '400px', background: 'rgba(224,122,95,0.05)', borderRadius: '50%', filter: 'blur(100px)' }}
      />
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-16 reveal">
          <span className="section-rule" />
          <span
            className="font-sans block mb-3"
            style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--coral)' }}
          >
            Environmental Performance
          </span>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2
              className="font-display"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', fontWeight: 600, color: 'var(--cream)', lineHeight: 1.05, letterSpacing: '-0.02em' }}
            >
              The data sustainability<br />
              <span style={{ fontStyle: 'italic', fontWeight: 400 }}>teams actually need.</span>
            </h2>
            <p
              className="font-sans max-w-md"
              style={{ fontSize: '0.9375rem', color: 'var(--sage-light)', lineHeight: 1.65, fontWeight: 300 }}
            >
              Every metric below is independently verified under ISO 14064-2. No modeled estimates. Audited actuals from FY 2025–26 operations.
            </p>
          </div>
        </div>

        {/* Two columns: Water + Carbon */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Water */}
          <div
            className="stagger-children rounded-sm p-8"
            style={{ border: '1px solid rgba(107,123,108,0.15)', background: 'rgba(245,241,235,0.02)' }}
          >
            <h3
              className="font-sans mb-6"
              style={{ fontSize: '0.6875rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--sage)' }}
            >
              Resource Efficiency
            </h3>
            {waterMetrics?.map((m, i) => (
              <div
                key={i}
                className="flex items-center justify-between py-4"
                style={{ borderBottom: i < waterMetrics?.length - 1 ? '1px solid rgba(107,123,108,0.1)' : 'none' }}
              >
                <div>
                  <span
                    className="font-display block"
                    style={{ fontSize: '1.75rem', fontWeight: 600, color: m?.good ? 'var(--coral)' : 'var(--sage)', lineHeight: 1 }}
                  >
                    {m?.value}
                  </span>
                  <span className="font-sans block mt-1" style={{ fontSize: '0.8125rem', color: 'var(--cream)', fontWeight: 500 }}>
                    {m?.label}
                  </span>
                  <span className="font-sans block mt-0.5" style={{ fontSize: '0.75rem', color: 'var(--sage-light)' }}>
                    {m?.sub}
                  </span>
                </div>
                {m?.good && (
                  <div
                    className="flex items-center justify-center rounded-full"
                    style={{ width: '2rem', height: '2rem', background: 'rgba(224,122,95,0.12)', border: '1px solid rgba(224,122,95,0.3)' }}
                  >
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M2 6l3 3 5-5" stroke="var(--coral)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Carbon */}
          <div
            className="stagger-children rounded-sm p-8"
            style={{ border: '1px solid rgba(107,123,108,0.15)', background: 'rgba(245,241,235,0.02)' }}
          >
            <h3
              className="font-sans mb-6"
              style={{ fontSize: '0.6875rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--sage)' }}
            >
              Lifecycle Emissions (t CO₂ / t CO₂ captured)
            </h3>
            {carbonMetrics?.map((m, i) => (
              <div
                key={i}
                className="flex items-center justify-between py-4"
                style={{ borderBottom: i < carbonMetrics?.length - 1 ? '1px solid rgba(107,123,108,0.1)' : 'none' }}
              >
                <div>
                  <span
                    className="font-display block"
                    style={{ fontSize: '1.75rem', fontWeight: 600, color: m?.good ? 'var(--coral)' : 'var(--sage-dark)', lineHeight: 1 }}
                  >
                    {m?.value}
                  </span>
                  <span className="font-sans block mt-1" style={{ fontSize: '0.8125rem', color: m?.good ? 'var(--cream)' : 'var(--sage)', fontWeight: m?.good ? 500 : 400 }}>
                    {m?.label}
                  </span>
                  <span className="font-sans block mt-0.5" style={{ fontSize: '0.75rem', color: 'var(--sage-light)' }}>
                    {m?.sub}
                  </span>
                </div>
                {!m?.good && (
                  <span
                    className="font-sans"
                    style={{ fontSize: '0.6875rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--sage-dark)' }}
                  >
                    Peer avg
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Audit badges */}
        <div className="reveal">
          <h3
            className="font-sans mb-6"
            style={{ fontSize: '0.6875rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--sage)' }}
          >
            Third-Party Certifications
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {audits?.map((a, i) => (
              <div
                key={i}
                className="rounded-sm p-5"
                style={{
                  border: '1px solid rgba(224,122,95,0.2)',
                  background: 'rgba(224,122,95,0.03)',
                }}
              >
                <span
                  className="font-sans block mb-1"
                  style={{ fontSize: '0.6875rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--coral)' }}
                >
                  {a?.body}
                </span>
                <span
                  className="font-sans block mb-3"
                  style={{ fontSize: '0.8125rem', color: 'var(--cream)', fontWeight: 500, lineHeight: 1.4 }}
                >
                  {a?.scope}
                </span>
                <div className="flex items-center justify-between">
                  <span className="font-sans" style={{ fontSize: '0.6875rem', color: 'var(--sage-light)' }}>{a?.date}</span>
                  <span
                    className="font-sans"
                    style={{ fontSize: '0.6rem', fontFamily: 'monospace', color: 'var(--sage-dark)', letterSpacing: '0.05em' }}
                  >
                    {a?.cert}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}