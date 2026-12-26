'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Eye, X, Code2, ExternalLink, Loader2 } from 'lucide-react';
import { CERTIFICATIONS, PERSONAL_INFO, PROFESSIONAL_TRAITS } from '@/lib/data';
import { useModalA11y } from '@/lib/useModalA11y';
import { CountUp } from './CountUp';

export const CredentialsSection = () => {
  const [activeCertModal, setActiveCertModal] = useState<string | null>(null);
  const [certLoaded, setCertLoaded] = useState(false);
  const certDialogRef = useRef<HTMLDivElement>(null);

  const openCert = (url: string) => {
    setCertLoaded(false);
    setActiveCertModal(url);
  };

  useModalA11y(Boolean(activeCertModal), () => setActiveCertModal(null), certDialogRef);

  return (
    <>
      <section id="credentials" className="w-full bg-[#f7f5f1] py-20 sm:py-24">
        <div className="max-w-[1380px] mx-auto px-6 md:px-12 lg:pl-28 lg:pr-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45 }}
            className="mb-12"
          >
            <p className="text-[11px] font-mono uppercase tracking-[0.26em] text-[#e7472b] mb-2">
              04 / Verified Honors
            </p>
            <h2 className="text-2xl sm:text-[2rem] font-bold uppercase tracking-[0.16em] text-[#000000] leading-tight">
              Credentials &amp; Highlights
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Certifications */}
            {CERTIFICATIONS.map((cert, idx) => (
              <motion.article
                key={cert.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="lg:col-span-4 editorial-card p-7 flex flex-col justify-between min-h-[300px]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div className="w-10 h-10 bg-[#f7f5f1] border border-[#2f355c]/15 rounded-[2px] flex items-center justify-center text-[#e7472b]">
                      <Award size={19} />
                    </div>
                    <button
                      onClick={() => openCert(cert.credentialUrl)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-transparent hover:border-[#e7472b]/40 rounded-[2px] text-[11px] font-mono uppercase tracking-[0.14em] text-[#2f355c] hover:text-[#e7472b] transition-colors cursor-pointer"
                    >
                      <Eye size={14} />
                      <span>View</span>
                    </button>
                  </div>

                  {/* Consistent min-height so titles align horizontally across sibling cards */}
                  <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#e7472b] font-bold mb-2 min-h-[2.4rem] flex items-start leading-snug">
                    {cert.distinction}
                  </p>
                  <h3 className="text-lg font-bold text-[#2f355c] tracking-[0.03em] mb-1">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-mono text-[#4a5070] mb-4">{cert.issuer}</p>
                  <p className="text-[13.5px] text-[#4a5070] font-light leading-[1.7]">
                    {cert.description}
                  </p>
                </div>

                <div className="pt-4 mt-5 border-t border-[#2f355c]/10 flex items-center justify-between gap-3 text-[10px] font-mono text-[#4a5070]">
                  <span className="shrink-0">{cert.period}</span>
                  <span className="uppercase tracking-[0.14em] text-[#e7472b] font-semibold">
                    Verified ✓
                  </span>
                </div>
              </motion.article>
            ))}

            {/* LeetCode Spotlight Card */}
            <motion.a
              href={PERSONAL_INFO.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="lg:col-span-4 bg-[#2f355c] text-white border border-[#2f355c] rounded-[2px] p-7 flex flex-col justify-between min-h-[300px] group hover:bg-[#1f2442] hover:shadow-[0_18px_40px_-24px_rgba(47,53,92,0.5)] transition-all"
            >
              <div>
                <div className="flex items-start justify-between mb-6">
                  <div className="w-10 h-10 bg-white/10 border border-white/20 rounded-[2px] flex items-center justify-center text-[#f6bd8f]">
                    <Code2 size={19} />
                  </div>
                  <ExternalLink
                    size={17}
                    className="text-white/60 group-hover:text-[#e7472b] transition-colors"
                  />
                </div>
                <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#f6bd8f] mb-1">
                  Problem Solving
                </p>
                <p className="text-5xl font-bold font-mono tracking-tight text-white mb-2">
                  <CountUp to={300} suffix="+" duration={1.1} />
                </p>
                <p className="text-sm font-medium tracking-[0.06em] uppercase text-white/90 mb-3">
                  LeetCode Problems Solved
                </p>
                <p className="text-[13px] font-light text-white/75 leading-[1.7]">
                  Consistent practice across Arrays, Trees, Dynamic Programming, Graphs, and SQL query optimization.
                </p>
              </div>

              <div className="pt-4 mt-5 border-t border-white/15 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.18em] text-[#f6bd8f]">
                <span>Open Profile</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </motion.a>
          </div>

          {/* Minimal Engineering Principles Strip */}
          <div className="mt-10 pt-8 border-t border-[#2f355c]/12 flex flex-wrap items-center gap-x-6 gap-y-2.5">
            <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#e7472b] font-bold">
              Engineering Focus:
            </span>
            {PROFESSIONAL_TRAITS.map((trait) => (
              <span
                key={trait}
                className="text-[12px] font-light tracking-[0.05em] text-[#2f355c]/80"
              >
                {trait}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Official Certificate Lightbox Modal */}
      <AnimatePresence>
        {activeCertModal && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Official Certificate Preview"
            className="fixed inset-0 z-[10000] flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveCertModal(null)}
              className="absolute inset-0 bg-[#2f355c]/70 backdrop-blur-sm"
            />
            <motion.div
              ref={certDialogRef}
              tabIndex={-1}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-4xl max-h-[86vh] flex flex-col bg-white border border-[#2f355c]/25 rounded-[2px] shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between px-6 py-4 bg-[#f7f5f1] border-b border-[#2f355c]/12 shrink-0">
                <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#2f355c] font-bold">
                  Official Certificate Preview
                </span>
                <button
                  onClick={() => setActiveCertModal(null)}
                  className="p-1.5 text-[#2f355c] hover:text-[#e7472b] cursor-pointer"
                  aria-label="Close certificate preview"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="relative p-4 sm:p-6 bg-white flex items-center justify-center flex-1 overflow-auto min-h-[300px]">
                {!certLoaded && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#f7f5f1]/60 z-10">
                    <Loader2 size={24} className="animate-spin text-[#e7472b]" />
                    <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#4a5070]">
                      Loading certificate...
                    </span>
                  </div>
                )}
                <div className="relative w-full aspect-[4/3] max-w-3xl">
                  <Image
                    src={activeCertModal}
                    alt="Verified Certificate"
                    fill
                    priority
                    loading="eager"
                    sizes="(max-width: 768px) 95vw, 800px"
                    onLoad={() => setCertLoaded(true)}
                    className={`object-contain transition-opacity duration-300 ${
                      certLoaded ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

/* Kept exported for backwards compatibility if referenced anywhere */
export const EducationSection = () => null;
