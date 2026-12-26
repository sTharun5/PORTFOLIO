'use client';

import React, { useEffect, useMemo, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ArrowRight,
  FileText,
  Copy,
  Check,
  Github,
  Linkedin,
  Code2,
  Mail,
  Briefcase,
  Cpu,
  FolderGit2,
  Award,
  X,
} from 'lucide-react';
import { PERSONAL_INFO, NAV_ITEMS, FEATURED_PROJECTS } from '@/lib/data';
import { useModalA11y } from '@/lib/useModalA11y';

interface CommandAction {
  id: string;
  group: string;
  label: string;
  subtitle?: string;
  icon: React.ReactNode;
  run: () => void;
}

interface CommandPaletteProps {
  onOpenResume: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ onOpenResume }) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useModalA11y(open, () => setOpen(false), dialogRef, { autoFocusContainer: false });

  const scrollTo = (id: string) => {
    setOpen(false);
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        const yOffset = -72;
        const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }, 60);
  };

  const copyText = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setToast(`${label} copied`);
    setTimeout(() => {
      setToast(null);
      setOpen(false);
    }, 900);
  };

  const actions: CommandAction[] = useMemo(
    () => [
      {
        id: 'nav-skills',
        group: 'Navigate',
        label: 'Skills & Tech Stack',
        subtitle: "I'm good at this",
        icon: <Cpu size={15} />,
        run: () => scrollTo('skills'),
      },
      {
        id: 'nav-projects',
        group: 'Navigate',
        label: 'My Work / Projects',
        subtitle: `${FEATURED_PROJECTS.length} featured systems`,
        icon: <FolderGit2 size={15} />,
        run: () => scrollTo('projects'),
      },
      {
        id: 'nav-experience',
        group: 'Navigate',
        label: 'Experience & Journey',
        subtitle: 'Aptean (TLX) · Coimbatore',
        icon: <Briefcase size={15} />,
        run: () => scrollTo('experience'),
      },
      {
        id: 'nav-credentials',
        group: 'Navigate',
        label: 'Credentials & Highlights',
        subtitle: 'NPTEL Top 1% · 300+ LeetCode',
        icon: <Award size={15} />,
        run: () => scrollTo('credentials'),
      },
      {
        id: 'nav-contact',
        group: 'Navigate',
        label: 'Contact Me',
        subtitle: PERSONAL_INFO.email,
        icon: <Mail size={15} />,
        run: () => scrollTo('contact'),
      },
      {
        id: 'act-resume',
        group: 'Quick Actions',
        label: 'Open Official Resume',
        subtitle: 'View & Print PDF',
        icon: <FileText size={15} />,
        run: () => {
          setOpen(false);
          onOpenResume();
        },
      },
      {
        id: 'act-copy-email',
        group: 'Quick Actions',
        label: 'Copy Email Address',
        subtitle: PERSONAL_INFO.email,
        icon: <Copy size={15} />,
        run: () => copyText(PERSONAL_INFO.email, 'Email'),
      },
      {
        id: 'act-copy-phone',
        group: 'Quick Actions',
        label: 'Copy Phone Number',
        subtitle: PERSONAL_INFO.phoneFormatted,
        icon: <Copy size={15} />,
        run: () => copyText(PERSONAL_INFO.phone, 'Phone'),
      },
      {
        id: 'ext-github',
        group: 'Profiles',
        label: 'GitHub',
        subtitle: 'github.com/sTharun5',
        icon: <Github size={15} />,
        run: () => {
          window.open(PERSONAL_INFO.github, '_blank', 'noopener,noreferrer');
          setOpen(false);
        },
      },
      {
        id: 'ext-linkedin',
        group: 'Profiles',
        label: 'LinkedIn',
        subtitle: 'linkedin.com/in/tharuntech',
        icon: <Linkedin size={15} />,
        run: () => {
          window.open(PERSONAL_INFO.linkedin, '_blank', 'noopener,noreferrer');
          setOpen(false);
        },
      },
      {
        id: 'ext-leetcode',
        group: 'Profiles',
        label: 'LeetCode',
        subtitle: '300+ Problems Solved',
        icon: <Code2 size={15} />,
        run: () => {
          window.open(PERSONAL_INFO.leetcode, '_blank', 'noopener,noreferrer');
          setOpen(false);
        },
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [onOpenResume, NAV_ITEMS]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        (a.subtitle && a.subtitle.toLowerCase().includes(q)) ||
        a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    const onCustomOpen = () => setOpen(true);

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('open-command-palette', onCustomOpen);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('open-command-palette', onCustomOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!filtered.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      filtered[activeIndex]?.run();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Quick command palette"
          className="no-print fixed inset-0 z-[10005] flex items-start justify-center pt-[12vh] p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-[#2f355c]/55 backdrop-blur-sm"
          />

          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            initial={{ opacity: 0, y: -14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-xl bg-white border border-[#2f355c]/25 rounded-[2px] shadow-2xl overflow-hidden"
          >
            {/* Search Bar */}
            <div className="flex items-center gap-3 px-4 py-3.5 bg-[#f7f5f1] border-b border-[#2f355c]/14">
              <Search size={16} className="text-[#e7472b] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Jump to section, copy email, open resume..."
                className="flex-1 bg-transparent text-sm text-[#2f355c] placeholder:text-[#4a5070]/70 focus:outline-none font-sans tracking-[0.02em]"
              />
              <button
                onClick={() => setOpen(false)}
                className="p-1 text-[#4a5070] hover:text-[#e7472b] cursor-pointer"
                aria-label="Close command palette"
              >
                <X size={16} />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[340px] overflow-y-auto custom-scrollbar p-2">
              {filtered.length === 0 ? (
                <p className="text-xs font-mono text-[#4a5070] text-center py-8">
                  No matching commands for &ldquo;{query}&rdquo;
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  const showGroup = idx === 0 || filtered[idx - 1].group !== item.group;
                  return (
                    <React.Fragment key={item.id}>
                      {showGroup && (
                        <p className="px-3 pt-3 pb-1 text-[9px] font-mono uppercase tracking-[0.22em] text-[#e7472b] font-bold">
                          {item.group}
                        </p>
                      )}
                      <button
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={item.run}
                        className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-[2px] text-left transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[#2f355c] text-white'
                            : 'text-[#2f355c] hover:bg-[#f7f5f1]'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className={isActive ? 'text-[#f6bd8f]' : 'text-[#2f355c]/70'}>
                            {item.icon}
                          </span>
                          <div className="min-w-0">
                            <p className="text-[13px] font-medium truncate">{item.label}</p>
                            {item.subtitle && (
                              <p
                                className={`text-[10px] font-mono truncate ${
                                  isActive ? 'text-white/75' : 'text-[#4a5070]'
                                }`}
                              >
                                {item.subtitle}
                              </p>
                            )}
                          </div>
                        </div>
                        <ArrowRight
                          size={13}
                          className={isActive ? 'text-[#f6bd8f] shrink-0' : 'text-transparent shrink-0'}
                        />
                      </button>
                    </React.Fragment>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="px-4 py-2.5 bg-[#f7f5f1] border-t border-[#2f355c]/12 flex items-center justify-between text-[10px] font-mono text-[#4a5070]">
              {toast ? (
                <span className="text-emerald-700 font-semibold flex items-center gap-1.5">
                  <Check size={12} /> {toast}
                </span>
              ) : (
                <span className="flex items-center gap-3">
                  <span>↑↓ navigate</span>
                  <span>↵ select</span>
                  <span>esc close</span>
                </span>
              )}
              <span className="uppercase tracking-[0.14em] text-[#2f355c]/70">ts.26</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
