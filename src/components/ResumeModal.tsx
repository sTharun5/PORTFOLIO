'use client';

import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer, Mail, Phone, Linkedin, Check, Copy, FileText } from 'lucide-react';
import { PERSONAL_INFO, EXPERIENCE, FEATURED_PROJECTS } from '@/lib/data';
import { useModalA11y } from '@/lib/useModalA11y';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  useModalA11y(isOpen, onClose, dialogRef);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Official Resume"
          className="fixed inset-0 z-[10000] flex items-center justify-center p-4 sm:p-8 lg:p-10"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#2f355c]/65 backdrop-blur-sm"
          />

          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 18 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="relative w-full max-w-4xl max-h-[84vh] bg-white border border-[#2f355c]/25 rounded-[2px] shadow-2xl flex flex-col overflow-hidden text-[#2f355c] my-auto"
          >
            {/* Header Toolbar */}
            <div className="no-print flex items-center justify-between px-6 py-4 bg-[#f7f5f1] border-b border-[#2f355c]/14 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-[2px] bg-[#2f355c] flex items-center justify-center text-white">
                  <FileText size={16} />
                </div>
                <div>
                  <h3 className="font-bold text-[#2f355c] text-sm tracking-[0.04em]">
                    Tharun S — Official Resume
                  </h3>
                  <p className="text-[11px] text-[#4a5070] font-mono">
                    Data Engineering &amp; GenAI Systems
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrint}
                  className="btn-editorial-primary flex items-center gap-1.5 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] cursor-pointer"
                  title="Print or Save as PDF"
                >
                  <Printer size={13} />
                  <span className="hidden sm:inline">Print / PDF</span>
                </button>
                <button
                  onClick={onClose}
                  className="p-2 text-[#2f355c] hover:text-[#e7472b] transition-colors cursor-pointer"
                  aria-label="Close resume modal"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Scrollable Printable Document */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-10 space-y-7 text-sm leading-relaxed custom-scrollbar bg-white">
              <div className="text-center pb-5 border-b-2 border-[#2f355c]">
                <h1 className="text-3xl sm:text-4xl font-bold text-[#2f355c] tracking-[0.12em] uppercase mb-2">
                  {PERSONAL_INFO.name}
                </h1>
                <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-[#4a5070] font-mono">
                  <span className="flex items-center gap-1">
                    <Phone size={12} className="text-[#e7472b]" /> {PERSONAL_INFO.phoneFormatted}
                  </span>
                  <span>•</span>
                  <button
                    onClick={handleCopyEmail}
                    className="flex items-center gap-1 hover:text-[#e7472b] transition-colors text-[#2f355c] underline underline-offset-2 cursor-pointer"
                  >
                    <Mail size={12} className="text-[#e7472b]" /> {PERSONAL_INFO.email}
                    {copiedEmail ? <Check size={12} className="text-emerald-600" /> : <Copy size={11} />}
                  </button>
                  <span>•</span>
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 hover:text-[#e7472b] transition-colors text-[#2f355c]"
                  >
                    <Linkedin size={12} className="text-[#e7472b]" /> linkedin.com/in/tharuntech
                  </a>
                  <span>•</span>
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#e7472b] transition-colors text-[#2f355c]"
                  >
                    github.com/sTharun5
                  </a>
                </div>
              </div>

              <section>
                <h2 className="text-[11px] font-mono font-bold uppercase tracking-[0.24em] text-[#e7472b] mb-2.5 pb-1 border-b border-[#2f355c]/15">
                  Professional Summary
                </h2>
                <p className="text-[#2f355c]/90 text-sm leading-relaxed font-light">
                  {PERSONAL_INFO.summary}
                </p>
              </section>

              <section>
                <h2 className="text-[11px] font-mono font-bold uppercase tracking-[0.24em] text-[#e7472b] mb-3 pb-1 border-b border-[#2f355c]/15">
                  Professional Experience
                </h2>
                {EXPERIENCE.map((exp, idx) => (
                  <div key={idx} className="space-y-2.5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                      <div className="font-bold text-[#2f355c] text-base">
                        {exp.role} <span className="text-[#e7472b]">|</span> {exp.company}
                      </div>
                      <div className="font-mono text-xs text-[#4a5070]">{exp.period}</div>
                    </div>
                    <ul className="space-y-1.5 text-[#2f355c]/85 text-xs sm:text-sm list-disc pl-5 font-light">
                      {exp.impactAreas
                        .flatMap((area) => area.points)
                        .map((point, pIdx) => (
                          <li key={pIdx} className="leading-relaxed">
                            {point}
                          </li>
                        ))}
                    </ul>
                  </div>
                ))}
              </section>

              <section>
                <h2 className="text-[11px] font-mono font-bold uppercase tracking-[0.24em] text-[#e7472b] mb-2.5 pb-1 border-b border-[#2f355c]/15">
                  Technical Skills
                </h2>
                <div className="space-y-1.5 text-xs sm:text-sm font-light text-[#2f355c]/90">
                  <div>
                    <strong className="font-semibold text-[#2f355c]">Data Engineering:</strong>{' '}
                    SQL Server, T-SQL, Stored Procedures, Database Views, Data Synchronization, Joins, Indexing, Query Optimization, Data Validation
                  </div>
                  <div>
                    <strong className="font-semibold text-[#2f355c]">Data &amp; Platforms:</strong>{' '}
                    Microsoft Fabric, AWS (EC2, S3, RDS MySQL)
                  </div>
                  <div>
                    <strong className="font-semibold text-[#2f355c]">GenAI &amp; Integration:</strong>{' '}
                    Model Context Protocol (MCP), AI Agents, GenAI Scenarios, Prompt and Business-Rule Design, RapidOCR, ONNX Runtime
                  </div>
                  <div>
                    <strong className="font-semibold text-[#2f355c]">Programming &amp; Tools:</strong>{' '}
                    Python, Java, MySQL, JDBC, React.js, Node.js, Express.js, GitHub
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-[11px] font-mono font-bold uppercase tracking-[0.24em] text-[#e7472b] mb-3 pb-1 border-b border-[#2f355c]/15">
                  Key Engineering Projects
                </h2>
                <div className="space-y-4">
                  {FEATURED_PROJECTS.map((proj, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="font-bold text-[#2f355c] text-sm">
                        {proj.title}{' '}
                        <span className="font-mono text-xs font-normal text-[#4a5070]">
                          | {proj.stack.join(', ')}
                        </span>
                      </div>
                      <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-[#2f355c]/85 font-light">
                        {proj.highlights.map((h, hIdx) => (
                          <li key={hIdx}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="text-[11px] font-mono font-bold uppercase tracking-[0.24em] text-[#e7472b] mb-2.5 pb-1 border-b border-[#2f355c]/15">
                  Certifications &amp; Leadership
                </h2>
                <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-[#2f355c]/85 font-light">
                  <li>
                    <strong className="font-semibold text-[#2f355c]">NPTEL Programming in Java</strong> — 97%, Elite + Top 1% among 16,000+ candidates (Jan–Apr 2025, IIT Kharagpur)
                  </li>
                  <li>
                    <strong className="font-semibold text-[#2f355c]">Java Trainer</strong> — Supported junior students preparing for Oracle Java certifications and coding interviews
                  </li>
                  <li>
                    <strong className="font-semibold text-[#2f355c]">C Programming Core</strong> — Comprehensive systems programming and memory mastery
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-[11px] font-mono font-bold uppercase tracking-[0.24em] text-[#e7472b] mb-2.5 pb-1 border-b border-[#2f355c]/15">
                  Education
                </h2>
                <div className="space-y-2 text-xs sm:text-sm text-[#2f355c]/90 font-light">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                    <div>
                      <strong className="font-semibold text-[#2f355c]">B.Tech, Artificial Intelligence and Data Science</strong> — Bannari Amman Institute of Technology
                    </div>
                    <div className="font-mono text-xs text-[#e7472b] font-semibold">2022 – 2026 | CGPA: 8.95</div>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                    <div>
                      <strong className="font-semibold text-[#2f355c]">Class XII (PCMC)</strong> — Alvas PU College, Mangalore
                    </div>
                    <div className="font-mono text-xs text-[#4a5070]">2021 – 2022 | 89%</div>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                    <div>
                      <strong className="font-semibold text-[#2f355c]">Class X (CBSE)</strong> — Rotary Central School, Mangalore
                    </div>
                    <div className="font-mono text-xs text-[#4a5070]">2019 – 2020 | 80%</div>
                  </div>
                </div>
              </section>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
