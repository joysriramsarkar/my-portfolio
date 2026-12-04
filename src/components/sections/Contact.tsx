'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, MapPin, Send, ArrowRight, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import emailjs from '@emailjs/browser';
import { contactDetails, socialLinks } from '@/data/social';

interface ContactProps {
  language: 'bn' | 'en';
}

export default function Contact({ language }: ContactProps) {
  const { toast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});

  const isBn = language === 'bn';

  // Validation
  const validate = () => {
    const newErrors: typeof errors = {};
    if (!name.trim()) {
      newErrors.name = isBn ? 'নাম আবশ্যক' : 'Name is required';
    }
    if (!email.trim()) {
      newErrors.email = isBn ? 'ইমেল আবশ্যক' : 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = isBn ? 'সঠিক ইমেল দিন' : 'Enter a valid email';
    }
    if (!message.trim()) {
      newErrors.message = isBn ? 'বার্তা আবশ্যক' : 'Message is required';
    } else if (message.trim().length < 15) {
      newErrors.message = isBn
        ? 'বার্তা কমপক্ষে ১৫ অক্ষরের হওয়া উচিত'
        : 'Message should be at least 15 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;

    // Honeypot check: if filled by a bot, silently succeed without calling API
    if (honeypot.trim()) {
      setName('');
      setEmail('');
      setMessage('');
      setHoneypot('');
      toast({
        title: isBn ? '✅ বার্তা পাঠানো হয়েছে' : '✅ Message sent',
        description: isBn
          ? 'আপনার বার্তা সফলভাবে পাঠানো হয়েছে।'
          : 'Your message was sent successfully.',
      });
      return;
    }

    if (!validate()) return;

    setLoading(true);
    try {
      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'service_h2tb4te';
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'template_mnfyq1f';
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'eFWK_fhLWe34_6NAh';

      await emailjs.send(
        serviceId,
        templateId,
        { from_name: name, email, message },
        publicKey
      );
      toast({
        title: isBn ? '✅ বার্তা পাঠানো হয়েছে' : '✅ Message sent',
        description: isBn
          ? 'আপনার বার্তা সফলভাবে পাঠানো হয়েছে।'
          : 'Your message was sent successfully.',
      });
      setName('');
      setEmail('');
      setMessage('');
      setErrors({});
    } catch {
      toast({
        title: isBn ? '❌ পাঠানো হয়নি' : '❌ Send failed',
        description: isBn
          ? 'বার্তা পাঠাতে সমস্যা হয়েছে। সরাসরি ইমেল করতে পারেন।'
          : 'There was an error sending your message. You can email directly.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 border-t border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12 items-start">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <p className="section-label text-[var(--accent-bengali)] mb-2">08 / CONTACT</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text)] mb-4">
              {isBn ? 'একসাথে কিছু তৈরি করি' : "Let's build something"}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-muted)] mb-8 leading-relaxed max-w-lg">
              {isBn
                ? 'নতুন প্রজেক্ট, ওপেন-সোর্স কাজ বা কোনো প্রযুক্তিগত ধারণা নিয়ে আলোচনা করতে চাইলে বার্তা পাঠান।'
                : 'Have an idea, open-source project, or collaboration in mind? Send a message and let’s talk.'}
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-[var(--surface-2)] flex items-center justify-center text-[var(--accent-bengali)] border border-[var(--border)]">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs font-mono text-[var(--text-faint)]">EMAIL</div>
                  <a
                    href={`mailto:${contactDetails.email}`}
                    className="text-sm font-medium text-[var(--text)] hover:text-[var(--accent-bengali)] transition-colors"
                  >
                    {contactDetails.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-[var(--surface-2)] flex items-center justify-center text-[var(--accent-bengali)] border border-[var(--border)]">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs font-mono text-[var(--text-faint)]">PHONE</div>
                  <a
                    href={contactDetails.phoneHref}
                    className="text-sm font-medium text-[var(--text)] hover:text-[var(--accent-bengali)] transition-colors"
                  >
                    {contactDetails.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-[var(--surface-2)] flex items-center justify-center text-[var(--accent-bengali)] border border-[var(--border)]">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs font-mono text-[var(--text-faint)]">LOCATION</div>
                  <div className="text-sm font-medium text-[var(--text)]">
                    {isBn ? contactDetails.locationBn : contactDetails.locationEn}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[var(--border)]">
              <span className="section-label text-[var(--text-faint)] block mb-3">CONNECT</span>
              <div className="flex gap-2.5">
                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-9 h-9 rounded border border-[var(--border)] bg-[var(--surface)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--accent-bengali)] hover:border-[var(--accent-bengali)] transition-all"
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="p-6 sm:p-8 rounded border border-[var(--border)] bg-[var(--surface)]"
          >
            <div className="mb-6 flex items-start justify-between gap-4 border-b border-[var(--border)] pb-5">
              <div>
                <p className="section-label text-[var(--accent-bengali)]">
                  {isBn ? 'সরাসরি বার্তা' : 'DIRECT MESSAGE'}
                </p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  {isBn
                    ? 'সাধারণত ২৪–৪৮ ঘণ্টার মধ্যে উত্তর দিই।'
                    : 'I usually reply within 24–48 hours.'}
                </p>
              </div>
              <a
                href={`mailto:${contactDetails.email}`}
                className="hidden sm:inline-flex items-center gap-1 text-xs font-mono text-[var(--text-faint)] transition-colors hover:text-[var(--accent-bengali)]"
              >
                {isBn ? 'ইমেল করুন' : 'Email directly'}
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>

            <form className="space-y-4" onSubmit={handleSubmit} noValidate>
              <input
                type="text"
                name="_honeypot"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                aria-hidden="true"
                className="hidden"
                autoComplete="off"
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-mono text-[var(--text-faint)] mb-1">
                    {isBn ? 'আপনার নাম' : 'YOUR NAME'}
                  </label>
                  <Input
                    id="contact-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={isBn ? 'যেমন: অনির্বাণ সেন' : 'e.g. John Doe'}
                    autoComplete="name"
                    className={`bg-[var(--bg)] border-[var(--border)] text-[var(--text)] focus:border-[var(--accent-bengali)] ${errors.name ? 'border-red-500' : ''}`}
                    aria-required="true"
                    aria-invalid={!!errors.name}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-500" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-mono text-[var(--text-faint)] mb-1">
                    {isBn ? 'ইমেল ঠিকানা' : 'EMAIL ADDRESS'}
                  </label>
                  <Input
                    id="contact-email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    placeholder="your.email@example.com"
                    autoComplete="email"
                    className={`bg-[var(--bg)] border-[var(--border)] text-[var(--text)] focus:border-[var(--accent-bengali)] ${errors.email ? 'border-red-500' : ''}`}
                    aria-required="true"
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-500" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-mono text-[var(--text-faint)] mb-1">
                  {isBn ? 'আপনার বার্তা' : 'MESSAGE'}
                </label>
                <Textarea
                  id="contact-message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={isBn ? 'কী বিষয়ে কথা বলতে চান...' : 'Tell me about your project or inquiry...'}
                  className={`bg-[var(--bg)] border-[var(--border)] text-[var(--text)] focus:border-[var(--accent-bengali)] min-h-[130px] ${errors.message ? 'border-red-500' : ''}`}
                  aria-required="true"
                  aria-invalid={!!errors.message}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-500" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[var(--accent-bengali)] hover:bg-[var(--accent-bengali-light)] text-white py-3 rounded text-sm font-medium transition-colors disabled:opacity-60 flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-bengali)] cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                    <span>{isBn ? 'পাঠানো হচ্ছে...' : 'Sending...'}</span>
                  </>
                ) : (
                  <>
                    <span>{isBn ? 'বার্তা পাঠান' : 'Send message'}</span>
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  </>
                )}
              </button>

              <p className="text-center text-[11px] leading-relaxed text-[var(--text-faint)]">
                {isBn ? 'অথবা সরাসরি ইমেল করুন — ' : 'Prefer email? Write to '}
                <a
                  href={`mailto:${contactDetails.email}`}
                  className="text-[var(--accent-bengali)] hover:underline"
                >
                  {contactDetails.email}
                </a>
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
