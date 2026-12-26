'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { SKILL_CATEGORIES } from '@/lib/data';

/* Clean, crisp full-color brand icons inspired by Tim Gesemann's iconic skills band */
const CORE_ICONS = [
  {
    name: 'SQL Server',
    url: 'https://www.microsoft.com/en-us/sql-server',
    svg: (
      <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14">
        <ellipse cx="32" cy="15" rx="20" ry="7" fill="#CC2927" />
        <path d="M12 15v13c0 3.9 9 7 20 7s20-3.1 20-7V15c0 3.9-9 7-20 7s-20-3.1-20-7z" fill="#A91D22" />
        <path d="M12 28v13c0 3.9 9 7 20 7s20-3.1 20-7V28c0 3.9-9 7-20 7s-20-3.1-20-7z" fill="#E13E3A" />
        <path d="M12 41v8c0 3.9 9 7 20 7s20-3.1 20-7v-8c0 3.9-9 7-20 7s-20-3.1-20-7z" fill="#8C181C" />
        <text x="32" y="34" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="800" fontFamily="monospace">SQL</text>
      </svg>
    ),
  },
  {
    name: 'Python',
    url: 'https://www.python.org',
    svg: (
      <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14">
        <path fill="#3776AB" d="M31.8 6c-13.2 0-12.4 5.7-12.4 5.7v5.9h12.6v1.8H14.5S6 18.4 6 31.8s7.4 12.9 7.4 12.9h4.4v-6.2s-.2-7.4 7.3-7.4h12.5s7 .1 7-6.8V12.8S45.6 6 31.8 6zm-6.9 3.9a2.2 2.2 0 110 4.4 2.2 2.2 0 010-4.4z" />
        <path fill="#FFD43B" d="M32.2 58c13.2 0 12.4-5.7 12.4-5.7v-5.9H32v-1.8h17.5s8.5 1 8.5-12.4-7.4-12.9-7.4-12.9h-4.4v6.2s.2 7.4-7.3 7.4H26.4s-7-.1-7 6.8v11.5S18.4 58 32.2 58zm6.9-3.9a2.2 2.2 0 110-4.4 2.2 2.2 0 010 4.4z" />
      </svg>
    ),
  },
  {
    name: 'Java',
    url: 'https://www.java.com',
    svg: (
      <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14">
        <path d="M26 39s-3 1.7 2.1 2.3c6.1.7 9.2.6 16-.7 0 0 1.8 1.1 4.2 2.1-15 6.4-33.9-.4-22.3-3.7z" fill="#5382A1" />
        <path d="M24.2 31.5s-3.3 2.5 1.8 3c6.5.7 11.7.7 20.6-1 0 0 1.2 1.2 3.2 1.9-18.3 5.3-38.7.4-25.6-3.9z" fill="#5382A1" />
        <path d="M35.5 23.7c3.7 4.2-1 8-1 8s9.3-4.8 5-10.8c-4-5.6-7-8.4 9.5-18 0 0-26 6.5-13.5 20.8z" fill="#E76F00" />
        <path d="M51 47.6s2.2 1.8-2.4 3.2c-8.7 2.6-36.2 3.4-43.8.1-2.8-1.2 2.4-2.9 4-3.2 1.7-.4 2.6-.3 2.6-.3-3-.2-19.5 4.2-8.4 6 30.4 4.9 55.4-2.2 48-5.8z" fill="#5382A1" />
      </svg>
    ),
  },
  {
    name: 'AWS',
    url: 'https://aws.amazon.com',
    svg: (
      <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14">
        <text x="32" y="34" textAnchor="middle" fill="#232F3E" fontSize="21" fontWeight="800" fontFamily="sans-serif" letterSpacing="-1">aws</text>
        <path d="M12 42c11 8 29 8 40 0" stroke="#FF9900" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <path d="M47 39l6 2-2.5 5.5" stroke="#FF9900" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: 'MS Fabric',
    url: 'https://www.microsoft.com/en-us/microsoft-fabric',
    svg: (
      <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14">
        <path d="M16 42l26-14 8 10-26 14a6 6 0 01-8-10z" fill="#117865" />
        <path d="M14 31l29-15a6 6 0 017 9L21 40a6 6 0 01-7-9z" fill="#1FB28A" />
        <path d="M16 19l20-10a6 6 0 016 10L22 29a6 6 0 01-6-10z" fill="#49D2A9" />
      </svg>
    ),
  },
  {
    name: 'React',
    url: 'https://react.dev',
    svg: (
      <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14">
        <circle cx="32" cy="32" r="5" fill="#00B4D8" />
        <ellipse cx="32" cy="32" rx="24" ry="9.5" fill="none" stroke="#00B4D8" strokeWidth="2.8" />
        <ellipse cx="32" cy="32" rx="24" ry="9.5" fill="none" stroke="#00B4D8" strokeWidth="2.8" transform="rotate(60 32 32)" />
        <ellipse cx="32" cy="32" rx="24" ry="9.5" fill="none" stroke="#00B4D8" strokeWidth="2.8" transform="rotate(120 32 32)" />
      </svg>
    ),
  },
  {
    name: 'Node.js',
    url: 'https://nodejs.org',
    svg: (
      <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14">
        <polygon points="32,7 54,19.5 54,44.5 32,57 10,44.5 10,19.5" fill="#539E43" />
        <text x="32" y="37" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800" fontFamily="sans-serif">JS</text>
      </svg>
    ),
  },
  {
    name: 'MySQL',
    url: 'https://www.mysql.com',
    svg: (
      <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14">
        <ellipse cx="32" cy="18" rx="18" ry="6" fill="none" stroke="#00758F" strokeWidth="2.6" />
        <path d="M14 18v14c0 3.3 8 6 18 6s18-2.7 18-6V18" fill="none" stroke="#00758F" strokeWidth="2.6" />
        <path d="M14 32v14c0 3.3 8 6 18 6s18-2.7 18-6V32" fill="none" stroke="#F29111" strokeWidth="2.6" />
        <text x="32" y="33" textAnchor="middle" fill="#00758F" fontSize="9.5" fontWeight="800" fontFamily="sans-serif">MySQL</text>
      </svg>
    ),
  },
  {
    name: 'MCP & AI',
    url: 'https://modelcontextprotocol.io',
    svg: (
      <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14">
        <rect x="8" y="8" width="48" height="48" rx="6" fill="#2f355c" />
        <circle cx="22" cy="24" r="4" fill="#e7472b" />
        <circle cx="42" cy="24" r="4" fill="#f6bd8f" />
        <circle cx="32" cy="42" r="4" fill="#ffffff" />
        <path d="M25.5 26l4.5 12M38.5 26l-4.5 12M26 24h12" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" opacity="0.85" />
      </svg>
    ),
  },
];

export const ExpertiseSection = () => {
  const [showMatrix, setShowMatrix] = useState(false);

  return (
    <section id="skills" className="w-full bg-[#ffffff] py-20 sm:py-24 border-y border-[#2f355c]/6">
      <div className="max-w-[1380px] mx-auto px-6 md:px-12 lg:pl-28 lg:pr-16">
        {/* Tim-Style Bold Uppercase Tracked Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45 }}
          className="mb-12 sm:mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.26em] text-[#e7472b] mb-2">
              01 / Technical Arsenal
            </p>
            <h2 className="text-2xl sm:text-[2rem] font-bold uppercase tracking-[0.16em] text-[#000000] leading-tight">
              I&apos;m Good At This
            </h2>
          </div>

          <button
            onClick={() => setShowMatrix(!showMatrix)}
            aria-expanded={showMatrix}
            aria-controls="skills-matrix-panel"
            className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2 border border-[#2f355c]/25 hover:border-[#e7472b] text-[#2f355c] hover:text-[#e7472b] rounded-[2px] text-[11px] font-mono uppercase tracking-[0.18em] transition-colors cursor-pointer"
          >
            <span>{showMatrix ? 'Hide Skill Matrix' : 'Explore Full Matrix'}</span>
            {showMatrix ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
        </motion.div>

        {/* Signature Full-Color Centered Brand Icon Row */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center justify-center lg:justify-between gap-x-10 gap-y-8 py-4"
        >
          {CORE_ICONS.map((icon, idx) => (
            <motion.a
              key={icon.name}
              href={icon.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              whileHover={{ scale: 1.12, y: -3 }}
              className="group flex flex-col items-center gap-2.5 min-w-[72px]"
              aria-label={icon.name}
              title={icon.name}
            >
              <div className="transition-transform">{icon.svg}</div>
              <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#4a5070] group-hover:text-[#e7472b] transition-colors">
                {icon.name}
              </span>
            </motion.a>
          ))}
        </motion.div>

        {/* Expandable Deep Skill Matrix (Flat Editorial Cards — Zero Glass Clutter) */}
        <AnimatePresence>
          {showMatrix && (
            <motion.div
              id="skills-matrix-panel"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 pt-10 border-t border-[#2f355c]/12">
                {SKILL_CATEGORIES.map((cat, idx) => {
                  const Icon = cat.icon;
                  return (
                    <div
                      key={cat.title}
                      className="p-6 sm:p-7 bg-[#f7f5f1] border border-[#2f355c]/12 rounded-[2px] flex flex-col"
                    >
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-white border border-[#2f355c]/15 flex items-center justify-center text-[#2f355c] rounded-[2px]">
                            <Icon size={18} />
                          </div>
                          <div>
                            <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#e7472b]">
                              Domain 0{idx + 1}
                            </p>
                            <h3 className="text-base sm:text-lg font-semibold text-[#2f355c] tracking-[0.04em]">
                              {cat.title}
                            </h3>
                          </div>
                        </div>
                      </div>

                      <p className="text-xs sm:text-[13px] text-[#4a5070] leading-relaxed mb-5 font-light">
                        {cat.description}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {cat.skills.map((skill) => (
                          <span
                            key={skill.name}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white border border-[#2f355c]/12 rounded-[2px] text-[11px] font-mono text-[#2f355c]"
                          >
                            {skill.name}
                            <span className="text-[9px] uppercase text-[#e7472b]/85 border-l border-[#2f355c]/12 pl-1.5">
                              {skill.level}
                            </span>
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
