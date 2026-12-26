'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowDown, FileText, MapPin } from 'lucide-react';
import { PERSONAL_INFO, KEY_METRICS } from '@/lib/data';
import { useResume } from './AppProviders';
import { CountUp } from './CountUp';

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const HeroSection = () => {
  const { openResume } = useResume();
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
    <section
      id="hero"
      className="w-full bg-[#f7f5f1] relative overflow-x-clip"
    >
      <div className="max-w-[1380px] mx-auto px-6 md:px-12 lg:pl-28 lg:pr-16 pt-10 sm:pt-14 lg:pt-14 pb-16 lg:pb-20 min-h-[calc(100vh-84px)] flex flex-col justify-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Introduction Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="lg:col-span-6 xl:col-span-6 flex flex-col items-start text-left"
          >
            {/* Subtle Live Status Line */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: EASE_OUT_EXPO }}
              className="inline-flex items-center gap-2 mb-7 px-3 py-1.5 bg-white border border-[#2f355c]/14 rounded-[2px] max-w-full"
            >
              <span className="w-2 h-2 rounded-full bg-[#e7472b] animate-pulse shrink-0" />
              <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.1em] sm:tracking-[0.18em] text-[#2f355c] leading-tight">
                {PERSONAL_INFO.company} · {PERSONAL_INFO.role}
              </span>
            </motion.div>

            {/* Iconic Editorial Coral Greeting */}
            <div className="space-y-1.5 mb-6">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1, ease: EASE_OUT_EXPO }}
                className="text-4xl sm:text-5xl lg:text-[3.4rem] font-normal text-[#e7472b] tracking-[0.06em] leading-none flex items-center gap-3"
              >
                <span>Hi!</span>
                <span
                  aria-hidden="true"
                  className="inline-block w-10 h-[3px] bg-[#e7472b]/40 mt-2"
                />
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16, ease: EASE_OUT_EXPO }}
                className="text-2xl sm:text-3xl lg:text-[2.3rem] tracking-[0.08em] leading-[1.3] pt-2"
              >
                <span className="font-normal text-[#e7472b]">my name is </span>
                <span className="font-bold text-[#2f355c]">{PERSONAL_INFO.name}</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.22, ease: EASE_OUT_EXPO }}
                className="text-lg sm:text-xl lg:text-[1.45rem] font-normal text-[#e7472b] tracking-[0.06em] leading-snug pt-0.5"
              >
                I engineer data into intelligence.
              </motion.p>
            </div>

            {/* Crisp Editorial Bio */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: EASE_OUT_EXPO }}
              className="text-[15px] sm:text-base text-[#4a5070] font-light tracking-[0.04em] leading-[1.8] max-w-[460px] mb-9"
            >
              I&apos;m a Data Engineering Intern at{' '}
              <strong className="font-semibold text-[#2f355c] whitespace-nowrap">Aptean (TLX)</strong> &amp; B.Tech AI &amp; Data Science scholar from India — focused on high-throughput{' '}
              <strong className="font-medium text-[#2f355c] whitespace-nowrap">T&#8209;SQL pipelines</strong> and autonomous{' '}
              <strong className="font-medium text-[#2f355c] whitespace-nowrap">MCP AI agents</strong>.
            </motion.p>

            {/* Signature CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34, ease: EASE_OUT_EXPO }}
              className="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-12"
            >
              <button
                onClick={() => scrollTo('contact')}
                className="btn-editorial-primary w-full sm:w-auto px-8 py-4 text-[12px] font-bold uppercase tracking-[0.22em] cursor-pointer inline-flex items-center justify-center gap-2.5"
              >
                <span>Get in Touch</span>
                <ArrowRight size={15} />
              </button>

              <button
                onClick={openResume}
                className="w-full sm:w-auto px-7 py-4 border border-[#2f355c]/30 bg-white/70 hover:bg-white hover:border-[#2f355c] text-[#2f355c] rounded-[2px] text-[12px] font-semibold uppercase tracking-[0.2em] transition-all cursor-pointer inline-flex items-center justify-center gap-2"
              >
                <FileText size={14} className="text-[#e7472b]" />
                <span>Official Resume</span>
              </button>
            </motion.div>

            {/* Minimal Blueprint Metrics Strip */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.42, ease: EASE_OUT_EXPO }}
              className="w-full grid grid-cols-2 sm:grid-cols-4 gap-5 pt-7 border-t border-[#2f355c]/14"
            >
              {KEY_METRICS.map((metric) => (
                <div key={metric.label} className="flex flex-col gap-0.5">
                  <span className="text-xl sm:text-2xl font-bold text-[#2f355c] tracking-tight font-mono tabular-nums">
                    {metric.value === '8.95' ? (
                      <CountUp to={8.95} decimals={2} duration={1.1} />
                    ) : metric.value === '300+' ? (
                      <CountUp to={300} suffix="+" duration={1.2} />
                    ) : (
                      metric.value
                    )}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#e7472b] font-semibold">
                    {metric.label}
                  </span>
                  <span className="text-[11px] text-[#4a5070] font-light">
                    {metric.subtext}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column — Editorial Framed Portrait of Tharun */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.72, delay: 0.14, ease: EASE_OUT_EXPO }}
            className="lg:col-span-6 xl:col-span-6 flex justify-center lg:justify-end"
          >
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              className="relative w-full max-w-[380px] sm:max-w-[420px] xl:max-w-[440px]"
            >
              {/* Symmetric Architectural Blueprint Offset Backplate */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-3.5 -right-3.5 w-full h-full border border-[#2f355c]/20 bg-white/55 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-3.5 -left-3.5 w-24 h-24 bg-graph-paper border border-[#2f355c]/18 pointer-events-none"
              />

              {/* Primary Portrait Frame with Aligned Corner Marks */}
              <div className="relative bg-white p-3 sm:p-3.5 border border-[#2f355c]/16 shadow-[0_24px_60px_-28px_rgba(47,53,92,0.28)] group">
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#e7472b] z-20"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#e7472b] z-20"
                />

                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#e9e6df]">
                  <Image
                    src="/IMG_6954.jpg"
                    alt="Tharun S — Data Engineering Intern at Aptean (TLX)"
                    fill
                    priority
                    sizes="(max-width: 768px) 90vw, 440px"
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
                    <p className="text-[10px] font-mono tracking-[0.1em] text-[#4a5070] flex items-center gap-1 mt-0.5 tabular-nums">
                      <MapPin size={10} className="text-[#e7472b]" />
                      Coimbatore, IN{istTime ? ` · ${istTime}` : ''}
                    </p>
                  </div>
                  <span className="font-typewriter text-lg text-[#2f355c]/75 leading-none">
                    ts.26
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Subtle Desktop Scroll Cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="hidden lg:flex justify-center pt-10"
        >
          <button
            onClick={() => scrollTo('skills')}
            className="inline-flex flex-col items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.24em] text-[#4a5070] hover:text-[#e7472b] transition-colors cursor-pointer"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            >
              <ArrowDown size={13} />
            </motion.span>
          </button>
        </motion.div>
      </div>
    </section>
  );
};
