'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUp, Github, Linkedin, Code2, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '@/lib/data';

export const SideRail = () => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 180);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <aside
      aria-label="Quick navigation and social links"
      className="no-print hidden lg:flex fixed left-0 top-0 bottom-0 w-16 xl:w-20 flex-col items-center justify-between py-24 pb-0 z-30 pointer-events-none"
    >
      {/* Top Vertical Back-to-Top Link — fades in once scrolled */}
      <button
        onClick={scrollToTop}
        tabIndex={showTop ? 0 : -1}
        aria-hidden={!showTop}
        className={`group flex flex-col items-center gap-3 text-[#2f355c] hover:text-[#e7472b] transition-all duration-300 cursor-pointer ${
          showTop
            ? 'pointer-events-auto opacity-100 translate-y-0'
            : 'pointer-events-none opacity-0 -translate-y-2'
        }`}
        aria-label="Scroll back to top"
      >
        <ArrowUp
          size={22}
          strokeWidth={1.75}
          className="animate-float-up group-hover:text-[#e7472b] transition-colors"
        />
        <span
          className="text-[11px] font-mono tracking-[0.22em] lowercase select-none"
          style={{ writingMode: 'vertical-rl' }}
        >
          back to top
        </span>
      </button>

      {/* Bottom Pinned Social Stack + Vertical Ink Rule */}
      <div className="pointer-events-auto flex flex-col items-center gap-4">
        <a
          href={PERSONAL_INFO.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#2f355c] hover:text-[#e7472b] hover:scale-110 transition-all duration-200"
          aria-label="GitHub"
          title="GitHub"
        >
          <Github size={19} strokeWidth={1.9} />
        </a>
        <a
          href={PERSONAL_INFO.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#2f355c] hover:text-[#e7472b] hover:scale-110 transition-all duration-200"
          aria-label="LinkedIn"
          title="LinkedIn"
        >
          <Linkedin size={19} strokeWidth={1.9} />
        </a>
        <a
          href={PERSONAL_INFO.leetcode}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#2f355c] hover:text-[#e7472b] hover:scale-110 transition-all duration-200"
          aria-label="LeetCode"
          title="LeetCode (300+ Solved)"
        >
          <Code2 size={19} strokeWidth={1.9} />
        </a>
        <a
          href={`mailto:${PERSONAL_INFO.email}`}
          className="text-[#2f355c] hover:text-[#e7472b] hover:scale-110 transition-all duration-200"
          aria-label="Email"
          title={PERSONAL_INFO.email}
        >
          <Mail size={19} strokeWidth={1.9} />
        </a>

        {/* Signature Vertical Ink Line */}
        <div className="w-[2px] h-16 bg-[#2f355c] mt-1" />
      </div>
    </aside>
  );
};
