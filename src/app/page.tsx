'use client';

import React, { useState } from 'react';
import { HeroSection } from '@/components/HeroSection';
import { ExpertiseSection } from '@/components/ExpertiseSection';
import { ProjectsSection } from '@/components/ProjectsSection';
import { ExperienceSection } from '@/components/ExperienceSection';
import { CredentialsSection } from '@/components/Sections';
import { ContactSection } from '@/components/ContactSection';
import { ResumeModal } from '@/components/ResumeModal';
import { PERSONAL_INFO, NAV_ITEMS } from '@/lib/data';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

export default function Home() {
  const [resumeOpen, setResumeOpen] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -72;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <>
      <main className="w-full flex flex-col">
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
        <footer className="w-full bg-[#f7f5f1] py-14 border-t border-[#2f355c]/10">
          <div className="max-w-[1380px] mx-auto px-6 md:px-12 lg:pl-28 lg:pr-16 flex flex-col items-center gap-6 text-center">
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12px] tracking-[0.14em] text-[#2f355c]">
              {NAV_ITEMS.map((item, idx) => (
                <React.Fragment key={item.id}>
                  <button
                    onClick={() => scrollTo(item.id)}
                    className="link-underline hover:text-[#e7472b] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                  {idx < NAV_ITEMS.length - 1 && (
                    <span className="text-[#2f355c]/25 select-none">|</span>
                  )}
                </React.Fragment>
              ))}
              <span className="text-[#2f355c]/25 select-none">|</span>
              <button
                onClick={() => setResumeOpen(true)}
                className="link-underline hover:text-[#e7472b] transition-colors cursor-pointer"
              >
                Resume
              </button>
            </div>

            <div className="flex items-center gap-5 lg:hidden">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2f355c] hover:text-[#e7472b]"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2f355c] hover:text-[#e7472b]"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="text-[#2f355c] hover:text-[#e7472b]"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>

            <p className="text-[12px] font-mono text-[#4a5070] tracking-[0.1em]">
              © {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
            </p>

            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="lg:hidden inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-[#2f355c] hover:text-[#e7472b] cursor-pointer"
            >
              <ArrowUp size={13} /> Back to top
            </button>
          </div>
        </footer>
      </main>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
