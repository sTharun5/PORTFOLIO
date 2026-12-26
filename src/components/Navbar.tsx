'use client';

import React, { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, FileText, Github, Linkedin, Mail, Search } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '@/lib/data';
import { cn } from '@/lib/utils';
import { useResume } from './AppProviders';

export const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === '/';
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const { openResume } = useResume();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Deterministic single active-section spy based on scroll position
  useEffect(() => {
    if (!isHome) {
      setActiveSection('');
      return;
    }

    const updateActive = () => {
      const marker = window.scrollY + 180;
      let current = '';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= marker) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', updateActive, { passive: true });
    updateActive();
    return () => window.removeEventListener('scroll', updateActive);
  }, [isHome]);

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    if (!isHome) {
      router.push(`/#${id}`);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -72;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleHomeClick = () => {
    setMobileMenuOpen(false);
    if (!isHome) {
      router.push('/');
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      id="nav"
      className={cn(
        'sticky top-0 w-full z-50 transition-all duration-300',
        scrolled
          ? 'bg-[#f7f5f1]/92 backdrop-blur-md border-b border-[#2f355c]/10 h-[68px]'
          : 'bg-[#f7f5f1] border-b border-transparent h-[84px]'
      )}
    >
      <div className="max-w-[1380px] mx-auto px-6 md:px-12 lg:pl-28 lg:pr-16 h-full flex items-center justify-between">
        {/* Signature Lowercase Typewriter Monogram */}
        <button
          onClick={handleHomeClick}
          className="flex items-baseline gap-1 group cursor-pointer"
          aria-label="Tharun S — Home"
        >
          <span className="font-typewriter text-[2.2rem] sm:text-[2.5rem] leading-none text-[#2f355c] group-hover:text-[#e7472b] transition-colors tracking-tighter">
            ts
          </span>
          <span className="w-2 h-2 rounded-full bg-[#e7472b] mb-1.5 group-hover:scale-125 transition-transform" />
        </button>

        {/* Desktop Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8 lg:gap-10">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={cn(
                  'relative py-1 text-[13px] font-medium tracking-[0.16em] transition-colors cursor-pointer rounded-[2px]',
                  isActive
                    ? 'text-[#e7472b]'
                    : 'text-[#2f355c] hover:text-[#e7472b] link-underline'
                )}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="navActiveUnderline"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#e7472b]"
                  />
                )}
              </button>
            );
          })}

          <button
            onClick={() => window.dispatchEvent(new Event('open-command-palette'))}
            className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-[#2f355c]/20 hover:border-[#e7472b] text-[#4a5070] hover:text-[#e7472b] rounded-[2px] text-[10px] font-mono tracking-[0.12em] transition-colors cursor-pointer"
            aria-label="Open quick command palette"
            title="Quick Jump (⌘K / Ctrl+K)"
          >
            <Search size={11} />
            <span>⌘K</span>
          </button>

          <button
            onClick={openResume}
            className="flex items-center gap-2 px-4 py-2 border border-[#2f355c]/30 text-[#2f355c] hover:border-[#e7472b] hover:text-[#e7472b] rounded-[2px] text-[11px] font-mono uppercase tracking-[0.18em] transition-all cursor-pointer"
          >
            <FileText size={13} />
            <span>Resume</span>
          </button>
        </nav>

        {/* Mobile Action Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={() => window.dispatchEvent(new Event('open-command-palette'))}
            className="p-2 border border-[#2f355c]/20 text-[#2f355c] hover:border-[#e7472b] hover:text-[#e7472b] rounded-[2px] transition-colors"
            aria-label="Open quick command palette"
            title="Quick Jump"
          >
            <Search size={16} />
          </button>

          <button
            onClick={openResume}
            className="px-3 py-1.5 border border-[#2f355c]/25 text-[#2f355c] text-[11px] font-mono uppercase tracking-widest rounded-[2px] flex items-center gap-1.5"
            aria-label="Open Resume"
          >
            <FileText size={13} />
            CV
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="p-2 border border-[#2f355c]/20 text-[#2f355c] rounded-[2px]"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-full left-0 w-full bg-[#ffffff] border-y border-[#2f355c]/15 shadow-lg"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col px-6 py-5 gap-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={cn(
                    'text-left py-3 text-sm font-medium tracking-[0.16em] uppercase border-b border-[#2f355c]/8 last:border-b-0 transition-colors',
                    activeSection === item.id
                      ? 'text-[#e7472b]'
                      : 'text-[#2f355c] hover:text-[#e7472b]'
                  )}
                >
                  {item.label}
                </button>
              ))}
              <div className="flex items-center gap-4 pt-4 mt-2 border-t border-[#2f355c]/10">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#2f355c] hover:text-[#e7472b] p-1"
                  aria-label="GitHub"
                >
                  <Github size={20} />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#2f355c] hover:text-[#e7472b] p-1"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="text-[#2f355c] hover:text-[#e7472b] p-1"
                  aria-label="Email"
                >
                  <Mail size={20} />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Hairline Scroll Progress Reading Bar (home route only) */}
      {isHome && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX, transformOrigin: '0% 50%' }}
          className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#e7472b] pointer-events-none"
        />
      )}
    </header>
  );
};
