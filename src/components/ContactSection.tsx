'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Copy, Check, Mail, Phone, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '@/lib/data';

export const ContactSection = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const isValid = name.trim().length > 0 && message.trim().length > 0;

  const copyToClipboard = (value: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(value);
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    const body = `From: ${name}${email ? ` (${email})` : ''}\n\n${message}`;
    const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      subject || `Portfolio Inquiry from ${name}`
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section
      id="contact"
      className="w-full bg-[#ffffff] py-20 sm:py-28 border-t border-[#2f355c]/8"
    >
      <div className="max-w-[1380px] mx-auto px-6 md:px-12 lg:pl-28 lg:pr-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="text-[11px] font-mono uppercase tracking-[0.26em] text-[#e7472b] mb-2">
            05 / Start a Conversation
          </p>
          <h2 className="text-2xl sm:text-[2rem] font-bold uppercase tracking-[0.16em] text-[#000000] leading-tight">
            Contact Me
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Conversational Intro Column (Tim Gesemann Layout) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8 lg:pt-6">
            <p className="text-[15px] sm:text-base text-[#2f355c] font-light leading-[1.9] tracking-[0.04em] max-w-md">
              Don&apos;t hesitate to reach out with any opportunities, questions, or ideas. I&apos;m open to full-time roles in Data Engineering, Enterprise Database Pipelines, and GenAI Systems — let&apos;s start a dialogue!
            </p>

            {/* Clean Direct Contact Rows */}
            <div className="space-y-4 pt-6 border-t border-[#2f355c]/12 max-w-md">
              <div className="flex items-center justify-between gap-3">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-center gap-3 text-sm font-mono text-[#2f355c] hover:text-[#e7472b] transition-colors truncate"
                >
                  <Mail size={16} className="text-[#e7472b] shrink-0" />
                  <span className="truncate">{PERSONAL_INFO.email}</span>
                </a>
                <button
                  onClick={() => copyToClipboard(PERSONAL_INFO.email, 'email')}
                  className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#4a5070] hover:text-[#e7472b] flex items-center gap-1 shrink-0 cursor-pointer"
                  aria-label="Copy email address"
                >
                  {copiedEmail ? (
                    <>
                      <Check size={13} className="text-emerald-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3">
                <a
                  href={`tel:${PERSONAL_INFO.phone}`}
                  className="flex items-center gap-3 text-sm font-mono text-[#2f355c] hover:text-[#e7472b] transition-colors"
                >
                  <Phone size={16} className="text-[#e7472b] shrink-0" />
                  <span>{PERSONAL_INFO.phoneFormatted}</span>
                </a>
                <button
                  onClick={() => copyToClipboard(PERSONAL_INFO.phone, 'phone')}
                  className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#4a5070] hover:text-[#e7472b] flex items-center gap-1 shrink-0 cursor-pointer"
                  aria-label="Copy phone number"
                >
                  {copiedPhone ? (
                    <>
                      <Check size={13} className="text-emerald-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3 text-sm font-light text-[#4a5070]">
                <MapPin size={16} className="text-[#2f355c]/60 shrink-0" />
                <span>Bengaluru &amp; Tamil Nadu, India · Open to Relocation</span>
              </div>
            </div>
          </div>

          {/* Right Signature Sharp-Bordered Rectangular Form Card */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="bg-[#f7f5f1] border border-[#2f355c]/14 rounded-[2px] p-6 sm:p-10 space-y-5"
            >
              <input
                type="text"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="name"
                required
                className="w-full px-4 py-3.5 bg-white border border-[#2f355c] rounded-[2px] text-sm text-[#2f355c] placeholder:text-[#4a5070]/65 tracking-[0.1em] focus:outline-none focus:border-[#e7472b] transition-colors"
              />
              <input
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e-mail address"
                className="w-full px-4 py-3.5 bg-white border border-[#2f355c] rounded-[2px] text-sm text-[#2f355c] placeholder:text-[#4a5070]/65 tracking-[0.1em] focus:outline-none focus:border-[#e7472b] transition-colors"
              />
              <input
                type="text"
                name="subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="subject"
                className="w-full px-4 py-3.5 bg-white border border-[#2f355c] rounded-[2px] text-sm text-[#2f355c] placeholder:text-[#4a5070]/65 tracking-[0.1em] focus:outline-none focus:border-[#e7472b] transition-colors"
              />
              <textarea
                name="message"
                rows={6}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="message"
                required
                className="w-full px-4 py-3.5 bg-white border border-[#2f355c] rounded-[2px] text-sm text-[#2f355c] placeholder:text-[#4a5070]/65 tracking-[0.1em] focus:outline-none focus:border-[#e7472b] transition-colors resize-none"
              />

              <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  disabled={!isValid}
                  className={`inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-[2px] text-xs font-bold uppercase tracking-[0.2em] transition-all ${
                    isValid
                      ? 'btn-editorial-primary cursor-pointer'
                      : 'bg-[#666666]/70 text-white cursor-not-allowed'
                  }`}
                >
                  <span>Send</span>
                  <Send size={14} />
                </button>

                <p className="text-[11px] font-mono text-[#4a5070] tracking-[0.04em]">
                  Prepares a direct message to {PERSONAL_INFO.email}
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
