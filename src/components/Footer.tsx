import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Bot, 
  Github, 
  Twitter, 
  Youtube, 
  MessageSquare, 
  Globe, 
  Mail, 
  ExternalLink, 
  ShieldCheck, 
  FileText, 
  Lock, 
  HelpCircle, 
  Activity,
  Star
} from 'lucide-react';
import { Container } from './ui/Container';
import { Flex } from './ui/Flex';
import { Typography } from './ui/Typography';
import { 
  APP_NAME, 
  SUPPORT_SERVER_URL, 
  COMMUNITY_URL, 
  YOUTUBE_URL, 
  SUPPORT_EMAIL, 
  MAIL_ALT_EMAIL,
  OFFICIAL_PHONE,
  PHYSICAL_ADDRESS,
  DASHBOARD_URL,
  TEMPLATES_ENABLED,
  TEMPLATES_URL,
  DOCS_URL,
  DOCS_TERMS_URL,
  DOCS_PRIVACY_URL,
  DOCS_NOTICE_URL,
  DOCS_REFUND_URL,
  DOCS_SHIPPING_URL,
  GITHUB_URL,
  TOPGG_URL,
  LEGAL_ENTITY_NAME,
  BUSINESS_NAME
} from '../constants';

export const Footer = () => {
  return (
    <footer className="relative bg-black border-t border-white/5 pt-20 pb-24 sm:pb-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-600/5 blur-[120px] rounded-full" />
      </div>

      <Container size="xl" className="relative z-10">
        {/* Top.gg Vote & Review Callout Banner */}
        <div className="mb-16 p-6 sm:p-8 rounded-[32px] bg-white/[0.03] border border-white/10 backdrop-blur-3xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl relative overflow-hidden group">
          <div className="flex items-center gap-4 text-center md:text-left flex-col md:flex-row">
            <div className="w-14 h-14 rounded-[20px] bg-[#ff3366]/15 border border-[#ff3366]/30 flex items-center justify-center text-[#ff3366] text-2xl shadow-lg shrink-0 group-hover:scale-105 transition-transform">
              ⭐
            </div>
            <div>
              <div className="flex items-center gap-2 justify-center md:justify-start">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#ff85a3] bg-[#ff3366]/15 px-3 py-0.5 rounded-full border border-[#ff3366]/35 font-mono">
                  TOP.GG OFFICIAL LISTING
                </span>
                <span className="text-xs text-white/80 tracking-tight">• Vote every 12 hours</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold font-display text-white mt-1.5 tracking-tight">
                Vote and Review us on Top.gg
              </h2>
              <p className="text-xs sm:text-sm text-white/80 mt-1 max-w-xl leading-relaxed tracking-tight">
                Support Fusion Bot on Top.gg! Leave a review, vote to unlock special bot perks, and help more Discord server owners discover automated backups and anti-nuke tools.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 shrink-0 flex-wrap justify-center">
            <a
              href={TOPGG_URL}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-full bg-[#c81048] hover:bg-[#a80b3b] text-white font-semibold text-xs tracking-tight transition-transform flex items-center gap-2 shadow-lg shadow-[#c81048]/25 active:scale-[0.98] cursor-pointer"
            >
              <span>⭐ Vote &amp; Review on Top.gg</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <Flex gap={4}>
              <div className="w-12 h-12 rounded-[16px] bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/25">
                <Bot className="w-6 h-6 text-white" aria-hidden="true" />
              </div>
              <span className="font-display text-2xl font-bold tracking-tight">{APP_NAME}</span>
            </Flex>
            <Typography variant="p" className="max-w-xs text-sm text-white/80 leading-relaxed tracking-tight">
              The premier all-rounder Discord bot for automated Google Drive backups, anti-nuke security, ticketing, and AI integration.
            </Typography>
            <Flex gap={3}>
              <a href={GITHUB_URL} target="_blank" rel="noreferrer" aria-label="Fusion Bot on GitHub" className="w-10 h-10 rounded-[12px] glass flex items-center justify-center hover:bg-white/10 hover:text-white active:scale-[0.98] transition-transform">
                <Github className="w-4 h-4" aria-hidden="true" />
              </a>
              <a href={YOUTUBE_URL} target="_blank" rel="noreferrer" aria-label="Fusion Hub on YouTube" className="w-10 h-10 rounded-[12px] glass flex items-center justify-center hover:bg-white/10 hover:text-white active:scale-[0.98] transition-transform">
                <Youtube className="w-4 h-4" aria-hidden="true" />
              </a>
              <a href={COMMUNITY_URL} target="_blank" rel="noreferrer" aria-label="Join Fusion Hub Discord Community" className="w-10 h-10 rounded-[12px] glass flex items-center justify-center hover:bg-white/10 hover:text-white active:scale-[0.98] transition-transform">
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
              </a>
              <a href={TOPGG_URL} target="_blank" rel="noreferrer" aria-label="Vote for Fusion Bot on Top.gg" title="Vote on Top.gg" className="w-10 h-10 rounded-[12px] glass flex items-center justify-center hover:bg-white/10 hover:text-white active:scale-[0.98] transition-transform">
                <Star className="w-4 h-4 text-yellow-400" aria-hidden="true" />
              </a>
            </Flex>
          </div>

          <div>
            <Typography variant="h3" weight="bold" className="mb-6 text-sm uppercase tracking-wider text-white">Product</Typography>
            <ul className="space-y-3 text-sm">
              <li><a href="/#features" className="text-white/75 hover:text-white transition-colors">Features</a></li>
              {TEMPLATES_ENABLED && (
                <li><a href={TEMPLATES_URL} className="text-indigo-300 hover:text-indigo-200 transition-colors flex items-center gap-1.5 font-medium">Server Templates <ExternalLink className="w-3 h-3" /></a></li>
              )}
              <li><Link to="/insider" className="text-cyan-300 hover:text-cyan-200 transition-colors flex items-center gap-1.5 font-medium"><span>💎</span> Insider Program</Link></li>
              <li><Link to="/commands" className="text-white/75 hover:text-white transition-colors">Commands</Link></li>
              <li><Link to="/status" className="text-white/75 hover:text-white transition-colors flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-400"></span> Bot Shard Status</Link></li>
              <li><a href={TOPGG_URL} target="_blank" rel="noreferrer" className="text-[#ff85a3] hover:text-[#ffa8be] transition-colors flex items-center gap-1.5 font-semibold"><span>⭐</span> Vote on Top.gg <ExternalLink className="w-3 h-3" /></a></li>
              <li><Link to="/updates" className="text-white/75 hover:text-white transition-colors">Updates &amp; Changelog</Link></li>
              <li><a href={DOCS_URL} className="text-white/75 hover:text-white transition-colors flex items-center gap-1.5">Documentation <ExternalLink className="w-3 h-3" /></a></li>
              <li><a href={DOCS_NOTICE_URL} className="text-white/75 hover:text-white transition-colors flex items-center gap-1.5">Slash Notice <ExternalLink className="w-3 h-3" /></a></li>
              <li><a href={DASHBOARD_URL} className="text-white/75 hover:text-white transition-colors flex items-center gap-1.5">Web Dashboard <ExternalLink className="w-3 h-3" /></a></li>
            </ul>
          </div>

          <div>
            <Typography variant="h3" weight="bold" className="mb-6 text-sm uppercase tracking-wider text-white">Legal &amp; Support</Typography>
            <ul className="space-y-3 text-sm">
              <li><Link to="/status" className="text-white/75 hover:text-white transition-colors flex items-center gap-1.5"><Activity className="w-3.5 h-3.5 text-emerald-400" /> Real-Time Status</Link></li>
              <li><Link to="/about" className="text-white/75 hover:text-white transition-colors flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-blue-400" /> About &amp; Merchant Info</Link></li>
              <li><Link to="/contact" className="text-white/75 hover:text-white transition-colors flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-blue-400" /> Contact Us &amp; Support</Link></li>
              <li><a href={DOCS_TERMS_URL} className="text-white/75 hover:text-white transition-colors flex items-center gap-1.5"><FileText className="w-3.5 h-3.5 text-blue-400" /> Terms of Service <ExternalLink className="w-3 h-3" /></a></li>
              <li><a href={DOCS_PRIVACY_URL} className="text-white/75 hover:text-white transition-colors flex items-center gap-1.5"><Lock className="w-3.5 h-3.5 text-blue-400" /> Privacy Policy <ExternalLink className="w-3 h-3" /></a></li>
              <li><a href={DOCS_REFUND_URL} className="text-white/75 hover:text-white transition-colors flex items-center gap-1.5"><FileText className="w-3.5 h-3.5 text-blue-400" /> Refund Policy <ExternalLink className="w-3 h-3" /></a></li>
              <li><a href={DOCS_SHIPPING_URL} className="text-white/75 hover:text-white transition-colors flex items-center gap-1.5"><FileText className="w-3.5 h-3.5 text-blue-400" /> Shipping Policy <ExternalLink className="w-3 h-3" /></a></li>
              <li><a href={SUPPORT_SERVER_URL} target="_blank" rel="noreferrer" className="text-white/75 hover:text-white transition-colors flex items-center gap-1.5"><HelpCircle className="w-3.5 h-3.5 text-blue-400" /> Discord Support <ExternalLink className="w-3 h-3" /></a></li>
              <li><a href={TOPGG_URL} target="_blank" rel="noreferrer" className="text-white/75 hover:text-white transition-colors flex items-center gap-1.5"><Star className="w-3.5 h-3.5 text-yellow-400" /> Review on Top.gg <ExternalLink className="w-3 h-3" /></a></li>
            </ul>
          </div>

          <div>
            <Typography variant="h3" weight="bold" className="mb-6 text-sm uppercase tracking-wider text-white">Official Contact</Typography>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl glass flex items-center justify-center text-blue-400 shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="flex flex-col gap-2 text-xs">
                  <div><a href={`mailto:${SUPPORT_EMAIL}`} className="inline-block py-1.5 text-white/85 hover:text-white transition-colors">{SUPPORT_EMAIL}</a></div>
                  <div><a href={`mailto:${MAIL_ALT_EMAIL}`} className="inline-block py-1.5 text-white/80 hover:text-white transition-colors">{MAIL_ALT_EMAIL}</a></div>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl glass flex items-center justify-center text-emerald-400 shrink-0">
                  <Globe className="w-4 h-4" />
                </div>
                <a href="tel:+917383718802" className="inline-block py-1 text-white/85 hover:text-white transition-colors text-xs font-medium">{OFFICIAL_PHONE}</a>
              </li>
              <li className="text-xs text-white/75 leading-relaxed">
                {PHYSICAL_ADDRESS}
              </li>
              <li className="pt-1 text-xs text-white/75">
                Legal Entity &amp; Grievance Officer: <strong className="text-white">{LEGAL_ENTITY_NAME}</strong>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/75">
          <p>© 2026 {BUSINESS_NAME}. All rights reserved.</p>
          <div className="flex items-center flex-wrap gap-5">
            <Link to="/about" className="py-1 text-white/80 hover:text-white transition-colors">About</Link>
            <Link to="/contact" className="py-1 text-white/80 hover:text-white transition-colors">Contact</Link>
            <a href={DOCS_URL} className="py-1 text-white/80 hover:text-white transition-colors">Docs</a>
            <a href={DOCS_NOTICE_URL} className="py-1 text-white/80 hover:text-white transition-colors">Slash Notice</a>
            <a href={DOCS_REFUND_URL} className="py-1 text-white/80 hover:text-white transition-colors">Refund Policy</a>
            <a href={DOCS_SHIPPING_URL} className="py-1 text-white/80 hover:text-white transition-colors">Delivery Policy</a>
            <a href={DOCS_PRIVACY_URL} className="py-1 text-white/80 hover:text-white transition-colors">Privacy Policy</a>
            <a href={DOCS_TERMS_URL} className="py-1 text-white/80 hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </Container>
    </footer>
  );
};
