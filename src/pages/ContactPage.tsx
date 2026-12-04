import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ShieldCheck,
  MessageSquare,
  Send,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';
import { Typography } from '../components/ui/Typography';
import { Badge } from '../components/ui/Badge';
import {
  LEGAL_ENTITY_NAME,
  BUSINESS_NAME,
  GRIEVANCE_OFFICER,
  SUPPORT_EMAIL,
  MAIL_ALT_EMAIL,
  PRIVACY_EMAIL,
  OFFICIAL_PHONE,
  PHYSICAL_ADDRESS,
  SUPPORT_HOURS,
  SUPPORT_SERVER_URL,
  DOCS_TERMS_URL,
  DOCS_PRIVACY_URL,
  DOCS_REFUND_URL,
  DOCS_SHIPPING_URL,
} from '../constants';

export const ContactPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [discordId, setDiscordId] = useState('');
  const [topic, setTopic] = useState('Billing / Refund Inquiry');
  const [message, setMessage] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Fusion Bot Support] ${topic} — ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\nDiscord / Order ID: ${discordId.trim() || 'Not provided'}\nTopic: ${topic}\n\nMessage:\n${message.trim()}`
    );
    setSubmittedNotice(
      `Opening your email client addressed to ${SUPPORT_EMAIL}. For faster real-time help, you can also open a ticket inside our official Discord Support Server.`
    );
    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <main className="pt-28 pb-24">
      <Section spacing="xl">
        <Container size="lg">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="space-y-12"
          >
            <div className="space-y-4 border-b border-white/10 pb-8">
              <Badge
                variant="secondary"
                className="px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-mono tracking-tight font-semibold"
              >
                <ShieldCheck className="w-3.5 h-3.5 mr-1.5" />
                CUSTOMER SUPPORT &amp; GRIEVANCE DESK
              </Badge>
              <Typography variant="h1" weight="bold" className="text-3xl sm:text-5xl tracking-[-0.03em]">
                Contact Us &amp; Merchant Support
              </Typography>
              <p className="text-base text-white/70 max-w-3xl leading-relaxed">
                Reach the <strong className="text-white">{BUSINESS_NAME}</strong> support team operated by{' '}
                <strong className="text-white">{LEGAL_ENTITY_NAME}</strong> for billing, refunds (5–7 business days),
                DPDP data privacy requests, or technical server assistance.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5 space-y-5">
                <div className="p-6 rounded-[28px] border border-white/10 bg-white/[0.03] backdrop-blur-2xl space-y-4 text-sm">
                  <Typography variant="h2" weight="bold" className="text-lg text-white">
                    Official Merchant Contact Details
                  </Typography>
                  <div className="space-y-3.5 text-white/75">
                    <div className="flex items-start gap-3">
                      <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0 mt-1" />
                      <div>
                        <div className="text-xs text-white/45 uppercase tracking-wider">Legal Entity &amp; Grievance Officer</div>
                        <div className="font-semibold text-white">{LEGAL_ENTITY_NAME} ({BUSINESS_NAME})</div>
                        <div className="text-xs text-white/60">Grievance Officer: {GRIEVANCE_OFFICER}</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-1" />
                      <div>
                        <div className="text-xs text-white/45 uppercase tracking-wider">Operating Address</div>
                        <div className="text-white/85">{PHYSICAL_ADDRESS}</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                      <div>
                        <div className="text-xs text-white/45 uppercase tracking-wider">Phone Support</div>
                        <a href="tel:+917383718802" className="font-semibold text-white hover:text-blue-400 transition">
                          {OFFICIAL_PHONE}
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Mail className="w-4 h-4 text-blue-400 shrink-0 mt-1" />
                      <div>
                        <div className="text-xs text-white/45 uppercase tracking-wider">Official Emails</div>
                        <div className="space-y-0.5">
                          <div>
                            <a href={`mailto:${SUPPORT_EMAIL}`} className="text-blue-400 hover:underline font-medium">
                              {SUPPORT_EMAIL}
                            </a>{' '}
                            <span className="text-xs text-white/50">(Support &amp; Refunds)</span>
                          </div>
                          <div>
                            <a href={`mailto:${MAIL_ALT_EMAIL}`} className="text-blue-400 hover:underline font-medium">
                              {MAIL_ALT_EMAIL}
                            </a>{' '}
                            <span className="text-xs text-white/50">(General &amp; Business)</span>
                          </div>
                          <div>
                            <a href={`mailto:${PRIVACY_EMAIL}`} className="text-blue-400 hover:underline font-medium">
                              {PRIVACY_EMAIL}
                            </a>{' '}
                            <span className="text-xs text-white/50">(DPDP &amp; Data Deletion)</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
                      <div>
                        <div className="text-xs text-white/45 uppercase tracking-wider">Response Hours</div>
                        <div className="text-white/85">{SUPPORT_HOURS}</div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex flex-wrap gap-2.5 text-xs">
                    <a
                      href={SUPPORT_SERVER_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition"
                    >
                      <MessageSquare className="w-3.5 h-3.5" /> Join Discord Support <ExternalLink className="w-3 h-3" />
                    </a>
                    <Link
                      to="/about"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-white font-medium transition"
                    >
                      About Company
                    </Link>
                  </div>
                </div>

                <div className="p-5 rounded-[24px] border border-white/10 bg-white/[0.02] text-xs text-white/65 space-y-2">
                  <div className="font-semibold text-white">Compliance Policies (Effective December 7, 2026)</div>
                  <div className="flex flex-wrap gap-x-4 gap-y-2">
                    <a href={DOCS_TERMS_URL} className="text-blue-400 hover:underline">Terms of Service</a>
                    <a href={DOCS_PRIVACY_URL} className="text-blue-400 hover:underline">Privacy Policy</a>
                    <a href={DOCS_REFUND_URL} className="text-blue-400 hover:underline">Refund &amp; Cancellation</a>
                    <a href={DOCS_SHIPPING_URL} className="text-blue-400 hover:underline">Digital Delivery Policy</a>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <form
                  onSubmit={handleSubmit}
                  aria-labelledby="support-form-heading"
                  className="p-7 sm:p-8 rounded-[28px] border border-white/10 bg-white/[0.03] backdrop-blur-2xl space-y-5"
                >
                  <div>
                    <h2 id="support-form-heading" className="text-xl font-bold text-white">
                      Send a Support or Billing Message
                    </h2>
                    <p className="text-xs text-white/55 mt-1">
                      Include your Discord ID and Transaction / Order ID for payment or refund inquiries.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="block text-sm font-medium text-white/85">
                      Full Name <span aria-hidden="true" className="text-rose-400">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-white text-base placeholder:text-white/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="block text-sm font-medium text-white/85">
                      Email Address <span aria-hidden="true" className="text-rose-400">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-white text-base placeholder:text-white/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-discord-id" className="block text-sm font-medium text-white/85">
                      Discord User ID / Order Reference
                    </label>
                    <input
                      id="contact-discord-id"
                      name="discordId"
                      type="text"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      aria-describedby="contact-id-help"
                      value={discordId}
                      onChange={(e) => setDiscordId(e.target.value)}
                      placeholder="Optional (e.g. 1485375910562758967)"
                      className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-white text-base placeholder:text-white/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    />
                    <p id="contact-id-help" className="text-xs text-white/45">
                      Helps us trace subscription slots, Patreon claims, or Razorpay / Cashfree order IDs faster.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-topic" className="block text-sm font-medium text-white/85">
                      Inquiry Category
                    </label>
                    <select
                      id="contact-topic"
                      name="topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-black/70 border border-white/15 text-white text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    >
                      <option value="Billing / Refund Inquiry">Billing / Refund Inquiry</option>
                      <option value="Bot Configuration & Slash Commands">Bot Configuration &amp; Slash Commands</option>
                      <option value="Data Deletion / Privacy Request">Data Deletion / Privacy Request (DPDP)</option>
                      <option value="Security / Vulnerability Disclosure">Security / Vulnerability Disclosure</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="block text-sm font-medium text-white/85">
                      Message <span aria-hidden="true" className="text-rose-400">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe your question, server ID, or billing reference..."
                      className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-white text-base placeholder:text-white/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    />
                  </div>

                  <div aria-live="polite" role="status">
                    {submittedNotice && (
                      <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-300 flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>{submittedNotice}</span>
                      </div>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full min-h-[48px] px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" /> Compose Support Email
                  </button>
                </form>
              </div>
            </div>
          </motion.div>
        </Container>
      </Section>
    </main>
  );
};
