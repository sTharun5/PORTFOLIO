'use client';

import React, { useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Github,
  ExternalLink,
  X,
  CheckCircle2,
  Workflow,
  ArrowUpRight,
} from 'lucide-react';
import { FEATURED_PROJECTS, ARCHIVED_PROJECTS } from '@/lib/data';
import { useModalA11y } from '@/lib/useModalA11y';

type ProjectItem = {
  title: string;
  tagline: string;
  category: string;
  description: string;
  architecture?: string;
  highlights?: string[];
  stack: string[];
  github?: string;
  url?: string;
  metrics?: string;
  status?: string;
  featured: boolean;
};

const ALL_PROJECTS: ProjectItem[] = [
  ...FEATURED_PROJECTS.map((p) => ({ ...p, featured: true })),
  ...ARCHIVED_PROJECTS.map((p) => ({
    ...p,
    category: 'Experiments & Utilities',
    featured: false,
  })),
];

const FILTERS = ['All', 'Featured', 'GenAI & Data', 'Cloud & CV', 'Full-Stack & Java'];

export const ProjectsSection = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useModalA11y(Boolean(selectedProject), () => setSelectedProject(null), modalRef);

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'All') return ALL_PROJECTS.slice(0, 6);
    if (activeFilter === 'Featured') return ALL_PROJECTS.filter((p) => p.featured);
    if (activeFilter === 'GenAI & Data') {
      return ALL_PROJECTS.filter(
        (p) =>
          p.category.toLowerCase().includes('genai') ||
          p.stack.some((s) => ['MCP', 'RapidOCR', 'SQL Server'].includes(s))
      );
    }
    if (activeFilter === 'Cloud & CV') {
      return ALL_PROJECTS.filter(
        (p) =>
          p.category.toLowerCase().includes('vision') ||
          p.stack.some((s) => ['OpenCV', 'EasyOCR', 'MediaPipe', 'AWS EC2'].includes(s))
      );
    }
    return ALL_PROJECTS.filter(
      (p) =>
        p.category.toLowerCase().includes('full-stack') ||
        p.category.toLowerCase().includes('java') ||
        p.stack.some((s) => ['React', 'Java', 'Node.js', 'JavaScript'].includes(s))
    );
  }, [activeFilter]);

  return (
    <>
      <section id="projects" className="w-full bg-[#f7f5f1] py-20 sm:py-24">
        <div className="max-w-[1380px] mx-auto px-6 md:px-12 lg:pl-28 lg:pr-16">
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.26em] text-[#e7472b] mb-2">
                02 / Selected Systems
              </p>
              <h2 className="text-2xl sm:text-[2rem] font-bold uppercase tracking-[0.16em] text-[#000000] leading-tight">
                Things I Worked On
              </h2>
            </div>

            {/* Clean Editorial Filter Tabs */}
            <div role="group" aria-label="Filter projects" className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {FILTERS.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(filter)}
                    className={`relative pb-1.5 text-[11px] font-mono uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[#e7472b] font-bold'
                        : 'text-[#4a5070] hover:text-[#2f355c]'
                    }`}
                  >
                    {filter}
                    {isActive && (
                      <motion.span
                        layoutId="projectFilterUnderline"
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-[#e7472b]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Signature 3×2 Crisp Pure-White Card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, idx) => (
                <motion.article
                  key={project.title}
                  layout
                  role="button"
                  tabIndex={0}
                  aria-label={`View details for ${project.title}`}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, delay: idx * 0.04 }}
                  onClick={() => setSelectedProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  className="editorial-card group flex flex-col justify-between min-h-[340px] p-7 cursor-pointer relative"
                >
                  <div>
                    {/* Top Row: Index Number + Category + External/GitHub Icon */}
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-[11px] font-bold text-[#e7472b]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="w-4 h-[1px] bg-[#2f355c]/25" />
                        <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#4a5070]">
                          {project.featured ? project.status || 'Featured' : 'Archive'}
                        </span>
                      </div>

                      <div
                        className="flex items-center gap-2.5 shrink-0"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} GitHub`}
                            title="View Source on GitHub"
                            className="text-[#2f355c] hover:text-[#e7472b] transition-colors"
                          >
                            <Github size={19} strokeWidth={1.8} />
                          </a>
                        )}
                        {project.url && (
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} Live Demo`}
                            title="Open Live Demo"
                            className="text-[#2f355c] hover:text-[#e7472b] transition-colors"
                          >
                            <ExternalLink size={19} strokeWidth={1.8} />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-[1.35rem] font-normal text-[#000000] group-hover:text-[#2f355c] tracking-[0.06em] leading-snug mb-3 transition-colors">
                      {project.title}
                    </h3>

                    {project.metrics && (
                      <span className="inline-block mb-3 px-2 py-0.5 bg-[#e7472b]/8 border border-[#e7472b]/25 rounded-[2px] text-[10px] font-mono font-semibold uppercase tracking-[0.12em] text-[#e7472b]">
                        {project.metrics}
                      </span>
                    )}

                    {/* Concise Editorial Copy */}
                    <p className="text-[14px] font-light text-[#2f355c]/85 leading-[1.7] tracking-[0.025em] line-clamp-4">
                      {project.description}
                    </p>
                  </div>

                  {/* Bottom Muted Plain-Text Stack List (Tim Gesemann Signature) */}
                  <div className="pt-6 mt-auto flex flex-col gap-3">
                    <div className="flex flex-wrap gap-x-3 gap-y-1 text-[12px] font-light tracking-[0.08em] text-[#000000]/45">
                      {project.stack.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[#2f355c]/8">
                      <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#2f355c]/65 group-hover:text-[#e7472b] transition-colors">
                        Inspect Architecture
                      </span>
                      <ArrowUpRight
                        size={15}
                        className="text-[#2f355c]/50 group-hover:text-[#e7472b] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                      />
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Case-Study Detail Modal (Upgrade Over Tim's Static Cards) */}
      <AnimatePresence>
        {selectedProject && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
            className="fixed inset-0 z-[10000] flex items-center justify-center p-4 sm:p-8 lg:p-10"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-[#2f355c]/65 backdrop-blur-sm"
            />
            <motion.div
              ref={modalRef}
              tabIndex={-1}
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-2xl max-h-[82vh] overflow-y-auto custom-scrollbar bg-white border border-[#2f355c]/20 rounded-[2px] shadow-2xl p-6 sm:p-9 my-auto"
            >
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-6 right-6 p-2 text-[#2f355c] hover:text-[#e7472b] border border-[#2f355c]/15 rounded-[2px] cursor-pointer"
              >
                <X size={18} />
              </button>

              <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#e7472b] mb-2">
                {selectedProject.category}
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#2f355c] tracking-[0.04em] pr-10 mb-2">
                {selectedProject.title}
              </h3>
              <p className="text-xs font-mono text-[#4a5070] mb-6">
                {selectedProject.tagline}
              </p>

              <p className="text-[15px] text-[#2f355c]/90 font-light leading-[1.8] mb-6">
                {selectedProject.description}
              </p>

              {selectedProject.architecture && (
                <div className="p-4 sm:p-5 bg-[#f7f5f1] border-l-2 border-[#e7472b] mb-6">
                  <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#2f355c] font-bold flex items-center gap-2 mb-2">
                    <Workflow size={13} className="text-[#e7472b]" />
                    Pipeline Architecture
                  </p>
                  <p className="text-xs font-mono text-[#2f355c]/85 leading-relaxed">
                    {selectedProject.architecture}
                  </p>
                </div>
              )}

              {selectedProject.highlights && selectedProject.highlights.length > 0 && (
                <div className="mb-7 space-y-2.5">
                  <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#4a5070] mb-2">
                    Key Engineering Highlights
                  </p>
                  {selectedProject.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-sm text-[#2f355c]/90 font-light">
                      <CheckCircle2 size={15} className="text-[#e7472b] shrink-0 mt-1" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-2 mb-8 pt-4 border-t border-[#2f355c]/10">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 bg-[#f7f5f1] border border-[#2f355c]/15 rounded-[2px] text-[11px] font-mono text-[#2f355c]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-editorial-primary inline-flex items-center gap-2 px-6 py-3 text-[11px] font-bold uppercase tracking-[0.2em]"
                  >
                    <Github size={14} />
                    <span>View Source</span>
                  </a>
                )}
                {selectedProject.url && (
                  <a
                    href={selectedProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 border border-[#2f355c] text-[#2f355c] hover:text-[#e7472b] hover:border-[#e7472b] rounded-[2px] text-[11px] font-bold uppercase tracking-[0.2em] transition-colors"
                  >
                    <ExternalLink size={14} />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
