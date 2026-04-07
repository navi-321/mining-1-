'use client';

import React, { useEffect, useRef } from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Header() {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!navRef.current) return;
      if (window.scrollY > 60) {
        navRef.current.classList.add('glass-nav');
      } else {
        navRef.current.classList.remove('glass-nav');
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 w-full z-50 transition-all duration-500 px-8 lg:px-12 py-5 flex items-center justify-between"
    >
      {/* Logo */}
      <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollTo('hero')}>
        <AppLogo
          size={32}
          iconName="BeakerIcon"
          text="CARBONWORKS"
          className="text-cream"
        />
        <div className="h-4 w-px bg-sage-dark mx-1 hidden sm:block" />
        <span
          className="hidden sm:block font-sans text-2xs font-700 tracking-widest2 uppercase"
          style={{ color: 'var(--sage-light)', fontSize: '0.6rem', letterSpacing: '0.2em' }}
        >
          Industrial Capture Systems
        </span>
      </div>

      {/* Nav links — desktop */}
      <div className="hidden lg:flex items-center gap-8">
        {[
          { label: 'Technology', id: 'process' },
          { label: 'Sustainability', id: 'compliance' },
          { label: 'Compare', id: 'compare' },
          { label: 'Partnerships', id: 'offtake' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => scrollTo(item.id)}
            className="font-sans text-xs font-500 tracking-wider uppercase transition-colors duration-200"
            style={{ color: 'var(--sage-light)', letterSpacing: '0.1em' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--cream)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--sage-light)')}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* CTA */}
      <button
        className="btn-coral text-xs"
        onClick={() => scrollTo('compare')}
      >
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        View Technology Specs
      </button>
    </nav>
  );
}