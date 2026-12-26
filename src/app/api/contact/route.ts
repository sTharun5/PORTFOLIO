import { NextRequest, NextResponse } from 'next/server';
import { PERSONAL_INFO } from '@/lib/data';

export const runtime = 'nodejs';

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown; // Honeypot
}

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const ipRequests = new Map<string, number[]>();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return req.headers.get('x-real-ip') || 'unknown';
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

function cleanString(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

export async function POST(req: NextRequest) {
  let body: ContactPayload;
  try {
    body = (await req.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: 'Invalid request payload.' },
      { status: 400 }
    );
  }

  // Silently accept bots filling the hidden honeypot field
  if (cleanString(body.website, 200).length > 0) {
    return NextResponse.json({ ok: true });
  }

  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: 'Too many messages sent. Please try again in a few minutes.' },
      { status: 429 }
    );
  }

  const name = cleanString(body.name, 120);
  const email = cleanString(body.email, 200);
  const subject = cleanString(body.subject, 200) || `Portfolio Inquiry from ${name}`;
  const message = cleanString(body.message, 5000);

  if (name.length < 2) {
    return NextResponse.json(
      { error: 'Please enter your name (at least 2 characters).' },
      { status: 400 }
    );
  }

  if (email && !EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: 'Please provide a valid email address.' },
      { status: 400 }
    );
  }

  if (message.length < 10) {
    return NextResponse.json(
      { error: 'Please enter a message (at least 10 characters).' },
      { status: 400 }
    );
  }

  const resendKey = process.env.RESEND_API_KEY;
  const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT;
  const toEmail = process.env.CONTACT_TO_EMAIL || PERSONAL_INFO.email;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>';

  try {
    if (resendKey) {
      const textContent = [
        `New portfolio message from ${name}`,
        email ? `Reply-to: ${email}` : 'Reply-to: (not provided)',
        `Subject: ${subject}`,
        '',
        message,
      ].join('\n');

      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email || undefined,
          subject: `[Portfolio] ${subject}`,
          text: textContent,
        }),
      });

      if (!res.ok) {
        const errText = await res.text().catch(() => '');
        console.error('Resend API error:', res.status, errText);
        return NextResponse.json(
          { error: 'Failed to send message. Please try again or email directly.' },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, provider: 'resend' });
    }

    if (formspreeEndpoint) {
      const res = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ name, email, subject, message }),
      });

      if (!res.ok) {
        const errText = await res.text().catch(() => '');
        console.error('Formspree error:', res.status, errText);
        return NextResponse.json(
          { error: 'Failed to send message. Please try again or email directly.' },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, provider: 'formspree' });
    }

    return NextResponse.json(
      {
        error:
          'Direct email delivery is not configured yet on this deployment. You can send this message using your email client instead.',
        code: 'NOT_CONFIGURED',
      },
      { status: 503 }
    );
  } catch (err) {
    console.error('Contact route error:', err);
    return NextResponse.json(
      { error: 'Unexpected error while sending your message. Please try again.' },
      { status: 500 }
    );
  }
}
