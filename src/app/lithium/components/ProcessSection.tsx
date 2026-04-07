'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

const stages = [
{
  number: '01',
  stage: 'Air Intake',
  headline: 'Atmospheric CO₂ drawn through optimized contactors.',
  description:
  'Ambient air is drawn through structured contactor arrays using low-power regenerative blowers. Our optimized fan blade geometry reduces power consumption by 35% compared to conventional axial designs while maintaining 95% capture efficiency.',
  metrics: [
  { value: '45,000', unit: 'm³/hr airflow', note: 'Per modular contactor unit' },
  { value: '420 ppm', unit: 'Ambient CO₂', note: 'Average atmospheric concentration' },
  { value: '0.18 kWh', unit: 'Fan energy/m³', note: '35% below industry standard' }],

  image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=1200&q=80",
  imageAlt: 'Modern industrial air handling equipment with clean metal surfaces against blue sky',
  imageRight: false
},
{
  number: '02',
  stage: 'Sorption Capture',
  headline: 'Solid sorbent binds CO₂ with selective affinity.',
  description:
  'Air passes through structured monoliths coated with amino-functionalized solid sorbent. The material selectively binds CO₂ at 40°C, achieving 95% single-pass capture efficiency. No liquid solvents. No corrosion. No amine emissions.',
  metrics: [
  { value: '95%', unit: 'Capture Efficiency', note: 'Verified under ISO 14064-2' },
  { value: '40°C', unit: 'Operating Temp', note: 'Low-grade waste heat sufficient' },
  { value: '0', unit: 'Amine Emissions', note: 'Solid sorbent eliminates volatiles' }],

  image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1200&q=80",
  imageAlt: 'Industrial filtration equipment with honeycomb structured media for gas separation',
  imageRight: true
},
{
  number: '03',
  stage: 'Vacuum Desorption',
  headline: 'Pure CO₂ released under controlled vacuum.',
  description:
  'Saturated sorbent is isolated and heated to 80°C under vacuum pressure. CO₂ desorbs as high-purity gas (>99% concentration), ready for compression and utilization. The regenerated sorbent returns to the contactor for the next cycle.',
  metrics: [
  { value: '>99%', unit: 'CO₂ Purity', note: 'Post-desorption gas quality' },
  { value: '80°C', unit: 'Desorption Temp', note: 'Low-temperature thermal swing' },
  { value: '4 min', unit: 'Cycle Time', note: 'Rapid sorption-regeneration loop' }],

  image: "https://images.unsplash.com/photo-1513828583688-c52646db42da?w=1200&q=80",
  imageAlt: 'Industrial heat exchanger and vacuum pump equipment in clean facility',
  imageRight: false
},
{
  number: '04',
  stage: 'Compression & Liquefaction',
  headline: 'CO₂ compressed to 150 bar for transport.',
  description:
  'High-purity CO₂ gas is compressed through intercooled multistage centrifugal compressors to 150 bar. Further cooling to -20°C produces liquid CO₂ suitable for pipeline transport, shipping, or direct injection into geological storage.',
  metrics: [
  { value: '150', unit: 'Bar pressure', note: 'Supercritical CO₂ pipeline spec' },
  { value: '99.9%', unit: 'Final Purity', note: 'Food-grade + industrial spec' },
  { value: '0.25', unit: 'kWh/kg CO₂', note: 'Compression energy consumption' }],

  image: "https://images.unsplash.com/photo-1565514020176-db9f5c7837d5?w=1200&q=80",
  imageAlt: 'Industrial compressor station with stainless steel piping and pressure vessels',
  imageRight: true
},
{
  number: '05',
  stage: 'Utilization & Storage',
  headline: 'Permanent removal or circular utilization.',
  description:
  'Captured CO₂ is either transported to permanent geological storage formations (basalt mineralization or saline aquifers) or supplied to utilization partners for e-fuels, concrete curing, or synthetic materials. Blockchain-tracked from capture to sink.',
  metrics: [
  { value: '10,000+', unit: 'Years storage', note: 'Geological sequestration duration' },
  { value: '100%', unit: 'Supply Chain Traceability', note: 'Blockchain verified from capture' },
  { value: '45', unit: 'Partner Facilities', note: 'Global offtake network' }],

  image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1200&q=80",
  imageAlt: 'Industrial storage facility with modern CO2 tanks and clean infrastructure',
  imageRight: false
}];


export default function ProcessSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elements = sectionRef?.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right, .stagger-children');
    if (!elements) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );

    elements?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  return (
    <section id="process" ref={sectionRef}>
      {/* Section header */}
      <div
        className="py-16 px-8 lg:px-16 border-b reveal"
        style={{
          background: 'var(--forest-deep)',
          borderColor: 'rgba(107,123,108,0.15)'
        }}>
        
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <span className="section-rule" />
            <span
              className="font-sans block mb-3"
              style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--coral)' }}>
              
              Verified Process Chain
            </span>
            <h2
              className="font-display"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', fontWeight: 600, color: 'var(--cream)', lineHeight: 1.05, letterSpacing: '-0.02em' }}>
              
              Five stages.<br />
              <span style={{ fontStyle: 'italic', fontWeight: 400 }}>Zero shortcuts.</span>
            </h2>
          </div>
          <p
            className="font-sans max-w-md"
            style={{ fontSize: '0.9375rem', color: 'var(--sage-light)', lineHeight: 1.65, fontWeight: 300 }}>
            
            From atmospheric intake to permanent storage — every stage is monitored with real-time sensors and third-party validation. Full lifecycle transparency for procurement teams.
          </p>
        </div>
      </div>
      {/* Process stages */}
      {stages?.map((stage, idx) =>
      <div key={stage?.number} className="split-section" style={{ minHeight: '600px' }}>
          {/* Image panel — alternates left/right */}
          <div
          className={`process-image-panel ${stage?.imageRight ? 'order-2 lg:order-2' : 'order-1 lg:order-1'}`}
          style={{ minHeight: '500px', position: 'relative' }}>
          
            <AppImage
            src={stage?.image}
            alt={stage?.imageAlt}
            fill
            className="object-cover" />
          
            {/* Overlay */}
            <div
            className="absolute inset-0"
            style={{
              background: stage?.imageRight ?
              'linear-gradient(to left, rgba(10,21,16,0.3), rgba(10,21,16,0.1))' :
              'linear-gradient(to right, rgba(10,21,16,0.3), rgba(10,21,16,0.1))'
            }} />
          
            {/* Stage number watermark */}
            <div
            className="absolute font-display"
            style={{
              bottom: '2rem',
              right: '2rem',
              fontSize: '8rem',
              fontWeight: 700,
              color: 'rgba(224,122,95,0.12)',
              lineHeight: 1,
              userSelect: 'none',
              pointerEvents: 'none'
            }}>
            
              {stage?.number}
            </div>
          </div>

          {/* Data panel */}
          <div
          className={`data-panel ${stage?.imageRight ? 'order-1 lg:order-1' : 'order-2 lg:order-2'}`}
          style={{
            background: idx % 2 === 0 ? 'var(--forest)' : 'var(--forest-deep)'
          }}>
          
            <div className={`stagger-children`} style={{ maxWidth: '36rem' }}>
              {/* Stage label */}
              <span className="stage-label">{`Stage ${stage?.number} — ${stage?.stage}`}</span>

              {/* Headline */}
              <h3
              className="font-display mt-4 mb-4"
              style={{
                fontSize: 'clamp(1.5rem, 2.5vw, 2.25rem)',
                fontWeight: 600,
                color: 'var(--cream)',
                lineHeight: 1.1,
                letterSpacing: '-0.01em'
              }}>
              
                {stage?.headline}
              </h3>

              {/* Description */}
              <p
              className="font-sans mb-8"
              style={{
                fontSize: '0.9375rem',
                color: 'var(--sage-light)',
                lineHeight: 1.7,
                fontWeight: 300
              }}>
              
                {stage?.description}
              </p>

              {/* Metrics */}
              <div
              className="rounded-sm overflow-hidden"
              style={{ border: '1px solid rgba(107,123,108,0.15)' }}>
              
                {stage?.metrics?.map((m, mi) =>
              <div
                key={mi}
                className="flex items-center justify-between px-5 py-4"
                style={{
                  borderBottom: mi < stage?.metrics?.length - 1 ? '1px solid rgba(107,123,108,0.1)' : 'none',
                  background: 'rgba(245,241,235,0.02)'
                }}>
                
                    <div>
                      <span
                    className="font-display block"
                    style={{ fontSize: '1.375rem', fontWeight: 600, color: 'var(--coral)', lineHeight: 1 }}>
                    
                        {m?.value}
                      </span>
                      <span
                    className="font-sans block mt-1"
                    style={{ fontSize: '0.6875rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--sage)' }}>
                    
                        {m?.unit}
                      </span>
                    </div>
                    <span
                  className="font-sans text-right"
                  style={{ fontSize: '0.75rem', color: 'var(--sage-light)', maxWidth: '12rem', lineHeight: 1.4 }}>
                  
                      {m?.note}
                    </span>
                  </div>
              )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>);

}