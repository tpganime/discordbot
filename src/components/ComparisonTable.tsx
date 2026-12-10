import React from 'react';
import { Container } from './ui/Container';
import { Section } from './ui/Section';
import { Typography } from './ui/Typography';
import { Badge } from './ui/Badge';
import { Check, X, Shield, Zap, Sparkles, Clock } from 'lucide-react';
import { ENABLE_INDIA_PG, ENABLE_GLOBAL_DIRECT_PG, ENABLE_PATREON, PREMIUM_URL } from '../constants';

interface ComparisonRow {
  feature: string;
  category: string;
  fusionBot: {
    text: string;
    status: boolean;
  };
  competitor: {
    text: string;
    status: boolean;
  };
}

const comparisonData: ComparisonRow[] = [
  {
    feature: 'Core Pricing & Server Pass',
    category: 'Economics',
    fusionBot: {
      text: '100% Free Core Tier (Anti-Nuke, Backups & Ticketing included)',
      status: true,
    },
    competitor: {
      text: '$9.99/mo to $19.99/mo per server for basic backup limits',
      status: false,
    },
  },
  {
    feature: 'Threat Interception Latency',
    category: 'Security',
    fusionBot: {
      text: '< 25ms Edge Interception with automated role stripping',
      status: true,
    },
    competitor: {
      text: '150ms – 300ms delayed reaction (frequently bypassed during mass bans)',
      status: false,
    },
  },
  {
    feature: 'Automated Cloud Backups',
    category: 'Disaster Recovery',
    fusionBot: {
      text: 'Direct Google Drive OAuth2 + Fusion Cloud Redundancy',
      status: true,
    },
    competitor: {
      text: 'Proprietary server lock-in or manual JSON download only',
      status: false,
    },
  },
  {
    feature: 'Voice Channel Recording',
    category: 'Media & Voice',
    fusionBot: {
      text: 'Multi-Track Studio FLAC/WAV/MP3 with 48h Auto-Purge',
      status: true,
    },
    competitor: {
      text: 'Not supported or requires separate standalone bot',
      status: false,
    },
  },
  {
    feature: 'Bilingual AI & Language Support',
    category: 'Intelligence',
    fusionBot: {
      text: 'English, Hindi, and Hinglish with live web search grounding',
      status: true,
    },
    competitor: {
      text: 'English only with static out-of-date answers',
      status: false,
    },
  },
];

export const ComparisonTable = () => {
  return (
    <Section spacing="xl" id="compare" className="pt-8 pb-28 relative">
      <Container size="xl">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 px-3.5 py-1 rounded-full border border-blue-500/25 bg-blue-500/10 text-[#0A84FF] text-xs font-semibold tracking-wide">
            <Zap className="w-3.5 h-3.5 mr-1.5 text-[#0A84FF]" />
            Feature Matrix &amp; Evaluation
          </Badge>
          <Typography variant="h2" weight="black" className="mb-5 text-3xl sm:text-5xl font-display tracking-[-0.03em] text-white">
            Why Modern Communities <br />
            <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-white bg-clip-text text-transparent">
              Choose Fusion Bot
            </span>
          </Typography>
          <Typography variant="lead" className="max-w-2xl mx-auto text-white/65 text-base sm:text-lg">
            See how Fusion Bot outclasses legacy bot solutions across security, speed, and real-world community utility.
          </Typography>
        </div>

        <div className="overflow-x-auto rounded-[32px] border border-white/10 bg-[#121216]/75 backdrop-blur-2xl shadow-[0_24px_60px_-16px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,255,255,0.08)]">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.02]">
                <th className="py-5 px-6 text-xs font-semibold uppercase tracking-wider text-white/80">Feature Capability</th>
                <th className="py-5 px-6 text-xs font-semibold uppercase tracking-wider text-[#52adff] bg-[#0A84FF]/[0.08] border-x border-white/10">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#52adff]" />
                    Fusion Bot (Recommended)
                  </div>
                </th>
                <th className="py-5 px-6 text-xs font-semibold uppercase tracking-wider text-white/80">Generic / Legacy Bots</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/6 text-sm">
              {comparisonData.map((row, idx) => (
                <tr key={idx} className="hover:bg-white/[0.02]">
                  <td className="py-5 px-6 font-medium text-white/95">
                    <div className="font-semibold tracking-tight">{row.feature}</div>
                    <span className="text-[11px] text-white/75 tracking-wide uppercase">{row.category}</span>
                  </td>
                  <td className="py-5 px-6 bg-[#0A84FF]/[0.03] border-x border-white/10">
                    <div className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-[#30D158]/15 border border-[#30D158]/30 text-[#30D158] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-white font-semibold text-xs sm:text-[13.5px] leading-snug">{row.fusionBot.text}</span>
                    </div>
                  </td>
                  <td className="py-5 px-6 text-white/75 text-xs sm:text-[13.5px] leading-snug">
                    <div className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-[#FF453A]/15 border border-[#FF453A]/30 text-[#FF453A] flex items-center justify-center shrink-0 mt-0.5">
                        <X className="w-3.5 h-3.5" />
                      </div>
                      <span>{row.competitor.text}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Transparent Subscription Plans Table */}
        <div className="mt-14 space-y-5">
          <div className="text-center">
            <h3 id="pricing-table-heading" className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Transparent Subscription Plans (INR &amp; USD)
            </h3>
            <p className="text-xs sm:text-sm text-white/70 mt-2 max-w-2xl mx-auto">
              All paid subscription payment gateways — Global Membership Checkout, India Payment Gateway (INR / UPI / Cards), and US / Global Direct Payment Gateway — are currently coming soon. Logged-in Discord users can claim 1-Server Free Trials (coupon <code className="text-blue-300">FUSIONBOT</code>).
            </p>
          </div>

          <div
            tabIndex={0}
            role="region"
            aria-labelledby="pricing-table-heading"
            className="overflow-x-auto rounded-[28px] border border-white/10 bg-[#121216]/80 backdrop-blur-2xl"
          >
            <table className="w-full text-left border-collapse min-w-[660px]">
              <caption className="sr-only">Fusion Bot published INR and USD subscription tiers and fulfillment status</caption>
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.03] text-xs uppercase tracking-wider text-white/80">
                  <th scope="col" className="py-4 px-6">Plan Tier</th>
                  <th scope="col" className="py-4 px-6">INR Pricing (India PG — Coming Soon)</th>
                  <th scope="col" className="py-4 px-6">USD Pricing (Global — Coming Soon)</th>
                  <th scope="col" className="py-4 px-6">Server Slots &amp; Delivery</th>
                  <th scope="col" className="py-4 px-6">Checkout Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-sm text-white/85">
                <tr>
                  <th scope="row" className="py-4 px-6 font-semibold text-white">Free Tier</th>
                  <td className="py-4 px-6">₹0</td>
                  <td className="py-4 px-6">$0</td>
                  <td className="py-4 px-6">All Public Servers • Instant Digital</td>
                  <td className="py-4 px-6 text-emerald-400 font-medium">Active Immediately</td>
                </tr>
                <tr>
                  <th scope="row" className="py-4 px-6 font-semibold text-white">Starter Plan</th>
                  <td className="py-4 px-6">₹79/month (₹759/year)</td>
                  <td className="py-4 px-6">$3/month</td>
                  <td className="py-4 px-6">1 Server Access • &lt;5m Digital Sync</td>
                  <td className="py-4 px-6 text-amber-300 font-medium">Global &amp; Direct PG: Coming Soon • 1-Server Free Trial Active</td>
                </tr>
                <tr>
                  <th scope="row" className="py-4 px-6 font-semibold text-white">Pro Server Plan</th>
                  <td className="py-4 px-6">₹149/month (₹1,429/year)</td>
                  <td className="py-4 px-6">$5/month</td>
                  <td className="py-4 px-6">3 Servers (1 Server for Free Trials)</td>
                  <td className="py-4 px-6 text-amber-300 font-medium">Global &amp; Direct PG: Coming Soon • 1-Server Free Trial Active</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            {ENABLE_PATREON ? (
              <a
                href={PREMIUM_URL}
                className="p-4 rounded-2xl border border-indigo-500/40 bg-indigo-500/15 hover:bg-indigo-500/25 transition flex items-center justify-between gap-3 text-left"
              >
                <div>
                  <div className="text-xs font-bold text-white">Global Membership Checkout</div>
                  <div className="text-[11px] text-white/75 mt-0.5">Starter ($3/mo) &amp; Pro ($5/mo)</div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/35 shrink-0">
                  Active
                </span>
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="p-4 rounded-2xl border border-white/15 bg-white/[0.04] cursor-not-allowed flex items-center justify-between gap-3 text-left"
              >
                <div>
                  <div className="text-xs font-semibold text-white/90">Global Membership Checkout (Cards / PayPal)</div>
                  <div className="text-[11px] text-white/75 mt-0.5">Starter ($3/mo) &amp; Pro ($5/mo) • Launching shortly</div>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-amber-500/20 text-amber-200 border border-amber-500/35 shrink-0">
                  <Clock className="w-3 h-3" /> Coming Soon
                </span>
              </button>
            )}

            {ENABLE_INDIA_PG ? (
              <a
                href={PREMIUM_URL}
                className="p-4 rounded-2xl border border-emerald-500/40 bg-emerald-500/15 hover:bg-emerald-500/25 transition flex items-center justify-between gap-3 text-left"
              >
                <div>
                  <div className="text-xs font-bold text-white">India Payment Gateway (INR / UPI / Cards)</div>
                  <div className="text-[11px] text-white/80 mt-0.5">UPI, Cards &amp; NetBanking active</div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-500/20 text-emerald-200 border border-emerald-500/35 shrink-0">
                  Active
                </span>
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="p-4 rounded-2xl border border-white/15 bg-white/[0.04] cursor-not-allowed flex items-center justify-between gap-3 text-left"
              >
                <div>
                  <div className="text-xs font-semibold text-white/90">India Payment Gateway (INR / UPI / Cards)</div>
                  <div className="text-[11px] text-white/75 mt-0.5">UPI, NetBanking &amp; Domestic Cards (₹79 / ₹149)</div>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-amber-500/20 text-amber-200 border border-amber-500/35 shrink-0">
                  <Clock className="w-3 h-3" /> Coming Soon
                </span>
              </button>
            )}

            {ENABLE_GLOBAL_DIRECT_PG ? (
              <a
                href={PREMIUM_URL}
                className="p-4 rounded-2xl border border-indigo-500/40 bg-indigo-500/15 hover:bg-indigo-500/25 transition flex items-center justify-between gap-3 text-left"
              >
                <div>
                  <div className="text-xs font-bold text-white">US / Global Direct Payment Gateway (Cards / Wallets)</div>
                  <div className="text-[11px] text-white/80 mt-0.5">Direct international Card &amp; Wallet checkout</div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-500/20 text-emerald-200 border border-emerald-500/35 shrink-0">
                  Active
                </span>
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="p-4 rounded-2xl border border-white/15 bg-white/[0.04] cursor-not-allowed flex items-center justify-between gap-3 text-left"
              >
                <div>
                  <div className="text-xs font-semibold text-white/90">US / Global Direct Payment Gateway (Cards / Wallets)</div>
                  <div className="text-[11px] text-white/75 mt-0.5">Direct Card &amp; Wallet checkout launching soon</div>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-amber-500/20 text-amber-200 border border-amber-500/35 shrink-0">
                  <Clock className="w-3 h-3" /> Coming Soon
                </span>
              </button>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
};
