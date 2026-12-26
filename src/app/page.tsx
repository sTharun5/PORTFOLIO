import React from 'react';
import { HeroSection } from '@/components/HeroSection';
import { ExpertiseSection } from '@/components/ExpertiseSection';
import { ProjectsSection } from '@/components/ProjectsSection';
import { ExperienceSection } from '@/components/ExperienceSection';
import { CredentialsSection } from '@/components/Sections';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1} className="w-full flex flex-col focus:outline-none">
      {/* Band 1: Warm Cream Hero with Editorial Framed Portrait */}
      <HeroSection />

      {/* Band 2: Pure White Skills Icon Parade + Expandable Matrix */}
      <ExpertiseSection />

      {/* Band 3: Warm Cream Projects 3×2 Grid + Case Study Modal */}
      <ProjectsSection />

      {/* Band 4: Pure White Graph-Paper Winding Experience & Journey Timeline */}
      <ExperienceSection />

      {/* Band 5: Warm Cream Credentials & LeetCode Spotlight */}
      <CredentialsSection />

      {/* Band 6: Pure White Architectural Contact Section */}
      <ContactSection />

      {/* Band 7: Warm Cream Minimalist Editorial Footer */}
      <Footer />
    </main>
  );
}
