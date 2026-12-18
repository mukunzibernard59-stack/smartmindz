import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import SEO from '@/components/SEO';
import HomeContent from '@/components/HomeContent';
import Footer from '@/components/Footer';
import ParticlesBackground from '@/components/ParticlesBackground';
import ContentAd from '@/components/ContentAd';

const Index: React.FC = () => {
  return (
    <div className="min-h-screen relative">
      <SEO title="SmartMind — Free Learning App for Rwandan Students" description="Free study guides, Software Development notes and practice tools for Rwandan students. Learn with examples, revision questions and downloadable resources." path="/" />
      <ParticlesBackground />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <HomeContent />
        {/* Ad placed below real written content, never overlaying navigation */}
        <div className="container mx-auto px-4">
          <ContentAd />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
