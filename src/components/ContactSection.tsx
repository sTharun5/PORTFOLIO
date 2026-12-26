'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Send,
  Copy,
  Check,
  Mail,
  Phone,
  MapPin,
  Loader2,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import { PERSONAL_INFO } from '@/lib/data';

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error' | 'fallback';

export const ContactSection = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [feedback, setFeedback] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const isValid = name.trim().length >= 2 && message.trim().length >= 10;

  const getMailtoUrl = () => {
    const body = `From: ${name.trim()}${email.trim() ? ` (${email.trim()})` : ''}\n\n${message.trim()}`;
    return `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim()}`
    )}&body=${encodeURIComponent(body)}`;
  };

  const copyToClipboard = async (value: string, type: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      if (type === 'email') {
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2000);
      } else {
        setCopiedPhone(true);
        setTimeout(() => setCopiedPhone(false), 2000);
      }
    } catch {
      // Clipboard API may be unavailable in insecure contexts
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid || status === 'submitting') return;

    setStatus('submitting');
    setFeedback('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
          website,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        code?: string;
      };

      if (res.ok && data.ok) {
        setStatus('success');
        setFeedback('Thanks for reaching out! Your message has been sent.');
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        return;
      }

      if (data.code === 'NOT_CONFIGURED') {
        setStatus('fallback');
        setFeedback(
          data.error ||
            'Direct form delivery is not configured on this server. Open your email client to send this message.'
        );
        return;
      }

      setStatus('error');
      setFeedback(
        data.error || 'Could not send your message. Please try again or email directly.'
      );
    } catch {
      setStatus('error');
      setFeedback('Network error while sending. Please check your connection or email directly.');
    }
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
          {/* Left Conversational Intro Column */}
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
                  type="button"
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
                  type="button"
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
                <span>Coimbatore, Tamil Nadu, India · Open to Relocation</span>
              </div>
            </div>
          </div>

          {/* Right Signature Sharp-Bordered Rectangular Form Card */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-[#f7f5f1] border border-[#2f355c]/14 rounded-[2px] p-6 sm:p-10 space-y-5"
            >
              {/* Hidden honeypot field for spam bots */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  type="text"
                  name="website"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div>
                <label htmlFor="contact-name" className="sr-only">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="name *"
                  required
                  minLength={2}
                  disabled={status === 'submitting'}
                  className="w-full px-4 py-3.5 bg-white border border-[#2f355c] rounded-[2px] text-sm text-[#2f355c] placeholder:text-[#4a5070]/65 tracking-[0.1em] focus:outline-none focus:border-[#e7472b] transition-colors disabled:opacity-60"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="sr-only">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="e-mail address"
                  disabled={status === 'submitting'}
                  className="w-full px-4 py-3.5 bg-white border border-[#2f355c] rounded-[2px] text-sm text-[#2f355c] placeholder:text-[#4a5070]/65 tracking-[0.1em] focus:outline-none focus:border-[#e7472b] transition-colors disabled:opacity-60"
                />
              </div>

              <div>
                <label htmlFor="contact-subject" className="sr-only">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="subject"
                  disabled={status === 'submitting'}
                  className="w-full px-4 py-3.5 bg-white border border-[#2f355c] rounded-[2px] text-sm text-[#2f355c] placeholder:text-[#4a5070]/65 tracking-[0.1em] focus:outline-none focus:border-[#e7472b] transition-colors disabled:opacity-60"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="sr-only">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="message * (min 10 characters)"
                  required
                  minLength={10}
                  disabled={status === 'submitting'}
                  className="w-full px-4 py-3.5 bg-white border border-[#2f355c] rounded-[2px] text-sm text-[#2f355c] placeholder:text-[#4a5070]/65 tracking-[0.1em] focus:outline-none focus:border-[#e7472b] transition-colors resize-none disabled:opacity-60"
                />
              </div>

              {status === 'success' && (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex items-start gap-2.5 p-3.5 bg-emerald-50 border border-emerald-200 rounded-[2px] text-xs font-mono text-emerald-800"
                >
                  <CheckCircle2 size={16} className="shrink-0 mt-0.5 text-emerald-600" />
                  <span>{feedback}</span>
                </div>
              )}

              {(status === 'error' || status === 'fallback') && (
                <div
                  role="alert"
                  aria-live="assertive"
                  className="flex flex-col gap-2.5 p-3.5 bg-[#e7472b]/8 border border-[#e7472b]/30 rounded-[2px] text-xs font-mono text-[#2f355c]"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle size={16} className="shrink-0 mt-0.5 text-[#e7472b]" />
                    <span>{feedback}</span>
                  </div>
                  {status === 'fallback' && (
                    <a
                      href={getMailtoUrl()}
                      className="self-start inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#2f355c] text-white hover:bg-[#e7472b] rounded-[2px] text-[10px] font-bold uppercase tracking-[0.16em] transition-colors"
                    >
                      <span>Open in Email Client</span>
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              )}

              <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  disabled={!isValid || status === 'submitting'}
                  className={`inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-[2px] text-xs font-bold uppercase tracking-[0.2em] transition-all ${
                    isValid && status !== 'submitting'
                      ? 'btn-editorial-primary cursor-pointer'
                      : 'bg-[#666666]/70 text-white cursor-not-allowed'
                  }`}
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 size={14} className="animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send</span>
                      <Send size={14} />
                    </>
                  )}
                </button>

                <p className="text-[11px] font-mono text-[#4a5070] tracking-[0.04em]">
                  Or email directly:{' '}
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="underline underline-offset-2 hover:text-[#e7472b] transition-colors"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
