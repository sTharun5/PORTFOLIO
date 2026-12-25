'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, FileText, MapPin } from 'lucide-react';
import { PERSONAL_INFO, KEY_METRICS } from '@/lib/data';
import { ResumeModal } from './ResumeModal';

export const HeroSection = () => {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [istTime, setIstTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime('IST');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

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
      <section
        id="hero"
        className="w-full bg-[#f7f5f1] relative overflow-x-clip"
      >
        <div className="max-w-[1380px] mx-auto px-6 md:px-12 lg:pl-28 lg:pr-16 pt-10 sm:pt-14 lg:pt-16 pb-16 lg:pb-24 min-h-[calc(100vh-84px)] flex items-center">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Editorial Introduction Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 xl:col-span-6 flex flex-col items-start text-left"
            >
              {/* Subtle Live Status Line */}
              <div className="inline-flex items-center gap-2 mb-7 px-3 py-1.5 bg-white border border-[#2f355c]/14 rounded-[2px] max-w-full">
                <span className="w-2 h-2 rounded-full bg-[#e7472b] animate-pulse shrink-0" />
                <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.1em] sm:tracking-[0.18em] text-[#2f355c] leading-tight">
                  {PERSONAL_INFO.company} · {PERSONAL_INFO.role}
                </span>
              </div>

              {/* Iconic Tim-Inspired Coral Greeting */}
              <div className="space-y-1.5 mb-6">
                <p className="text-4xl sm:text-5xl lg:text-[3.4rem] font-normal text-[#e7472b] tracking-[0.06em] leading-none flex items-center gap-3">
                  Hi!
                  <span
                    role="img"
                    aria-label="peace hand"
                    className="inline-block origin-bottom-right hover:rotate-12 transition-transform"
                  >
                    ✌🏼
                  </span>
                </p>

                <h1 className="text-2xl sm:text-3xl lg:text-[2.3rem] tracking-[0.08em] leading-[1.3] pt-2">
                  <span className="font-normal text-[#e7472b]">my name is </span>
                  <span className="font-bold text-[#2f355c]">{PERSONAL_INFO.name}</span>
                </h1>

                <p className="text-lg sm:text-xl lg:text-[1.45rem] font-normal text-[#e7472b] tracking-[0.06em] leading-snug pt-0.5">
                  I engineer data into intelligence.
                </p>
              </div>

              {/* Crisp Editorial Bio */}
              <p className="text-[15px] sm:text-base text-[#4a5070] font-light tracking-[0.04em] leading-[1.8] max-w-[460px] mb-9">
                I&apos;m a Data Engineering Intern at{' '}
                <strong className="font-semibold text-[#2f355c]">Aptean (TLX)</strong> &amp; B.Tech AI &amp; Data Science scholar from India — focused on high-throughput{' '}
                <strong className="font-medium text-[#2f355c]">T-SQL pipelines</strong> and autonomous{' '}
                <strong className="font-medium text-[#2f355c]">MCP AI agents</strong>.
              </p>

              {/* Signature CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-12">
                <button
                  onClick={() => scrollTo('contact')}
                  className="btn-editorial-primary w-full sm:w-auto px-8 py-4 text-[12px] font-bold uppercase tracking-[0.22em] cursor-pointer inline-flex items-center justify-center gap-2.5"
                >
                  <span>Get in Touch</span>
                  <ArrowRight size={15} />
                </button>

                <button
                  onClick={() => setResumeOpen(true)}
                  className="w-full sm:w-auto px-7 py-4 border border-[#2f355c]/30 bg-white/70 hover:bg-white hover:border-[#2f355c] text-[#2f355c] rounded-[2px] text-[12px] font-semibold uppercase tracking-[0.2em] transition-all cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <FileText size={14} className="text-[#e7472b]" />
                  <span>Official Resume</span>
                </button>
              </div>

              {/* Minimal Blueprint Metrics Strip */}
              <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-5 pt-7 border-t border-[#2f355c]/14">
                {KEY_METRICS.map((metric) => (
                  <div key={metric.label} className="flex flex-col gap-0.5">
                    <span className="text-xl sm:text-2xl font-bold text-[#2f355c] tracking-tight font-mono">
                      {metric.value}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#e7472b] font-semibold">
                      {metric.label}
                    </span>
                    <span className="text-[11px] text-[#4a5070] font-light">
                      {metric.subtext}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right Column — Editorial Framed Portrait of Tharun */}
            <motion.div
              initial={{ opacity: 0, y: 26, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 xl:col-span-6 flex justify-center lg:justify-end"
            >
              <div className="relative w-full max-w-[380px] sm:max-w-[420px] xl:max-w-[450px]">
                {/* Architectural Blueprint Offset Backplate */}
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -top-4 -right-4 w-full h-full border border-[#2f355c]/22 bg-[#ffffff]/55 pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -bottom-4 -left-4 w-28 h-28 bg-graph-paper border border-[#2f355c]/18 pointer-events-none"
                />

                {/* Coral Registration Corner Marks */}
                <span
                  aria-hidden="true"
                  className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-[#e7472b] z-20"
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-[#e7472b] z-20"
                />

                {/* Primary Portrait Frame */}
                <div className="relative bg-white p-3 sm:p-3.5 border border-[#2f355c]/16 shadow-[0_24px_60px_-28px_rgba(47,53,92,0.28)] group">
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#e9e6df]">
                    <Image
                      src="/IMG_6954.jpg"
                      alt="Tharun S — Data Engineering Intern at Aptean (TLX)"
                      fill
                      priority
                      sizes="(max-width: 768px) 90vw, 450px"
                      className="object-cover object-[76%_20%] scale-[1.06] group-hover:scale-[1.1] transition-transform duration-700 ease-out"
                    />
                    {/* Subtle warm editorial vignette bottom */}
                    <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#2f355c]/30 via-transparent to-transparent pointer-events-none" />
                  </div>

                  {/* Crisp Print Caption Footer */}
                  <div className="flex items-center justify-between pt-3 pb-0.5 px-0.5">
                    <div>
                      <p className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#2f355c]">
                        Fig. 01 — {PERSONAL_INFO.name}
                      </p>
                      <p className="text-[10px] font-mono tracking-[0.1em] text-[#4a5070] flex items-center gap-1 mt-0.5">
                        <MapPin size={10} className="text-[#e7472b]" />
                        Coimbatore, IN{istTime ? ` · ${istTime}` : ''}
                      </p>
                    </div>
                    <span className="font-typewriter text-lg text-[#2f355c]/75 leading-none">
                      ts.26
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
};
