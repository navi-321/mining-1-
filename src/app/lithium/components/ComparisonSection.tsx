'use client';

import React, { useState, useEffect, useRef } from 'react';

type Dimension = {
  label: string;
  unit: string;
  lithium: string;
  brineAvg: string;
  hardRock: string;
  note: string;
  lithiumBetter: boolean;
};

const dimensions: Dimension[] = [
  {
    label: 'Capture Efficiency',
    unit: '%',
    lithium: '95%',
    brineAvg: '85–90%',
    hardRock: '75–85%',
    note: 'Single-pass removal rate at design conditions',
    lithiumBetter: true,
  },
  {
    label: 'Energy Consumption',
    unit: 'MWh / tCO₂',
    lithium: '0.85',
    brineAvg: '1.2–1.6',
    hardRock: '2.0–2.5',
    note: 'Includes compression to 150 bar',
    lithiumBetter: true,
  },
  {
    label: 'Lifecycle Emissions',
    unit: 't CO₂ / t captured',
    lithium: '0.12',
    brineAvg: '0.35–0.55',
    hardRock: '0.45–0.65',
    note: 'Cradle-to-gate carbon footprint',
    lithiumBetter: true,
  },
  {
    label: 'Purity Output',
    unit: '% CO₂',
    lithium: '99.9%',
    brineAvg: '95–98%',
    hardRock: '90–95%',
    note: 'Pipeline/food-grade specification',
    lithiumBetter: true,
  },
  {
    label: 'Modular Capacity',
    unit: 'tCO₂/year per unit',
    lithium: '5,000',
    brineAvg: '1,000–2,500',
    hardRock: '500–1,500',
    note: 'Standardized containerized system',
    lithiumBetter: true,
  },
  {
    label: 'CAPEX per tonne',
    unit: 'USD / tCO₂ annual',
    lithium: '$450',
    brineAvg: '$600–$900',
    hardRock: '$800–$1,200',
    note: 'Installed equipment cost FY 2026',
    lithiumBetter: true,
  },
];

export default function ComparisonSection() {
  const [activeTab, setActiveTab] = useState<'brine' | 'hardrock'>('brine');
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elements = sectionRef.current?.querySelectorAll('.reveal, .stagger-children');
    if (!elements) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('revealed'); });
      },
      { threshold: 0.08 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="compare"
      ref={sectionRef}
      style={{ background: 'var(--forest)', padding: 'clamp(4rem, 8vw, 8rem) clamp(1.5rem, 4vw, 4rem)' }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 reveal">
          <span className="section-rule" />
          <span
            className="font-sans block mb-3"
            style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--coral)' }}
          >
            Technology Comparison
          </span>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2
              className="font-display"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', fontWeight: 600, color: 'var(--cream)', lineHeight: 1.05, letterSpacing: '-0.02em' }}
            >
              Benchmark our systems.<br />
              <span style={{ fontStyle: 'italic', fontWeight: 400 }}>The data speaks clearly.</span>
            </h2>
            {/* Tab switcher */}
            <div
              className="flex items-center gap-0 rounded-sm overflow-hidden"
              style={{ border: '1px solid rgba(107,123,108,0.2)', alignSelf: 'flex-end' }}
            >
              <button
                onClick={() => setActiveTab('brine')}
                className="font-sans px-5 py-2.5 text-xs font-600 uppercase tracking-wider transition-all duration-200"
                style={{
                  letterSpacing: '0.1em',
                  background: activeTab === 'brine' ? 'rgba(224,122,95,0.12)' : 'transparent',
                  color: activeTab === 'brine' ? 'var(--coral)' : 'var(--sage)',
                  borderRight: '1px solid rgba(107,123,108,0.2)',
                }}
              >
                vs. Amine Avg
              </button>
              <button
                onClick={() => setActiveTab('hardrock')}
                className="font-sans px-5 py-2.5 text-xs font-600 uppercase tracking-wider transition-all duration-200"
                style={{
                  letterSpacing: '0.1em',
                  background: activeTab === 'hardrock' ? 'rgba(224,122,95,0.12)' : 'transparent',
                  color: activeTab === 'hardrock' ? 'var(--coral)' : 'var(--sage)',
                }}
              >
                vs. Calcium Looping
              </button>
            </div>
          </div>
        </div>

        {/* Table */}
        <div
          className="reveal rounded-sm overflow-hidden"
          style={{ border: '1px solid rgba(107,123,108,0.15)' }}
        >
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead>
                <tr style={{ background: 'rgba(10,21,16,0.8)' }}>
                  <th style={{ width: '28%' }}>Dimension</th>
                  <th style={{ color: 'var(--coral)', fontWeight: 700 }}>
                    CarbonWorks Systems
                  </th>
                  <th>
                    {activeTab === 'brine' ? 'Amine Scrubbing Avg' : 'Calcium Looping'}
                  </th>
                  <th className="hidden lg:table-cell">Note</th>
                </tr>
              </thead>
              <tbody>
                {dimensions.map((d, i) => (
                  <tr
                    key={i}
                    style={{
                      background: i % 2 === 0 ? 'rgba(245,241,235,0.015)' : 'transparent',
                    }}
                  >
                    <td>
                      <span className="font-sans font-500" style={{ color: 'var(--cream)', fontSize: '0.9375rem' }}>
                        {d.label}
                      </span>
                      <span className="font-sans block" style={{ fontSize: '0.6875rem', color: 'var(--sage)', marginTop: '0.125rem' }}>
                        {d.unit}
                      </span>
                    </td>
                    <td className="lithium-col">
                      <span
                        className="font-display"
                        style={{ fontSize: '1.25rem', color: 'var(--coral)', fontWeight: 600 }}
                      >
                        {d.lithium}
                      </span>
                      {d.lithiumBetter && (
                        <span
                          className="font-sans ml-2 inline-flex items-center gap-1"
                          style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--coral)', verticalAlign: 'middle' }}
                        >
                          <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                            <path d="M4 6V2M2 4l2-2 2 2" stroke="var(--coral)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                          Best
                        </span>
                      )}
                    </td>
                    <td className="industry-col">
                      <span style={{ fontSize: '0.9375rem', color: 'var(--sage-light)' }}>
                        {activeTab === 'brine' ? d.brineAvg : d.hardRock}
                      </span>
                    </td>
                    <td className="hidden lg:table-cell">
                      <span style={{ fontSize: '0.75rem', color: 'var(--sage)', fontStyle: 'italic' }}>
                        {d.note}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Source footnote */}
        <p
          className="font-sans mt-4 reveal"
          style={{ fontSize: '0.6875rem', color: 'var(--sage-dark)', lineHeight: 1.5 }}
        >
          Sources: TÜV Rheinland Q1 2026 certification, DNV ISO 14064-2 verification Q1 2026, IEA CCUS Report 2025, Global CCS Institute FY 2025. Peer benchmarks based on operational amine scrubbing and calcium looping facilities.
        </p>
      </div>
    </section>
  );
}