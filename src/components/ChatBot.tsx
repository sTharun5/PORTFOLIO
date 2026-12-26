'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Send,
  Bot,
  User,
  Github,
  Linkedin,
  ExternalLink,
  ArrowUpRight,
  Zap,
  GraduationCap,
  Sparkles,
  CheckCircle2,
  MessageSquare,
  Copy,
  Check,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { PERSONAL_INFO } from '@/lib/data';
import { SourceCitation } from '@/lib/rag/types';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  citations?: SourceCitation[];
}

const QUICK_PROMPTS = [
  { label: 'Aptean MCP Server', prompt: 'Tell me about the Model Context Protocol (MCP) server Tharun built at Aptean.' },
  { label: 'AI Freight Audit Agent', prompt: 'Explain the architecture of Tharun’s AI Freight Audit Agent project.' },
  { label: 'NPTEL Java (97%)', prompt: 'How did Tharun achieve Top 1% in NPTEL Java at IIT Kharagpur?' },
  { label: 'Enterprise SQL Expertise', prompt: 'What are Tharun’s core enterprise SQL Server and T-SQL capabilities?' },
];

const ThinkingIndicator = () => (
  <div className="flex flex-col gap-2 px-4 py-3 bg-white rounded-[2px] border border-[#2f355c]/15 w-fit">
    <div className="flex items-center gap-2">
      <Bot size={13} className="text-[#e7472b] animate-pulse" />
      <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#4a5070]">
        Retrieving context
      </span>
    </div>
    <div className="flex gap-1.5">
      <motion.div
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ repeat: Infinity, duration: 1.1 }}
        className="w-2 h-2 rounded-full bg-[#2f355c]"
      />
      <motion.div
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ repeat: Infinity, duration: 1.1, delay: 0.2 }}
        className="w-2 h-2 rounded-full bg-[#e7472b]"
      />
      <motion.div
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ repeat: Infinity, duration: 1.1, delay: 0.4 }}
        className="w-2 h-2 rounded-full bg-[#2f355c]"
      />
    </div>
  </div>
);

const ActionCard = ({
  href,
  type,
}: {
  href: string;
  type: 'github' | 'linkedin' | 'link' | 'cert';
}) => {
  const isGithub = type === 'github' || href.includes('github.com');
  const isLinkedin = type === 'linkedin' || href.includes('linkedin.com');
  const isCert =
    type === 'cert' ||
    href.includes('certificate') ||
    href.includes('pdf') ||
    href.includes('png') ||
    href.includes('nptel') ||
    href.includes('udemy');

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-between p-3 mt-2 bg-[#f7f5f1] border border-[#2f355c]/18 hover:border-[#e7472b] rounded-[2px] transition-all group no-underline"
    >
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-[2px] bg-[#2f355c] text-white flex items-center justify-center">
          {isGithub ? (
            <Github size={15} />
          ) : isLinkedin ? (
            <Linkedin size={15} />
          ) : isCert ? (
            <GraduationCap size={15} />
          ) : (
            <ExternalLink size={15} />
          )}
        </div>
        <div className="flex flex-col">
          <span className="text-[9px] font-mono uppercase tracking-[0.18em] text-[#4a5070]">
            {isGithub ? 'Repository' : isLinkedin ? 'LinkedIn' : isCert ? 'Credential' : 'Resource'}
          </span>
          <span className="text-xs font-semibold text-[#2f355c]">
            {isGithub
              ? 'GitHub Profile'
              : isLinkedin
              ? 'Connect on LinkedIn'
              : isCert
              ? 'View Certificate'
              : 'Open Resource'}
          </span>
        </div>
      </div>
      <ArrowUpRight size={15} className="text-[#2f355c] group-hover:text-[#e7472b]" />
    </a>
  );
};

const MessageBubble = ({ msg }: { msg: Message }) => {
  const isAssistant = msg.role === 'assistant';
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(msg.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const renderContent = (content: string) => {
    const urlRegex = /(https?:\/\/[^\s\)]+|\/[^\s\)]+\.(?:pdf|png|jpg))/g;
    return (
      <div className="space-y-2.5">
        {content.split('\n').map((segment, i) => {
          if (segment.match(urlRegex)) {
            return (
              <div key={i} className="space-y-2">
                {segment.split(urlRegex).map((part, j) => {
                  if (part.match(urlRegex)) {
                    const isCert =
                      Boolean(part.match(/\.(pdf|png|jpg)$/)) &&
                      (part.includes('nptel') || part.includes('udemy') || part.includes('cert'));
                    return (
                      <ActionCard
                        key={j}
                        href={part}
                        type={
                          part.includes('github')
                            ? 'github'
                            : part.includes('linkedin')
                            ? 'linkedin'
                            : isCert
                            ? 'cert'
                            : 'link'
                        }
                      />
                    );
                  }
                  return <span key={j}>{part}</span>;
                })}
              </div>
            );
          }

          const boldRegex = /\*\*(.*?)\*\*/g;
          const parts = segment.split(boldRegex);
          return (
            <p key={i} className="leading-relaxed">
              {parts.map((part, j) =>
                j % 2 === 1 ? (
                  <strong
                    key={j}
                    className={isAssistant ? 'font-semibold text-[#2f355c]' : 'font-bold text-white'}
                  >
                    {part}
                  </strong>
                ) : (
                  part
                )
              )}
            </p>
          );
        })}
      </div>
    );
  };

  return (
    <div
      className={cn(
        'flex flex-col gap-1.5 mb-5 w-full',
        isAssistant ? 'items-start' : 'items-end'
      )}
    >
      <div
        className={cn(
          'flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] text-[#4a5070]',
          !isAssistant && 'flex-row-reverse'
        )}
      >
        <div
          className={cn(
            'w-5 h-5 rounded-[2px] flex items-center justify-center',
            isAssistant ? 'bg-[#e7472b] text-white' : 'bg-[#2f355c] text-white'
          )}
        >
          {isAssistant ? <Zap size={11} /> : <User size={11} />}
        </div>
        <span>{isAssistant ? 'Vortex AI' : 'You'}</span>
        {isAssistant && msg.content.trim().length > 0 && (
          <button
            type="button"
            onClick={handleCopy}
            className="ml-1 inline-flex items-center gap-1 text-[9px] text-[#4a5070] hover:text-[#e7472b] transition-colors cursor-pointer"
            aria-label="Copy response"
            title="Copy response"
          >
            {copied ? <Check size={10} className="text-emerald-600" /> : <Copy size={10} />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        )}
      </div>

      <div
        className={cn(
          'max-w-[92%] sm:max-w-[84%] p-4 sm:p-5 rounded-[2px] text-xs sm:text-sm border leading-relaxed',
          isAssistant
            ? 'bg-white border-[#2f355c]/14 text-[#2f355c]/90 font-light'
            : 'bg-[#2f355c] border-[#2f355c] text-white'
        )}
      >
        {renderContent(msg.content)}

        {isAssistant && msg.citations && msg.citations.length > 0 && (
          <div className="mt-4 pt-3 border-t border-[#2f355c]/10 flex flex-col gap-2">
            <div className="flex items-center gap-1.5 text-[9px] font-mono uppercase tracking-[0.18em] text-[#e7472b] font-semibold">
              <Sparkles size={10} />
              <span>Grounded Sources</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {msg.citations.map((cite, cIdx) => {
                const hasLink = Boolean(cite.url);
                return (
                  <a
                    key={cIdx}
                    href={cite.url || '#'}
                    target={hasLink ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      if (!hasLink) e.preventDefault();
                    }}
                    className={cn(
                      'inline-flex items-center gap-1 px-2 py-1 rounded-[2px] border text-[10px] font-mono transition-all no-underline',
                      hasLink
                        ? 'bg-[#f7f5f1] hover:border-[#e7472b] border-[#2f355c]/15 text-[#2f355c]'
                        : 'bg-[#f7f5f1] border-[#2f355c]/10 text-[#4a5070] cursor-default'
                    )}
                  >
                    <CheckCircle2 size={10} className="text-[#e7472b] shrink-0" />
                    <span className="truncate max-w-[200px]">{cite.title}</span>
                    {hasLink && <ArrowUpRight size={10} />}
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: `Hi! I'm **Vortex**, the RAG-grounded assistant for **Tharun S**.\n\nAsk me anything about his **Aptean (TLX) internship**, **Model Context Protocol (MCP) server**, **T-SQL pipelines**, projects, or certifications!`,
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages, isOpen, isLoading]);

  // Close ChatBot drawer on Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleSend = async (overridePrompt?: string) => {
    const textToSend = overridePrompt || input;
    if (!textToSend.trim() || isLoading) return;

    const userMsg: Message = { role: 'user', content: textToSend };
    setMessages((prev) => [...prev, userMsg, { role: 'assistant', content: '', citations: [] }]);
    setInput('');
    setIsLoading(true);

    try {
      const payloadMessages = messages
        .filter((m) => m.content && m.content.trim().length > 0)
        .map((m) => ({ role: m.role, content: m.content }))
        .concat(userMsg);

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: payloadMessages }),
      });

      if (!response.body) throw new Error('Stream unsupported');

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let accumulatedContent = '';
      let accumulatedCitations: SourceCitation[] = [];
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          const trimmed = line.trim();
          if (trimmed.startsWith('data: ')) {
            const rawJson = trimmed.slice(6).trim();
            if (!rawJson) continue;
            try {
              const event = JSON.parse(rawJson);
              if (event.type === 'citations') accumulatedCitations = event.citations || [];
              else if (event.type === 'delta') accumulatedContent += event.text;

              setMessages((prev) => {
                const updated = [...prev];
                const lastIdx = updated.length - 1;
                if (lastIdx >= 0 && updated[lastIdx].role === 'assistant') {
                  updated[lastIdx] = {
                    ...updated[lastIdx],
                    content: accumulatedContent,
                    citations: accumulatedCitations,
                  };
                }
                return updated;
              });
            } catch {
              // ignore malformed SSE chunk
            }
          }
        }
      }

      if (!accumulatedContent.trim()) {
        setMessages((prev) => {
          const updated = [...prev];
          const lastIdx = updated.length - 1;
          if (lastIdx >= 0 && updated[lastIdx].role === 'assistant') {
            updated[lastIdx] = {
              ...updated[lastIdx],
              content: `Tharun S is currently a **Data Engineering Intern at Aptean (TLX)** with an **8.95 CGPA** in B.Tech AI & Data Science. Reach him at **${PERSONAL_INFO.email}**.`,
              citations: accumulatedCitations,
            };
          }
          return updated;
        });
      }
    } catch {
      setMessages((prev) => {
        const updated = [...prev];
        const lastIdx = updated.length - 1;
        if (lastIdx >= 0 && updated[lastIdx].role === 'assistant') {
          updated[lastIdx] = {
            ...updated[lastIdx],
            content: `Connection issue. You can reach Tharun directly at **${PERSONAL_INFO.email}** or call **${PERSONAL_INFO.phoneFormatted}**.`,
          };
        }
        return updated;
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="no-print fixed inset-0 z-[9990] pointer-events-none font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto absolute inset-0 sm:inset-auto sm:bottom-6 sm:right-6 sm:w-[430px] sm:h-[600px] sm:max-h-[82vh] flex flex-col bg-[#f7f5f1] border border-[#2f355c]/25 sm:rounded-[2px] shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="px-5 py-4 bg-[#2f355c] text-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-[2px] bg-[#e7472b] flex items-center justify-center">
                  <Zap size={15} />
                </div>
                <div>
                  <h3 className="text-sm font-bold tracking-[0.06em]">Vortex AI Assistant</h3>
                  <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-white/75">
                    RAG · Grounded in Tharun&apos;s Work
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-white/80 hover:text-white cursor-pointer"
                aria-label="Close AI Assistant"
              >
                <X size={19} />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-grow overflow-y-auto custom-scrollbar px-5 pt-7 pb-5">
              {messages.map((msg, i) => (
                <MessageBubble key={i} msg={msg} />
              ))}

              {isLoading && messages[messages.length - 1]?.content === '' && <ThinkingIndicator />}

              {messages.length <= 2 && !isLoading && (
                <div className="mt-3 pt-3 border-t border-[#2f355c]/12">
                  <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#4a5070] mb-2 block">
                    Suggested Questions:
                  </span>
                  <div className="grid grid-cols-1 gap-1.5">
                    {QUICK_PROMPTS.map((qp) => (
                      <button
                        key={qp.label}
                        onClick={() => handleSend(qp.prompt)}
                        className="text-left px-3 py-2.5 bg-white border border-[#2f355c]/14 hover:border-[#e7472b] rounded-[2px] text-xs text-[#2f355c] flex items-center justify-between transition-colors cursor-pointer"
                      >
                        <span>{qp.label}</span>
                        <ArrowUpRight size={13} className="text-[#e7472b]" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-3.5 bg-white border-t border-[#2f355c]/14 shrink-0">
              <div className="relative flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about Aptean, MCP, or projects..."
                  className="flex-1 bg-[#f7f5f1] border border-[#2f355c]/30 focus:border-[#e7472b] text-[#2f355c] px-3.5 py-2.5 rounded-[2px] focus:outline-none text-xs sm:text-sm placeholder:text-[#4a5070]/65"
                />
                <button
                  onClick={() => handleSend()}
                  disabled={!input.trim() || isLoading}
                  className="p-2.5 bg-[#2f355c] hover:bg-[#e7472b] disabled:opacity-35 text-white rounded-[2px] transition-colors cursor-pointer"
                  aria-label="Send message"
                >
                  <Send size={15} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Editorial Floating Launcher Button */}
      {!isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.88, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-auto absolute bottom-3 right-3 sm:bottom-5 sm:right-5"
        >
          <button
            onClick={() => setIsOpen(true)}
            className="btn-editorial-primary flex items-center gap-2 p-2.5 sm:px-3.5 sm:py-2.5 border border-white/80 shadow-[0_10px_28px_rgba(47,53,92,0.3)] text-[10px] font-mono font-bold uppercase tracking-[0.18em] cursor-pointer"
            aria-label="Ask Vortex AI"
          >
            <MessageSquare size={14} />
            <span className="hidden sm:inline">Ask AI</span>
          </button>
        </motion.div>
      )}
    </div>
  );
};
