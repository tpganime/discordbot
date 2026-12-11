import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Wrench,
  Bug,
  ArrowLeft,
  ArrowUp,
  ChevronDown,
  Server,
  Brain,
  Check,
  Zap,
  Hash,
  Volume2,
  ArrowRight,
  Rocket,
  ShieldCheck,
} from 'lucide-react';
import { Container } from '../components/ui/Container';

type ChangeKind = 'New' | 'Improved' | 'Fixed';

interface ChangeItem {
  kind: ChangeKind;
  lead: string;
  text: string;
}

interface UpdateRelease {
  version: string;
  date: string;
  title: string;
  summary: string;
  items: ChangeItem[];
}

const releases: UpdateRelease[] = [
  {
    version: 'v4.2.0',
    date: 'December 4, 2026',
    title: 'Compliance policies, page-specific previews & trial safeguards',
    summary:
      'Updated policy pages for gateway compliance, rolled out dynamic per-route preview cards, and tightened free-trial safeguards.',
    items: [
      {
        kind: 'New',
        lead: 'Dynamic per-page Open Graph cards',
        text: 'Added 1200×630 canvas-rendered preview cards displaying the exact route title, description, and canonical URL across panel.fusionhub.in, docs.fusionhub.in, and bot.fusionhub.in.',
      },
      {
        kind: 'Improved',
        lead: 'Gateway & policy alignment',
        text: 'Aligned legal entity details, refund delivery timelines (5–7 business days), and coming-soon payment gateway badges across every website and documentation route.',
      },
      {
        kind: 'Fixed',
        lead: 'Free-trial abuse & rate limiting',
        text: 'Enforced Discord login verification, 1-server access caps on trials, strict coupon code isolation (FUSIONBOT vs WELCOME10), and same-IP multi-account rate checks.',
      },
    ],
  },
  {
    version: 'v4.1.0',
    date: 'October 29, 2026',
    title: 'Native Slash Commands (/) & unified documentation hub',
    summary:
      'Completed the transition to exclusive Discord Slash Commands while consolidating guides and policies on docs.fusionhub.in.',
    items: [
      {
        kind: 'Improved',
        lead: 'Exclusive native Slash Commands',
        text: 'Retired legacy text prefixes (!, ?) and @mention command triggers across moderation, polling, voice recording, backup, and utility modules. Mentioning @FUSION BOT stays dedicated to SUNDAY AI chat.',
      },
      {
        kind: 'New',
        lead: 'Centralized documentation portal',
        text: 'Launched docs.fusionhub.in with searchable guides, Slash Commands transition notices, Terms of Service, Privacy Policy, and incident runbooks.',
      },
      {
        kind: 'Improved',
        lead: 'Simplified dashboard settings',
        text: 'Removed outdated prefix configuration inputs from server dashboards so administrators configure modules cleanly without prefix conflicts.',
      },
    ],
  },
  {
    version: 'v4.0.0',
    date: 'October 29, 2026',
    title: 'MCP AI Connect, Visual Embed Studio & automation suite',
    summary:
      'Introduced direct Model Context Protocol integration for AI assistants, interactive embed design, scheduled purges, and voice-role linking.',
    items: [
      {
        kind: 'New',
        lead: 'Model Context Protocol (MCP) AI Connect',
        text: 'Connect Claude Desktop, Cursor, and Gemini to manage welcome setups, moderation rules, and bot branding with isolated per-server scoped tokens (fmc_live_...).',
      },
      {
        kind: 'New',
        lead: 'Live Interactive Embed Studio',
        text: 'WYSIWYG Discord embed builder with automatic integer color coercion, rich markdown parsing, 6 quick presets, message ID editing, and JSON import/export.',
      },
      {
        kind: 'New',
        lead: 'Scheduled Auto Purge Engine',
        text: 'Configure recurring cleanup across up to 15 channels (1 hour to 14 days) with filters for bot messages, links, attachments, and pinned-message protection.',
      },
      {
        kind: 'New',
        lead: 'Dynamic Voice-Role Links',
        text: 'Automatically grant temporary roles when members join designated voice or stage channels and remove them cleanly upon disconnect.',
      },
      {
        kind: 'Improved',
        lead: 'Levels & XP unlocked from ₹79/mo',
        text: 'Moved configurable XP curves, milestone role rewards, custom level-up cards, and leaderboard views into both Starter and Pro tiers.',
      },
      {
        kind: 'Fixed',
        lead: 'Human-friendly error handling',
        text: 'Replaced raw Discord API validation exceptions and serialization stack traces with clear, actionable dashboard messages.',
      },
    ],
  },
  {
    version: 'v3.8.0',
    date: 'October 3, 2026',
    title: 'Multi-track voice recording & encrypted cloud exports',
    summary:
      'Added studio-grade voice channel capture with encrypted cloud storage and private DM download links.',
    items: [
      {
        kind: 'New',
        lead: 'Studio voice recording (/join & /stop)',
        text: 'Record up to 2 hours of 48 kHz 16-bit uncompressed stereo audio with per-speaker track isolation and live recording panels.',
      },
      {
        kind: 'New',
        lead: 'AES-256-GCM encrypted storage & 48h auto-purge',
        text: 'Audio streams save directly into encrypted storage and expire automatically after 48 hours, with private download links and deletion keys sent via DM.',
      },
      {
        kind: 'Improved',
        lead: 'Multi-format studio exports',
        text: 'Export master or isolated speaker tracks in 320 kbps MP3, 320 kbps AAC, Q10 Vorbis, FLAC Level 8, or uncompressed WAV via panel.fusionhub.in/rec/:id.',
      },
    ],
  },
  {
    version: 'v3.5.0',
    date: 'September 15, 2026',
    title: 'User App DMs, interactive minigames & social actions',
    summary:
      'Enabled running supported slash commands inside DMs alongside fast-sync command registration and multiplayer games.',
    items: [
      {
        kind: 'New',
        lead: 'Discord User App & DM command support',
        text: 'Run utility, AI, translation, avatar, and game slash commands directly inside DMs without sharing a mutual server.',
      },
      {
        kind: 'New',
        lead: 'Multiplayer minigames suite',
        text: 'Added interactive button-driven Tic-Tac-Toe, 21 Blackjack with dealer AI, Rock-Paper-Scissors, and a 5-row button Calculator.',
      },
      {
        kind: 'Fixed',
        lead: 'Smart reply & duplicate-sync guard',
        text: 'Prevented accidental AI triggers on unrelated quoted replies and eliminated duplicate guild slash-command entries.',
      },
    ],
  },
  {
    version: 'v3.2.0',
    date: 'August 15, 2026',
    title: 'Command Center, Glass Dashboard & Google Drive recovery',
    summary:
      'Launched interactive command navigation, Google Drive server structure backups, and automated AutoMod filters.',
    items: [
      {
        kind: 'New',
        lead: 'Google Drive Disaster Recovery',
        text: 'Create full server channel, category, permission, and role snapshots (/nukebackup) with one-command recovery (/nukerestore) for server owners.',
      },
      {
        kind: 'New',
        lead: 'Interactive Support Tickets',
        text: 'Deploy categorized ticket dropdowns, custom support roles, claim controls, and HTML transcripts saved for staff review.',
      },
      {
        kind: 'Improved',
        lead: 'Dashboard visual architecture',
        text: 'Redesigned panel.fusionhub.in with responsive navigation, real-time unsaved-changes tracking, and Light/Dark/Dim themes.',
      },
    ],
  },
  {
    version: 'v3.0.0',
    date: 'July 28, 2026',
    title: 'Interactive Giveaways & AI creative suite',
    summary:
      'Added full interactive giveaway management alongside /imagine generation and custom welcome banners.',
    items: [
      {
        kind: 'New',
        lead: 'Interactive Giveaways (/giveaway & /gmanage)',
        text: 'Manage live giveaways cleanly with interactive Edit, End Early, and Reroll buttons directly inside Discord.',
      },
      {
        kind: 'New',
        lead: 'AI image generation & banner studio',
        text: 'Generate custom art via /imagine alongside high-resolution welcome and farewell banners rendered on the server.',
      },
    ],
  },
  {
    version: 'v2.8.0',
    date: 'June 18, 2026',
    title: 'Anti-Nuke real-time shield & Invite Tracker',
    summary:
      'Reinforced server safety with audit-log threat interception, role hierarchy enforcement, and invite attribution.',
    items: [
      {
        kind: 'New',
        lead: 'Anti-Nuke audit shield & whitelist',
        text: 'Intercept unauthorized mass bans, kicks, channel deletions, role edits, webhook creations, and rogue bot invites automatically.',
      },
      {
        kind: 'Improved',
        lead: 'Granular invite & hierarchy checks',
        text: 'Added invite join-sequence analytics (/invites info) and strict moderation hierarchy guards preventing privilege bypass.',
      },
    ],
  },
  {
    version: 'v2.5.0',
    date: 'May 12, 2026',
    title: 'Core gateway & concurrency optimization',
    summary:
      'Upgraded core runtime and shard state caching for sub-50ms command handling and reliable cluster uptime.',
    items: [
      {
        kind: 'Improved',
        lead: 'High-concurrency Discord.js v14 runtime',
        text: 'Moved command routing and guild caching onto the unified shard manager with fast slash-command dispatch.',
      },
    ],
  },
];

const PillBadge = ({ kind }: { kind: ChangeKind }) => {
  if (kind === 'New') {
    return (
      <span className="mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-full bg-[#92c8d2]/10 px-2.5 py-0.5 text-[11.5px] font-medium text-[#92c8d2] min-w-[88px] justify-center">
        <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
        New
      </span>
    );
  }
  if (kind === 'Improved') {
    return (
      <span className="mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-full bg-[#4ade80]/10 px-2.5 py-0.5 text-[11.5px] font-medium text-[#4ade80] min-w-[88px] justify-center">
        <Wrench className="h-3 w-3 shrink-0" aria-hidden="true" />
        Improved
      </span>
    );
  }
  return (
    <span className="mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-full bg-[#f0b232]/10 px-2.5 py-0.5 text-[11.5px] font-medium text-[#f0b232] min-w-[88px] justify-center">
      <Bug className="h-3 w-3 shrink-0" aria-hidden="true" />
      Fixed
    </span>
  );
};

export const UpdatesPage = () => {
  const navigate = useNavigate();
  const [showPreviews, setShowPreviews] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  return (
    <main className="min-h-screen bg-[#0c0d0d] text-white pt-28 pb-24">
      <Container size="xl" className="max-w-[1200px] px-5 sm:px-8">
        <div className="mb-6">
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/[0.08] bg-[#111212] text-xs font-medium text-zinc-300 hover:text-white hover:border-white/20 active:scale-[0.98] transition-all group cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" aria-hidden="true" />
            Back
          </button>
        </div>

        {/* Clean Hero Header matching editorial changelog layout */}
        <section
          aria-label="Updates overview"
          className="relative mb-10 overflow-hidden rounded-[2rem] border border-white/[0.07] px-7 py-10 sm:px-10 sm:py-12"
          style={{
            background:
              'radial-gradient(70% 120% at 0% 0%, hsla(240, 5%, 78%, 0.1), transparent 60%), linear-gradient(180deg, #131315 0%, #0e0e10 100%)',
            boxShadow: 'inset 0 1px 0 hsla(0, 0%, 100%, 0.06)',
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-45"
            style={{
              backgroundImage:
                'repeating-linear-gradient(-35deg, transparent, transparent 28px, rgba(255,255,255,0.018) 28px, rgba(255,255,255,0.018) 29px)',
            }}
          />
          <div className="relative z-10">
            <h1 className="text-[32px] sm:text-[44px] font-semibold leading-[1.1] tracking-[-0.045em] text-white">
              What&apos;s new <span className="text-white/40">in Fusion Bot.</span>
            </h1>
            <p className="mt-3 max-w-[600px] text-[15.5px] leading-relaxed text-[#a1a1aa]">
              Every release, newest first. Platform upgrades, dashboard refinements, and native Slash Commands across your Discord communities.
            </p>
          </div>
        </section>

        {/* Chronological 2-column changelog feed */}
        <section aria-label="Release changelog" className="space-y-6">
          {releases.map((release, idx) => {
            const isLatest = idx === 0;
            return (
              <article
                key={release.version}
                className="grid gap-4 md:grid-cols-[220px_1fr] items-start"
              >
                {/* Left metadata column */}
                <div className="md:pt-6">
                  <span
                    className={`inline-flex rounded-full border px-3 py-1 font-mono text-[12.5px] font-semibold ${
                      isLatest
                        ? 'border-[#92c8d2]/30 bg-[#92c8d2]/10 text-[#92c8d2]'
                        : 'border-white/[0.07] bg-[#111212] text-[#d4d4d8]'
                    }`}
                  >
                    {release.version}
                  </span>
                  <div className="mt-2 text-[13px] text-[#a1a1aa]">{release.date}</div>
                </div>

                {/* Right entry card */}
                <div className="rounded-[1.75rem] border border-white/[0.05] bg-[#111212] p-6 sm:p-7">
                  <h2 className="text-[20px] font-bold tracking-[-0.03em] text-white leading-snug">
                    {release.title}
                  </h2>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#a1a1aa]">
                    {release.summary}
                  </p>

                  <div className="mt-5 space-y-3.5">
                    {release.items.map((item, itemIdx) => (
                      <div key={itemIdx} className="flex items-start gap-3">
                        <PillBadge kind={item.kind} />
                        <p className="text-[14.5px] leading-relaxed text-[#d4d4d8]">
                          <strong className="font-semibold text-white">{item.lead}:</strong>{' '}
                          {item.text}
                        </p>
                      </div>
                    ))}
                  </div>

                  {release.version === 'v4.0.0' && (
                    <div className="mt-6 pt-5 border-t border-white/[0.06]">
                      <button
                        type="button"
                        onClick={() => setShowPreviews((prev) => !prev)}
                        className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-2 text-xs font-medium text-[#d4d4d8] hover:text-white hover:bg-white/[0.07] transition cursor-pointer"
                      >
                        <ShieldCheck className="w-3.5 h-3.5 text-[#92c8d2]" aria-hidden="true" />
                        <span>{showPreviews ? 'Hide' : 'View'} simulated interface previews (5)</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${showPreviews ? 'rotate-180' : ''}`}
                          aria-hidden="true"
                        />
                      </button>

                      {showPreviews && (
                        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
                          <div className="rounded-2xl bg-[#090d14] border border-white/10 overflow-hidden md:col-span-2">
                            <div className="bg-[#0f1420] px-4 py-2.5 border-b border-white/5 flex items-center justify-between text-xs text-white/60">
                              <span className="font-mono text-[11px] text-white font-semibold flex items-center gap-1.5">
                                <Server className="w-3 h-3 text-indigo-400" aria-hidden="true" /> Example Community — MCP Connect
                              </span>
                              <span className="font-mono text-[10px] text-emerald-400">Active &amp; Isolated</span>
                            </div>
                            <div className="p-4 text-xs grid grid-cols-1 lg:grid-cols-2 gap-4">
                              <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3.5 space-y-2 font-mono text-[11px]">
                                <div className="font-bold text-white flex items-center gap-1.5">
                                  <Brain className="w-3.5 h-3.5 text-indigo-400" aria-hidden="true" /> MCP Gateway
                                </div>
                                <div className="bg-black/40 p-2 rounded border border-white/5 text-indigo-300 truncate">
                                  https://panel.fusionhub.in/api/mcp/guild/100000000000000001
                                </div>
                                <div className="bg-black/40 p-2 rounded border border-white/5 text-emerald-400">
                                  fmc_live_•••••••••••••••••••••••••demo
                                </div>
                              </div>
                              <div className="bg-black/40 border border-white/5 rounded-xl p-3.5 space-y-2 text-[11.5px] text-white/80">
                                <div className="text-emerald-400 font-semibold flex items-center gap-1.5">
                                  <Check className="w-3.5 h-3.5" aria-hidden="true" /> Execution verified
                                </div>
                                <p>• Welcome banner routed to <code className="text-indigo-300">#welcome</code></p>
                                <p>• Anti-Nuke Shield status: <span className="text-emerald-400">Active</span></p>
                              </div>
                            </div>
                          </div>

                          <div className="rounded-2xl bg-[#090d14] border border-white/10 p-4 text-xs space-y-2">
                            <div className="font-mono text-[11px] text-white flex items-center justify-between">
                              <span className="flex items-center gap-1.5"><Sparkles className="w-3 h-3 text-indigo-400" aria-hidden="true" /> Embed Studio</span>
                              <span className="text-emerald-400">#announcements</span>
                            </div>
                            <div className="border-l-4 border-indigo-500 bg-[#1e1f22] p-3 rounded-r-lg text-[11.5px] text-white/75">
                              <strong className="text-white block mb-1">Welcome to Example Community!</strong>
                              Custom role picker &amp; giveaway notices formatted cleanly with #6366F1 coercion.
                            </div>
                          </div>

                          <div className="rounded-2xl bg-[#090d14] border border-white/10 p-4 text-xs space-y-2">
                            <div className="font-mono text-[11px] text-white flex items-center justify-between">
                              <span className="flex items-center gap-1.5"><Zap className="w-3 h-3 text-amber-400" aria-hidden="true" /> Auto Purge Engine</span>
                              <span className="text-emerald-400">Pins Protected</span>
                            </div>
                            <div className="bg-white/[0.02] border border-white/5 rounded-lg p-2.5 flex items-center justify-between">
                              <span className="text-white flex items-center gap-1.5"><Hash className="w-3 h-3 text-amber-400" aria-hidden="true" /> #bot-commands</span>
                              <span className="text-zinc-400">Every 24 Hours</span>
                            </div>
                          </div>

                          <div className="rounded-2xl bg-[#090d14] border border-white/10 p-4 text-xs space-y-2">
                            <div className="font-mono text-[11px] text-white flex items-center justify-between">
                              <span className="flex items-center gap-1.5"><Volume2 className="w-3 h-3 text-emerald-400" aria-hidden="true" /> Voice-Role Sync</span>
                              <span className="text-emerald-400">Active</span>
                            </div>
                            <div className="bg-white/[0.02] border border-white/5 rounded-lg p-2.5 flex items-center gap-2 text-white/80">
                              <span>General Voice</span>
                              <ArrowRight className="w-3 h-3 text-white/40" aria-hidden="true" />
                              <span className="text-emerald-400 font-mono">@Active Voice</span>
                            </div>
                          </div>

                          <div className="rounded-2xl bg-[#090d14] border border-white/10 p-4 text-xs space-y-2">
                            <div className="font-mono text-[11px] text-white flex items-center justify-between">
                              <span className="flex items-center gap-1.5"><Rocket className="w-3 h-3 text-cyan-400" aria-hidden="true" /> Levels &amp; XP</span>
                              <span className="text-cyan-400">From ₹79 Starter</span>
                            </div>
                            <div className="flex justify-between text-[11px] bg-black/40 rounded-lg p-2.5 border border-white/5">
                              <span className="text-white/80">#1 Alex (Example)</span>
                              <span className="font-mono text-cyan-400">Level 24 • 4,820 XP</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </section>

        {showTop && (
          <button
            type="button"
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 z-40 w-10 h-10 rounded-full border border-white/10 bg-[#111212]/90 backdrop-blur-md text-zinc-300 hover:text-white hover:border-white/25 flex items-center justify-center shadow-xl transition cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </Container>
    </main>
  );
};
