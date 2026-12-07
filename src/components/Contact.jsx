import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { portfolioConfig } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from './SectionHeader';

export default function Contact() {
  const { ref, isVisible } = useScrollReveal();
  const { contact } = portfolioConfig;

  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus({
        type: 'error',
        message: 'Please fill in your name, email address, and message.',
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setStatus({
        type: 'error',
        message: 'Please enter a valid email address.',
      });
      return;
    }

    // Only submit over HTTP when a backend/email endpoint is configured.
    if (!contact.formEndpoint) {
      setStatus({
        type: 'info',
        message:
          'No backend or email service endpoint is configured yet. Add your Formspree/Web3Forms URL to formEndpoint in src/data/portfolioData.js to enable direct submissions.',
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(contact.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      setStatus({
        type: 'success',
        message: 'Thank you! Your message has been sent successfully.',
      });
      setFormData({ name: '', email: '', message: '' });
    } catch {
      setStatus({
        type: 'error',
        message:
          'Unable to send your message right now. Please try again later or reach out directly via email.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactItems = [
    {
      label: 'Email',
      value: contact.email,
      href: `mailto:${contact.email}`,
      icon: Mail,
      isPlaceholder: contact.isEmailPlaceholder,
      accent: 'text-cyan-300 bg-cyan-500/10 border-cyan-500/20',
      external: false,
    },
    {
      label: 'GitHub',
      value: contact.githubLabel,
      href: contact.github,
      icon: Github,
      isPlaceholder: false,
      accent: 'text-blue-300 bg-blue-500/10 border-blue-500/20',
      external: true,
    },
    {
      label: 'LinkedIn',
      value: contact.linkedinLabel,
      href: contact.linkedin,
      icon: Linkedin,
      isPlaceholder: contact.isLinkedinPlaceholder,
      accent: 'text-purple-300 bg-purple-500/10 border-purple-500/20',
      external: true,
    },
  ];

  return (
    <section id="contact" className="relative py-20 sm:py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Contact Me"
          subtitle="Open to internships, entry-level software engineering roles, and collaborative projects."
        />

        <div
          ref={ref}
          className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-start transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-5 space-y-4">
            {contactItems.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className="glass-card glass-card-hover rounded-2xl p-5 flex items-center justify-between gap-4 group"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${item.accent}`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                          {item.label}
                        </span>
                        {item.isPlaceholder && (
                          <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-amber-500/10 text-amber-300 border border-amber-500/20">
                            Placeholder
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-sm sm:text-base font-medium text-white truncate group-hover:text-cyan-300 transition-colors">
                        {item.value}
                      </p>
                    </div>
                  </div>

                  <ExternalLink
                    className="w-4 h-4 text-slate-500 group-hover:text-cyan-300 shrink-0 transition-colors"
                    aria-hidden="true"
                  />
                </a>
              );
            })}

            <div className="glass-card rounded-2xl p-5 sm:p-6">
              <div className="flex items-center gap-2.5 mb-2">
                <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
                </span>
                <h3 className="text-sm sm:text-base font-semibold text-white">
                  Open to Opportunities
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-300/90 leading-relaxed">
                Currently looking for internships, full-time roles, and interesting project
                collaborations.
              </p>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-slate-200 mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-white/10 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-slate-200 mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-white/10 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-slate-200 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message regarding an opportunity, collaboration, or question..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-white/10 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-colors resize-y"
                />
              </div>

              {status.type !== 'idle' && (
                <div
                  role="status"
                  className={`flex items-start gap-2.5 p-3.5 rounded-xl text-xs sm:text-sm border ${
                    status.type === 'success'
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                      : status.type === 'error'
                        ? 'bg-rose-500/10 border-rose-500/30 text-rose-200'
                        : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-200'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:brightness-110 disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-blue-600/20 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
