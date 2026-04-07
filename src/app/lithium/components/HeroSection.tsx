'use client';

import React from 'react';
import AppImage from '@/components/ui/AppImage';

const metrics = [
{
  value: '95%',
  unit: 'Capture Efficiency',
  label: 'CO₂ separation rate verified under ISO 14064-2 protocols for industrial flue gas',
  highlight: true
},
{
  value: '50,000',
  unit: 'Tonnes Annual Capacity',
  label: 'Modular system design with horizontal scaling — each unit captures 5,000 tCO₂/year',
  highlight: false
},
{
  value: '0.85',
  unit: 'MWh / tCO₂',
  label: 'Energy consumption per tonne captured — 40% below amine scrubbing baseline',
  highlight: false
},
{
  value: '−78%',
  unit: 'vs. Legacy Amine',
  label: 'Lower operational emissions intensity with solid sorbent technology versus MEA solvent',
  highlight: false
}];


export default function HeroSection() {
  return (
    <section
      id="hero"
      className="split-section min-h-screen"
      style={{ paddingTop: '0' }}>
      
      {/* Left — Industrial facility photograph */}
      <div className="relative w-full h-full" style={{ minHeight: '100vh' }}>
        <AppImage
          src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1920&q=80"
          alt="Industrial carbon capture facility"
          fill
          className="object-cover"
          priority
        />
        
        {/* Dark overlay gradient */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, rgba(10,21,16,0.65) 0%, rgba(10,21,16,0.35) 50%, rgba(10,21,16,0.5) 100%)'
          }} />
        
        {/* Bottom fade into nav */}
        <div
          className="absolute bottom-0 left-0 right-0 h-40"
          style={{
            background: 'linear-gradient(to top, var(--forest-deep), transparent)'
          }} />
        

        {/* Overlay text — bottom left */}
        <div className="absolute bottom-16 left-10 right-10">
          <span
            className="font-sans block mb-3"
            style={{
              fontSize: '0.6rem',
              fontWeight: 700,
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: 'var(--coral)'
            }}>
            
            Rotterdam Facility, Netherlands — 51°N
          </span>
          <h1
            className="font-display"
            style={{
              fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
              lineHeight: 0.92,
              fontWeight: 600,
              color: 'var(--cream)',
              letterSpacing: '-0.02em'
            }}>
            
            Capturing Carbon.<br />
            <span style={{ fontStyle: 'italic', fontWeight: 400, color: 'var(--cream-dim)' }}>
              Reversing Emissions.
            </span>
          </h1>
          <p
            className="font-sans mt-4 max-w-sm"
            style={{
              fontSize: '0.875rem',
              lineHeight: 1.6,
              color: 'rgba(245,241,235,0.65)',
              fontWeight: 300
            }}>
            
            Solid sorbent direct air capture and point-source removal systems. Delivering high-purity CO₂ for utilization and permanent geological storage.
          </p>
        </div>
      </div>
      {/* Right — Metrics wall */}
      <div
        className="relative flex flex-col justify-center noise-overlay"
        style={{
          background: 'var(--forest)',
          minHeight: '100vh',
          padding: 'clamp(2rem, 4vw, 5rem) clamp(2rem, 4vw, 4.5rem)',
          paddingTop: '7rem'
        }}>
        
        {/* Ambient glow */}
        <div
          className="absolute pointer-events-none"
          style={{
            top: '20%',
            right: '-10%',
            width: '400px',
            height: '400px',
            background: 'rgba(224, 122, 95, 0.06)',
            borderRadius: '50%',
            filter: 'blur(100px)'
          }} />
        

        {/* Section label */}
        <div className="mb-10">
          <span className="section-rule" />
          <span
            className="font-sans block"
            style={{
              fontSize: '0.6rem',
              fontWeight: 700,
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: 'var(--sage)'
            }}>
            
            Performance Metrics — FY 2026
          </span>
        </div>

        {/* Metrics stack */}
        <div className="relative z-10 flex flex-col gap-0">
          {metrics?.map((m, i) =>
          <div
            key={i}
            className="metric-row flex-col items-start gap-1"
            style={{
              paddingTop: i === 0 ? '0' : '1.5rem',
              paddingBottom: '1.5rem',
              borderBottom: i < metrics?.length - 1 ? '1px solid rgba(107,123,108,0.12)' : 'none'
            }}>
            
              <div className="flex items-baseline gap-3 flex-wrap">
                <span
                className="font-display"
                style={{
                  fontSize: 'clamp(2.5rem, 4vw, 3.75rem)',
                  fontWeight: 600,
                  color: 'var(--coral)',
                  lineHeight: 1,
                  letterSpacing: '-0.02em'
                }}>
                
                  {m?.value}
                </span>
                <span
                className="font-sans"
                style={{
                  fontSize: '0.6875rem',
                  fontWeight: 700,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: 'var(--sage)'
                }}>
                
                  {m?.unit}
                </span>
              </div>
              <p
              className="font-sans"
              style={{
                fontSize: '0.8125rem',
                color: 'var(--sage-light)',
                lineHeight: 1.5,
                marginTop: '0.375rem',
                maxWidth: '28rem'
              }}>
              
                {m?.label}
              </p>
            </div>
          )}
        </div>

        {/* Bottom CTA row */}
        <div className="mt-10 flex flex-wrap gap-3 relative z-10">
          <button
            className="btn-coral"
            onClick={() => document.getElementById('compare')?.scrollIntoView({ behavior: 'smooth' })}>
            
            Compare Technologies
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            className="btn-ghost"
            onClick={() => document.getElementById('offtake')?.scrollIntoView({ behavior: 'smooth' })}>
            
            Request Data Package
          </button>
        </div>

        {/* Footnote */}
        <p
          className="font-sans mt-6 relative z-10"
          style={{
            fontSize: '0.6875rem',
            color: 'var(--sage-dark)',
            letterSpacing: '0.05em'
          }}>
          
          * Metrics verified by TÜV Rheinland, Q1 2026. ISO 14064-2 certified.
        </p>
      </div>
    </section>);

}