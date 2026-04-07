'use client';

import React, { useState, useRef, useEffect } from 'react';

export default function OfftakeSection() {
  const [email, setEmail] = useState('');
  const [volume, setVolume] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elements = sectionRef.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    if (!elements) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('revealed'); });
      },
      { threshold: 0.1 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !volume) return;
    setLoading(true);
    // Mock submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  const dataSheetContents = [
    'Full technology specification sheet (energy balance & mass flow)',
    'Carbon capture efficiency report — TÜV Rheinland Q1 2026',
    'ISO 14064-2 GHG verification certificate — DNV Q1 2026',
    'Logistics & storage options: Pipeline, shipping, geological sequestration',
    '2027–2030 offtake availability by quarter',
    'Blockchain traceability protocol documentation',
    'Project finance and carbon credit monetization structure',
  ];

  return (
    <section
      id="offtake"
      ref={sectionRef}
      className="split-section noise-overlay relative"
      style={{ minHeight: '700px' }}
    >
      {/* Left — what's in the data sheet */}
      <div
        className="data-panel reveal-left"
        style={{
          background: 'var(--forest-deep)',
          borderLeft: 'none',
          borderRight: '1px solid rgba(107,123,108,0.15)',
          padding: 'clamp(3rem, 5vw, 5rem) clamp(2rem, 4vw, 4.5rem)',
        }}
      >
        <span className="section-rule" />
        <span
          className="font-sans block mb-3"
          style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--coral)' }}
        >
          Partnership Package
        </span>
        <h2
          className="font-display mb-4"
          style={{ fontSize: 'clamp(1.75rem, 3vw, 2.75rem)', fontWeight: 600, color: 'var(--cream)', lineHeight: 1.1, letterSpacing: '-0.02em' }}
        >
          Everything your sustainability<br />
          <span style={{ fontStyle: 'italic', fontWeight: 400 }}>team needs to decide.</span>
        </h2>
        <p
          className="font-sans mb-10"
          style={{ fontSize: '0.9375rem', color: 'var(--sage-light)', lineHeight: 1.65, fontWeight: 300 }}
        >
          The Technology Data Package consolidates technical specifications, certifications, and offtake terms into one comprehensive document. Procurement-ready from day one.
        </p>

        <ul className="space-y-3">
          {dataSheetContents.map((item, i) => (
            <li key={i} className="flex items-start gap-3">
              <span
                className="flex-shrink-0 flex items-center justify-center rounded-full mt-0.5"
                style={{
                  width: '1.25rem',
                  height: '1.25rem',
                  background: 'rgba(224,122,95,0.12)',
                  border: '1px solid rgba(224,122,95,0.25)',
                }}
              >
                <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                  <path d="M1.5 4l2 2 3-3" stroke="var(--coral)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <span className="font-sans" style={{ fontSize: '0.875rem', color: 'var(--sage-light)', lineHeight: 1.5 }}>
                {item}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-10 pt-8" style={{ borderTop: '1px solid rgba(107,123,108,0.12)' }}>
          <div className="flex flex-wrap gap-3">
            <span className="audit-badge">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M5 1l1.2 2.5L9 4l-2 1.9.5 2.6L5 7.2l-2.5 1.3.5-2.6L1 4l2.8-.5z" stroke="var(--coral)" strokeWidth="0.8" fill="none"/>
              </svg>
              TÜV Rheinland Certified
            </span>
            <span className="audit-badge">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M5 1l1.2 2.5L9 4l-2 1.9.5 2.6L5 7.2l-2.5 1.3.5-2.6L1 4l2.8-.5z" stroke="var(--coral)" strokeWidth="0.8" fill="none"/>
              </svg>
              ISO 14064-2
            </span>
          </div>
        </div>
      </div>

      {/* Right — form gate */}
      <div
        className="data-panel reveal-right"
        style={{
          background: 'var(--forest)',
          borderLeft: 'none',
          padding: 'clamp(3rem, 5vw, 5rem) clamp(2rem, 4vw, 4.5rem)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        {!submitted ? (
          <>
            <h3
              className="font-display mb-2"
              style={{ fontSize: 'clamp(1.25rem, 2.5vw, 1.875rem)', fontWeight: 600, color: 'var(--cream)', lineHeight: 1.1 }}
            >
              Download the Technology Package
            </h3>
            <p
              className="font-sans mb-8"
              style={{ fontSize: '0.875rem', color: 'var(--sage-light)', lineHeight: 1.6, fontWeight: 300 }}
            >
              Sent immediately to your corporate inbox. Two fields. No sales call required.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label
                  className="font-sans block mb-2"
                  style={{ fontSize: '0.6875rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--sage)' }}
                >
                  Corporate Email
                </label>
                <input
                  type="email"
                  required
                  placeholder="procurement@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-input"
                />
              </div>

              <div>
                <label
                  className="font-sans block mb-2"
                  style={{ fontSize: '0.6875rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--sage)' }}
                >
                  Annual Volume Requirement (tonnes CO₂)
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 10,000 – 50,000 t/year"
                  value={volume}
                  onChange={(e) => setVolume(e.target.value)}
                  className="form-input"
                />
              </div>

              <button
                type="submit"
                className="btn-coral mt-2 justify-center"
                style={{ opacity: loading ? 0.7 : 1, transition: 'opacity 0.2s' }}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <svg className="animate-spin" width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5" strokeDasharray="20" strokeDashoffset="10"/>
                    </svg>
                    Sending…
                  </>
                ) : (
                  <>
                    Download Tech Package
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M6 2v6M3 6l3 3 3-3M2 10h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </>
                )}
              </button>

              <p
                className="font-sans mt-2"
                style={{ fontSize: '0.6875rem', color: 'var(--sage-dark)', lineHeight: 1.5 }}
              >
                Your data is held under our Privacy Policy and never shared with third parties. Unsubscribe at any time.
              </p>
            </form>

            {/* Capacity indicator */}
            <div
              className="mt-8 p-5 rounded-sm"
              style={{ border: '1px solid rgba(107,123,108,0.15)', background: 'rgba(245,241,235,0.02)' }}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-sans" style={{ fontSize: '0.6875rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--sage)' }}>
                  2027 Partnership Availability
                </span>
                <span className="font-sans" style={{ fontSize: '0.75rem', color: 'var(--coral)', fontWeight: 600 }}>
                  45,000 t remaining
                </span>
              </div>
              <div className="rounded-full overflow-hidden" style={{ height: '4px', background: 'rgba(107,123,108,0.2)' }}>
                <div
                  className="h-full rounded-full"
                  style={{ width: '55%', background: 'linear-gradient(to right, var(--coral), var(--coral-light))' }}
                />
              </div>
              <div className="flex justify-between mt-2">
                <span className="font-sans" style={{ fontSize: '0.6875rem', color: 'var(--sage-dark)' }}>55% contracted</span>
                <span className="font-sans" style={{ fontSize: '0.6875rem', color: 'var(--sage)' }}>100,000 t annual capacity</span>
              </div>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-start gap-6">
            <div
              className="flex items-center justify-center rounded-full"
              style={{ width: '4rem', height: '4rem', background: 'rgba(224,122,95,0.12)', border: '1px solid rgba(224,122,95,0.3)' }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M5 13l4 4L19 7" stroke="var(--coral)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div>
              <h3
                className="font-display mb-2"
                style={{ fontSize: '1.75rem', fontWeight: 600, color: 'var(--cream)', lineHeight: 1.1 }}
              >
                Technology Package Sent.
              </h3>
              <p
                className="font-sans"
                style={{ fontSize: '0.9375rem', color: 'var(--sage-light)', lineHeight: 1.65, fontWeight: 300 }}
              >
                Check your inbox at <span style={{ color: 'var(--coral)' }}>{email}</span>. Our partnerships team will follow up within 24 hours regarding your {volume} annual carbon removal requirement.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 mt-2">
              <button
                className="btn-coral"
                onClick={() => document.getElementById('compare')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Review Technology Comparison
              </button>
              <button
                className="btn-ghost"
                onClick={() => document.getElementById('process')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Revisit Capture Process
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}