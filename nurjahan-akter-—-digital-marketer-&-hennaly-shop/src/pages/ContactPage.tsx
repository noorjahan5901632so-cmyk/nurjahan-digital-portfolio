import { useState } from 'react';
import { Check, Copy, Mail, MapPin, Send } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';
import { SonadangaMap } from '../components/SonadangaMap';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Social Media Marketing Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(SITE_INFO.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
      <div className="max-w-3xl">
        <p
          className="font-editorial-mono text-xs font-semibold tracking-[0.18em] uppercase"
          style={{ color: 'var(--theme-accent)' }}
        >
          Contact &amp; Studio Location
        </p>
        <h1 className="font-editorial-display mt-2 text-3xl font-black tracking-tight sm:text-5xl">
          Let’s Work Together in Khulna or Remotely
        </h1>
        <p className="mt-3 text-base" style={{ color: 'var(--theme-muted)' }}>
          Reach out directly via Gmail for Social Media Marketing, Graphic Design projects, or Hennaly Bridal Henna Art bookings in Sonadanga, Khulna.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Left: Direct Contact Info + Inquiry Form */}
        <div className="space-y-6 lg:col-span-5">
          <div
            className="rounded-2xl border p-6"
            style={{
              backgroundColor: 'var(--theme-card)',
              borderColor: 'var(--theme-border)',
            }}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0" style={{ color: 'var(--theme-accent)' }} />
                <div>
                  <p className="font-editorial-mono text-[11px] uppercase" style={{ color: 'var(--theme-muted)' }}>
                    Direct Gmail
                  </p>
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    className="mt-1 block text-sm font-bold break-all underline"
                  >
                    {SITE_INFO.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex shrink-0 items-center gap-1 rounded-full border px-3 py-1.5 text-[11px] font-semibold"
                style={{ borderColor: 'var(--theme-border)' }}
              >
                {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div
              className="mt-5 flex items-start gap-3 border-t pt-5"
              style={{ borderColor: 'var(--theme-border)' }}
            >
              <MapPin className="mt-0.5 h-5 w-5 shrink-0" style={{ color: 'var(--theme-accent)' }} />
              <div>
                <p className="font-editorial-mono text-[11px] uppercase" style={{ color: 'var(--theme-muted)' }}>
                  Location
                </p>
                <p className="mt-1 text-sm font-bold">{SITE_INFO.location}</p>
              </div>
            </div>
          </div>

          <div
            className="rounded-2xl border p-6"
            style={{
              backgroundColor: 'var(--theme-card)',
              borderColor: 'var(--theme-border)',
            }}
          >
            {submitted ? (
              <div className="py-6 text-center">
                <Check className="mx-auto h-10 w-10" style={{ color: 'var(--theme-accent)' }} />
                <h2 className="mt-3 text-lg font-bold">Inquiry Ready for Nurjahan</h2>
                <p className="mt-2 text-sm" style={{ color: 'var(--theme-muted)' }}>
                  Thank you, {name}. You can also email directly via{' '}
                  <a href={`mailto:${SITE_INFO.email}`} className="underline">
                    {SITE_INFO.email}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="mt-5 rounded-full px-5 py-2 text-xs font-bold text-white uppercase"
                  style={{ backgroundColor: 'var(--theme-accent)' }}
                >
                  Send Another Note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="font-editorial-display text-lg font-bold">Send a Message</h2>
                <div>
                  <label className="mb-1 block text-xs font-semibold">Your Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
                    style={{
                      backgroundColor: 'var(--theme-bg)',
                      borderColor: 'var(--theme-border)',
                    }}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
                    style={{
                      backgroundColor: 'var(--theme-bg)',
                      borderColor: 'var(--theme-border)',
                    }}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">Service / Topic</label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
                    style={{
                      backgroundColor: 'var(--theme-bg)',
                      borderColor: 'var(--theme-border)',
                    }}
                  >
                    <option>Social Media Marketing Inquiry</option>
                    <option>Graphic Design &amp; Branding</option>
                    <option>Hennaly Bridal Henna Booking</option>
                    <option>Hennaly Shop Wholesale / Cones</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">Project Details</label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your campaign, design need, or bridal event date..."
                    className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
                    style={{
                      backgroundColor: 'var(--theme-bg)',
                      borderColor: 'var(--theme-border)',
                    }}
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full py-3 text-xs font-bold tracking-wider text-white uppercase transition-opacity hover:opacity-90"
                  style={{ backgroundColor: 'var(--theme-accent)' }}
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Send Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Right: Sonadanga, Khulna Interactive Google Map */}
        <div className="lg:col-span-7">
          <SonadangaMap heightClass="h-[520px]" />
        </div>
      </div>
    </div>
  );
}
