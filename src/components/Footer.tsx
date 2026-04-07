'use client';

import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  return (
    <footer
      className="border-t py-8 px-8 lg:px-12"
      style={{
        borderColor: 'rgba(107, 123, 108, 0.15)',
        background: 'var(--forest-deep)',
      }}
    >
      <div className="max-w-7xl mx-auto py-12 px-8 lg:px-16">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <AppLogo size={40} text="CARBONWORKS" className="text-cream" />
            <p
              className="font-sans max-w-xs"
              style={{ fontSize: '0.8125rem', color: 'var(--sage-light)', lineHeight: 1.6, fontWeight: 300 }}
            >
              Direct air capture and point-source carbon removal systems for enterprise net-zero targets.
            </p>
          </div>

          {/* Nav + Meta row */}
          <div className="flex flex-col sm:flex-row gap-10 sm:gap-16">
            {/* Page links */}
            <div className="flex flex-col gap-3">
              <span
                className="font-sans"
                style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--sage)' }}
              >
                Navigate
              </span>
              {[
                { label: 'Technology', id: 'process' },
                { label: 'Sustainability', id: 'compliance' },
                { label: 'Compare', id: 'compare' },
                { label: 'Partnerships', id: 'offtake' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className="font-sans text-left transition-colors duration-200"
                  style={{ fontSize: '0.8125rem', color: 'var(--sage-light)', fontWeight: 400 }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--cream)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--sage-light)')}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Contact */}
            <div className="flex flex-col gap-3">
              <span
                className="font-sans"
                style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--sage)' }}
              >
                Contact
              </span>
              <span className="font-sans" style={{ fontSize: '0.8125rem', color: 'var(--sage-light)' }}>
                partnerships@carbonworks.io
              </span>
              <span className="font-sans" style={{ fontSize: '0.8125rem', color: 'var(--sage-light)' }}>
                +31 10 200 1050
              </span>
              <span className="font-sans" style={{ fontSize: '0.8125rem', color: 'var(--sage-light)' }}>
                Rotterdam, Netherlands
              </span>
            </div>

            {/* Certifications */}
            <div className="flex flex-col gap-3">
              <span
                className="font-sans"
                style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--sage)' }}
              >
                Certifications
              </span>
              <span className="font-sans" style={{ fontSize: '0.8125rem', color: 'var(--sage-light)' }}>
                ISO 14064-2 Verified
              </span>
              <span className="font-sans" style={{ fontSize: '0.8125rem', color: 'var(--sage-light)' }}>
                TÜV Rheinland Certified
              </span>
              <span className="font-sans" style={{ fontSize: '0.8125rem', color: 'var(--sage-light)' }}>
                DNV GHG Verified
              </span>
            </div>
          </div>
        </div>

        {/* Bottom rule */}
        <div
          className="mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid rgba(107,123,108,0.12)' }}
        >
          <p className="font-sans" style={{ fontSize: '0.6875rem', color: 'var(--sage-dark)' }}>
            {new Date().getFullYear()} CarbonWorks B.V. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {['Privacy', 'Terms', 'Sustainability Report'].map((text) => (
              <button
                key={text}
                className="font-sans transition-colors duration-200"
                style={{ fontSize: '0.6875rem', color: 'var(--sage-dark)' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--sage-light)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--sage-dark)')}
              >
                {text}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}