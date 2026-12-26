'use client';

import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Building2, GraduationCap, Award, CheckCircle2, ChevronRight, Zap } from 'lucide-react';
import { EXPERIENCE, EDUCATION, LEADERSHIP } from '@/lib/data';

interface Milestone {
  year: string;
  range: string;
  title: string;
  org: string;
  location: string;
  badge: string;
  summary: string;
  side: 'left' | 'right';
  icon: 'edu' | 'award' | 'work';
  isCurrent?: boolean;
}

const TIMELINE_MILESTONES: Milestone[] = [
  {
    year: '2019',
    range: '2019 – 2020',
    title: 'Class X (CBSE Secondary)',
    org: EDUCATION[2].institution,
    location: EDUCATION[2].location,
    badge: '80% · First Class',
    summary: 'Built strong analytical foundations in Mathematics, Science, and logical reasoning.',
    side: 'right',
    icon: 'edu',
  },
  {
    year: '2021',
    range: '2021 – 2022',
    title: 'Class XII (PCMC)',
    org: EDUCATION[1].institution,
    location: EDUCATION[1].location,
    badge: '89% · Distinction',
    summary: 'Focused on Physics, Chemistry, Mathematics, and Computer Science.',
    side: 'left',
    icon: 'edu',
  },
  {
    year: '2022',
    range: '2022 – 2026',
    title: 'B.Tech AI & Data Science',
    org: EDUCATION[0].institution,
    location: EDUCATION[0].location,
    badge: 'CGPA 8.95 / 10.0',
    summary: 'First Class with Distinction specializing in Databases, Distributed Pipelines, and ML Engineering.',
    side: 'right',
    icon: 'edu',
  },
  {
    year: '2025',
    range: '2024 – 2025',
    title: 'Java Trainer & NPTEL Top 1%',
    org: 'BIT & IIT Kharagpur',
    location: 'National Honor · 97%',
    badge: 'Top 1% / 16,040',
    summary: LEADERSHIP[0].description,
    side: 'left',
    icon: 'award',
  },
  {
    year: '2026',
    range: EXPERIENCE[0].period,
    title: EXPERIENCE[0].role,
    org: EXPERIENCE[0].company,
    location: EXPERIENCE[0].location,
    badge: 'Active Role',
    summary: EXPERIENCE[0].description,
    side: 'right',
    icon: 'work',
    isCurrent: true,
  },
];

export const ExperienceSection = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState(0);
  const exp = EXPERIENCE[0];

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 85%', 'end 65%'],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section
      id="experience"
      className="w-full bg-graph-paper py-20 sm:py-28 border-y border-[#2f355c]/10 relative overflow-x-clip"
    >
      <div className="max-w-[1380px] mx-auto px-6 md:px-12 lg:pl-28 lg:pr-16">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.4 }}
          className="mb-16 sm:mb-20"
        >
          <p className="text-[11px] font-mono uppercase tracking-[0.26em] text-[#e7472b] mb-2">
            03 / Career &amp; Education
          </p>
          <h2 className="text-2xl sm:text-[2rem] font-bold uppercase tracking-[0.16em] text-[#000000] leading-tight">
            Experience &amp; Journey
          </h2>
          <p className="text-sm sm:text-[15px] text-[#4a5070] font-light tracking-[0.03em] max-w-xl mt-3">
            From foundational CS in Karnataka to engineering enterprise T-SQL &amp; GenAI agent systems at Aptean (TLX).
          </p>
        </motion.div>

        {/* Precision Architectural Timeline — Guaranteed Dead-Center Dot Alignment */}
        <div ref={trackRef} className="relative py-2">
          {/* Desktop Center Spine Guide + Animated Navy Ink Progress Line */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-[#2f355c]/15"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
            className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2.5px] bg-[#2f355c]"
          />

          {/* Mobile Left Vertical Track */}
          <div
            aria-hidden="true"
            className="md:hidden absolute left-[11px] top-2 bottom-2 w-[2px] bg-[#2f355c]/20"
          />

          {/* Milestones */}
          <div className="relative z-10 flex flex-col gap-10 md:gap-16">
            {TIMELINE_MILESTONES.map((m) => {
              const Icon =
                m.icon === 'work' ? Building2 : m.icon === 'award' ? Award : GraduationCap;
              const isLeft = m.side === 'left';

              return (
                <motion.div
                  key={m.year + m.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="relative grid grid-cols-1 md:grid-cols-2 items-center"
                >
                  {/* Mobile Node Dot + Horizontal Tick */}
                  <div
                    className={`md:hidden absolute left-[5px] top-7 w-3.5 h-3.5 rounded-full border-2 border-white shadow-sm z-20 ${
                      m.isCurrent ? 'bg-[#e7472b] scale-115' : 'bg-[#2f355c]'
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className={`md:hidden absolute left-[18px] top-[34px] w-4 h-[1.5px] z-10 ${
                      m.isCurrent ? 'bg-[#e7472b]/65' : 'bg-[#2f355c]/30'
                    }`}
                  />

                  {/* Desktop Dead-Center Node Dot (EXACTLY on the vertical spine!) */}
                  <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 items-center justify-center">
                    <span
                      className={`w-5 h-5 rounded-full border-[3px] border-white shadow-sm flex items-center justify-center ${
                        m.isCurrent ? 'bg-[#e7472b] scale-125' : 'bg-[#2f355c]'
                      }`}
                    >
                      {m.isCurrent && (
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                      )}
                    </span>
                  </div>

                  {/* Horizontal Blueprint Leader Tick Connecting Dot → Card */}
                  <div
                    aria-hidden="true"
                    className={`hidden md:block absolute top-1/2 -translate-y-1/2 h-[1.5px] w-10 lg:w-12 z-10 ${
                      m.isCurrent ? 'bg-[#e7472b]/65' : 'bg-[#2f355c]/30'
                    } ${isLeft ? 'right-1/2' : 'left-1/2'}`}
                  />

                  {/* Opposite-Side Large Bold Year Label (Tim Gesemann Signature — Zero Overlap!) */}
                  <div
                    className={`hidden md:flex items-center row-start-1 ${
                      isLeft
                        ? 'col-start-2 justify-start pl-12 lg:pl-14'
                        : 'col-start-1 justify-end pr-12 lg:pr-14'
                    }`}
                  >
                    <div
                      className={`flex flex-col ${
                        isLeft ? 'items-start text-left' : 'items-end text-right'
                      }`}
                    >
                      <span
                        className={`font-mono text-4xl lg:text-5xl font-bold tracking-[0.06em] leading-none bg-white/85 px-1.5 ${
                          m.isCurrent ? 'text-[#e7472b]' : 'text-[#2f355c]'
                        }`}
                      >
                        {m.year}
                      </span>
                      <span className="mt-1.5 text-[10px] font-mono uppercase tracking-[0.2em] text-[#4a5070] bg-white/85 px-1.5">
                        {m.range}
                      </span>
                    </div>
                  </div>

                  {/* Content Card */}
                  <div
                    className={`pl-9 md:pl-0 row-start-1 ${
                      isLeft
                        ? 'md:col-start-1 md:pr-10 lg:pr-12 md:text-right'
                        : 'md:col-start-2 md:pl-10 lg:pl-12 md:text-left'
                    }`}
                  >
                    <div
                      className={`bg-white border ${
                        m.isCurrent
                          ? 'border-[#e7472b]/50 shadow-[0_18px_45px_-25px_rgba(231,71,43,0.3)]'
                          : 'border-[#2f355c]/16 shadow-[0_14px_34px_-26px_rgba(47,53,92,0.28)]'
                      } rounded-[2px] p-6 sm:p-7 transition-all hover:border-[#2f355c]/40`}
                    >
                      <div
                        className={`flex items-center gap-3 mb-3 flex-wrap ${
                          isLeft ? 'md:flex-row-reverse' : ''
                        }`}
                      >
                        <div
                          className={`w-9 h-9 rounded-[2px] flex items-center justify-center shrink-0 ${
                            m.isCurrent
                              ? 'bg-[#e7472b] text-white'
                              : 'bg-[#f7f5f1] text-[#2f355c] border border-[#2f355c]/15'
                          }`}
                        >
                          <Icon size={17} />
                        </div>
                        <span
                          className={`text-[10px] font-mono uppercase tracking-[0.18em] px-2.5 py-1 rounded-[2px] ${
                            m.isCurrent
                              ? 'bg-[#e7472b]/10 text-[#e7472b] font-bold'
                              : 'bg-[#f7f5f1] text-[#2f355c]'
                          }`}
                        >
                          {m.badge}
                        </span>
                      </div>

                      <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#e7472b] mb-1">
                        <span className="md:hidden">{m.range} · </span>
                        {m.location}
                      </p>

                      <h3 className="text-lg sm:text-xl font-bold text-[#2f355c] tracking-[0.03em] mb-1">
                        {m.title}
                      </h3>
                      <p className="text-xs font-mono font-semibold text-[#4a5070] mb-3">
                        {m.org}
                      </p>
                      <p className="text-[13.5px] text-[#4a5070] font-light leading-[1.7]">
                        {m.summary}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Interactive Aptean TLX Deep-Dive Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5 }}
          className="mt-16 bg-white border border-[#2f355c]/18 rounded-[2px] p-6 sm:p-10 shadow-[0_24px_60px_-36px_rgba(47,53,92,0.28)]"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-[#2f355c]/12">
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.24em] text-[#e7472b] font-bold flex items-center gap-2 mb-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#e7472b] animate-pulse" />
                Current Role Deep Dive
              </p>
              <h3 className="text-xl sm:text-2xl font-bold text-[#2f355c] tracking-[0.04em]">
                {exp.role} — {exp.company}
              </h3>
            </div>
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#4a5070] px-3 py-1.5 bg-[#f7f5f1] border border-[#2f355c]/12 rounded-[2px] self-start sm:self-auto">
              {exp.department}
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Aptean TLX impact domains"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6"
          >
            {exp.impactAreas.map((area, idx) => {
              const active = activeTab === idx;
              return (
                <button
                  key={area.title}
                  role="tab"
                  aria-selected={active}
                  aria-controls={`impact-panel-${idx}`}
                  id={`impact-tab-${idx}`}
                  onClick={() => setActiveTab(idx)}
                  className={`text-left p-4 rounded-[2px] border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#2f355c] border-[#2f355c] text-white'
                      : 'bg-[#f7f5f1] border-[#2f355c]/12 text-[#2f355c] hover:border-[#e7472b]'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.18em] mb-1.5 opacity-80">
                    <span className="whitespace-nowrap">Domain&nbsp;0{idx + 1}</span>
                    {active && <Zap size={12} className="text-[#f6bd8f]" />}
                  </div>
                  <p className="text-xs font-medium leading-snug line-clamp-2">{area.title}</p>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id={`impact-panel-${activeTab}`}
            aria-labelledby={`impact-tab-${activeTab}`}
            className="p-5 sm:p-7 bg-[#f7f5f1] border-l-2 border-[#e7472b] overflow-hidden"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <h4 className="text-sm font-mono font-bold text-[#2f355c] flex items-center gap-2 mb-4">
                  <ChevronRight size={15} className="text-[#e7472b] shrink-0" />
                  {exp.impactAreas[activeTab].title}
                </h4>
                <div className="space-y-3">
                  {exp.impactAreas[activeTab].points.map((pt, i) => (
                    <div key={i} className="flex items-start gap-3 text-sm text-[#2f355c]/90 font-light leading-relaxed">
                      <CheckCircle2 size={16} className="text-[#e7472b] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-6 mt-6 border-t border-[#2f355c]/10">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#e7472b] font-bold">
              Stack:
            </span>
            {exp.skills.map((skill) => (
              <span
                key={skill}
                className="text-[12px] font-light tracking-[0.06em] text-[#4a5070]"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
