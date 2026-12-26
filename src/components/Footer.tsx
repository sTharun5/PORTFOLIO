'use client';

import React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { PERSONAL_INFO, NAV_ITEMS } from '@/lib/data';
import { useResume } from './AppProviders';

export const Footer = () => {
  const { openResume } = useResume();
  const pathname = usePathname();
  const router = useRouter();

  const scrollTo = (id: string) => {
    if (pathname !== '/') {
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

  return (
    <footer className="w-full bg-[#f7f5f1] py-14 border-t border-[#2f355c]/10">
      <div className="max-w-[1380px] mx-auto px-6 md:px-12 lg:pl-28 lg:pr-16 flex flex-col items-center gap-6 text-center">
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12px] tracking-[0.14em] text-[#2f355c]"
        >
          {NAV_ITEMS.map((item, idx) => (
            <React.Fragment key={item.id}>
              <button
                onClick={() => scrollTo(item.id)}
                className="link-underline hover:text-[#e7472b] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
              {idx < NAV_ITEMS.length - 1 && (
                <span aria-hidden="true" className="text-[#2f355c]/25 select-none">
                  |
                </span>
              )}
            </React.Fragment>
          ))}
          <span aria-hidden="true" className="text-[#2f355c]/25 select-none">
            |
          </span>
          <button
            onClick={openResume}
            className="link-underline hover:text-[#e7472b] transition-colors cursor-pointer"
          >
            Resume
          </button>
        </nav>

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
  );
};
