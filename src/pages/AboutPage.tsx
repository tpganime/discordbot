import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Building2,
  ShieldCheck,
  CreditCard,
  Clock,
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  CheckCircle2,
  Globe,
  FileText,
} from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';
import { Typography } from '../components/ui/Typography';
import { Badge } from '../components/ui/Badge';
import {
  APP_NAME,
  BOT_NAME,
  LEGAL_ENTITY_NAME,
  BUSINESS_NAME,
  GRIEVANCE_OFFICER,
  SUPPORT_EMAIL,
  MAIL_ALT_EMAIL,
  PRIVACY_EMAIL,
  OFFICIAL_PHONE,
  PHYSICAL_ADDRESS,
  SUPPORT_HOURS,
  PREMIUM_URL,
  DOCS_URL,
  DOCS_TERMS_URL,
  DOCS_PRIVACY_URL,
  DOCS_REFUND_URL,
  DOCS_SHIPPING_URL,
  DOCS_RUNBOOK_URL,
} from '../constants';

export const AboutPage = () => {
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
                className="px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-400 text-xs font-mono tracking-tight font-semibold"
              >
                <Building2 className="w-3.5 h-3.5 mr-1.5" />
                OFFICIAL MERCHANT &amp; COMPANY PROFILE
              </Badge>
              <Typography variant="h1" weight="bold" className="text-3xl sm:text-5xl tracking-[-0.03em]">
                About {APP_NAME} &amp; {BOT_NAME}
              </Typography>
              <p className="text-base text-white/70 max-w-3xl leading-relaxed">
                {BOT_NAME} is an automated Discord server security, Google Drive disaster-recovery backup, AI chat,
                and community management SaaS platform owned and operated in India by{' '}
                <strong className="text-white">{LEGAL_ENTITY_NAME}</strong> trading as{' '}
                <strong className="text-white">{BUSINESS_NAME}</strong>.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-7 rounded-[28px] border border-white/10 bg-white/[0.03] backdrop-blur-2xl space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/30 text-blue-400 flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <Typography variant="h3" weight="bold" className="text-lg">
                    Verified Business Identity
                  </Typography>
                </div>
                <dl className="space-y-3 text-sm text-white/75">
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-white/45">Legal Owner / Proprietor</dt>
                    <dd className="font-semibold text-white mt-0.5">{LEGAL_ENTITY_NAME}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-white/45">Trade Name</dt>
                    <dd className="font-semibold text-white mt-0.5">{BUSINESS_NAME}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-white/45">Grievance &amp; Compliance Officer</dt>
                    <dd className="font-semibold text-white mt-0.5">{GRIEVANCE_OFFICER}</dd>
                  </div>
                  <div className="flex items-start gap-2.5 pt-1">
                    <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-white/45">Physical Operating Address</dt>
                      <dd className="text-white/85 mt-0.5">{PHYSICAL_ADDRESS}</dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="p-7 rounded-[28px] border border-white/10 bg-white/[0.03] backdrop-blur-2xl space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
                    <Phone className="w-5 h-5" />
                  </div>
                  <Typography variant="h3" weight="bold" className="text-lg">
                    Direct Customer Support Desk
                  </Typography>
                </div>
                <dl className="space-y-3 text-sm text-white/75">
                  <div className="flex items-start gap-2.5">
                    <Phone className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-white/45">Support Phone</dt>
                      <dd className="mt-0.5">
                        <a href="tel:+917383718802" className="font-semibold text-white hover:text-blue-400 transition">
                          {OFFICIAL_PHONE}
                        </a>
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Mail className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-white/45">Support &amp; Billing Emails</dt>
                      <dd className="mt-0.5 space-x-2">
                        <a href={`mailto:${SUPPORT_EMAIL}`} className="text-blue-400 hover:underline font-medium">
                          {SUPPORT_EMAIL}
                        </a>
                        <span className="text-white/30">•</span>
                        <a href={`mailto:${MAIL_ALT_EMAIL}`} className="text-blue-400 hover:underline font-medium">
                          {MAIL_ALT_EMAIL}
                        </a>
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Mail className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-white/45">Privacy &amp; Data Requests</dt>
                      <dd className="mt-0.5">
                        <a href={`mailto:${PRIVACY_EMAIL}`} className="text-blue-400 hover:underline font-medium">
                          {PRIVACY_EMAIL}
                        </a>
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-white/45">Operating Hours</dt>
                      <dd className="text-white/85 mt-0.5">{SUPPORT_HOURS}</dd>
                    </div>
                  </div>
                </dl>
              </div>
            </div>

            <div className="p-7 rounded-[28px] border border-white/10 bg-white/[0.03] backdrop-blur-2xl space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <Typography variant="h3" weight="bold" className="text-lg">
                    Products, Pricing &amp; Payment Gateway Availability
                  </Typography>
                  <p className="text-xs text-white/55">
                    Global Membership Checkout, India Payment Gateway (INR / UPI / Cards), and US / Global Direct Payment Gateway are currently Coming Soon.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="p-5 rounded-2xl bg-black/40 border border-white/10 space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-white/50">Free Community Plan</div>
                  <div className="text-2xl font-bold text-white">₹0 / $0</div>
                  <p className="text-xs text-white/65 leading-relaxed">
                    Core anti-nuke, anti-spam, moderation, tickets, voice recording, embeds, and 30+ slash commands free for all public Discord communities.
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-black/40 border border-blue-500/30 space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-blue-400">Starter Plan (1 Server)</div>
                  <div className="text-2xl font-bold text-white">
                    ₹79/mo <span className="text-xs font-normal text-white/50">or $3/mo USD</span>
                  </div>
                  <p className="text-xs text-white/65 leading-relaxed">
                    Sunday AI chat, automated Google Drive backups, Levels &amp; XP, and custom branding. Global &amp; India Payment Gateways marked{' '}
                    <strong className="text-amber-300">Coming Soon</strong> (1-Server Free Trial active).
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-black/40 border border-purple-500/30 space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-purple-400">Pro Server Plan (3 Servers)</div>
                  <div className="text-2xl font-bold text-white">
                    ₹149/mo <span className="text-xs font-normal text-white/50">or $5/mo USD</span>
                  </div>
                  <p className="text-xs text-white/65 leading-relaxed">
                    3 server license slots, /imagine AI artwork, Model Context Protocol (MCP) automation, and priority resources. INR checkout marked{' '}
                    <strong className="text-amber-300">Coming Soon</strong>.
                  </p>
                </div>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-white/75 pt-2">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>Digital Delivery (&lt; 5 Minutes):</strong> All licenses provision automatically inside Discord and the dashboard with zero physical shipping.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>5–7 Business Day Refund Policy:</strong> Approved duplicate-billing, non-delivery, or gateway discrepancies settle back to original source in 5–7 business days.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>Zero Card Storage:</strong> Card numbers, CVVs, net banking credentials, and UPI PINs are never stored by Fusion Bot.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>Payment Availability:</strong> Global Membership Checkout ($3/$5), India Payment Gateway (INR / UPI / Cards), &amp; US / Global Direct Payment Gateway (Cards / Wallets) are marked <strong>Coming Soon</strong>; 1-Server Free Trial is active via code FUSIONBOT.
                  </span>
                </li>
              </ul>

              <div className="flex flex-wrap gap-3 pt-3 border-t border-white/10 text-xs">
                <a href={PREMIUM_URL} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold transition">
                  <Globe className="w-3.5 h-3.5" /> View Live Plans on Panel <ExternalLink className="w-3 h-3" />
                </a>
                <Link to="/contact" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-white font-semibold transition">
                  Contact Support
                </Link>
                <a href={DOCS_TERMS_URL} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-white/80 hover:text-white transition">
                  <FileText className="w-3.5 h-3.5" /> Terms of Service
                </a>
                <a href={DOCS_PRIVACY_URL} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-white/80 hover:text-white transition">
                  Privacy Policy
                </a>
                <a href={DOCS_REFUND_URL} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-white/80 hover:text-white transition">
                  Refund Policy
                </a>
                <a href={DOCS_SHIPPING_URL} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-white/80 hover:text-white transition">
                  Shipping Policy
                </a>
                <a href={DOCS_RUNBOOK_URL} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-white/80 hover:text-white transition">
                  Service Status &amp; Incident Runbook
                </a>
                <a href={DOCS_URL} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-white/80 hover:text-white transition">
                  Documentation 2.0
                </a>
              </div>
            </div>
          </motion.div>
        </Container>
      </Section>
    </main>
  );
};
