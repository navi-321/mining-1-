import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import ProcessSection from './components/ProcessSection';
import ComplianceSection from './components/ComplianceSection';
import ComparisonSection from './components/ComparisonSection';
import OfftakeSection from './components/OfftakeSection';
import PersistentCTABar from './components/PersistentCTABar';

export default function LithiumPage() {
  return (
    <main style={{ background: 'var(--forest)', color: 'var(--cream)' }}>
      <Header />
      <HeroSection />
      <ProcessSection />
      <ComplianceSection />
      <ComparisonSection />
      <OfftakeSection />
      <Footer />
      <PersistentCTABar />
    </main>
  );
}