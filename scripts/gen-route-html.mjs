import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const publicDir = path.resolve(process.cwd(), 'public');
const templatePath = path.join(distDir, 'index.html');
if (!fs.existsSync(templatePath)) {
  console.error('dist/index.html missing — run vite build first');
  process.exit(1);
}

const template = fs.readFileSync(templatePath, 'utf8');
const todayIso = new Date().toISOString().split('T')[0];

const esc = (s) =>
  String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const sharedNav = (activePath) => {
  const links = [
    ['/', 'Home'],
    ['/commands', 'Slash Commands'],
    ['/updates', 'Updates'],
    ['/status', 'System Status'],
    ['/insider', 'Insider Program'],
    ['/about', 'About'],
    ['/contact', 'Contact']
  ];
  return `<nav class="ssr-nav" aria-label="Primary navigation">
    <a href="/" style="font-weight:800;font-size:1.1rem;color:#ffffff;text-decoration:none;">FUSION BOT</a>
    <div class="ssr-nav-links">
      ${links.map(([href, label]) => `<a href="${href}"${href === activePath ? ' aria-current="page" style="color:#60a5fa;font-weight:700;"' : ''}>${label}</a>`).join('')}
      <a href="https://docs.fusionhub.in/discord-bot/home">Documentation</a>
      <a href="https://panel.fusionhub.in/premium">Premium Plans</a>
    </div>
  </nav>`;
};

const sharedFooter = `<footer class="ssr-footer">
  <div>
    <a href="/">Home</a> |
    <a href="/commands">Commands</a> |
    <a href="/updates">Updates</a> |
    <a href="/status">Status</a> |
    <a href="/insider">Insider</a> |
    <a href="/about">About</a> |
    <a href="/contact">Contact</a> |
    <a href="https://panel.fusionhub.in/premium">Premium</a> |
    <a href="https://docs.fusionhub.in/discord-bot/home">Docs</a> |
    <a href="https://docs.fusionhub.in/discord-bot/privacy">Privacy Policy</a> |
    <a href="https://docs.fusionhub.in/discord-bot/terms">Terms of Service</a>
  </div>
  <p style="margin-top:12px;">&copy; 2026 Fusion Bot &bull; Owned &amp; Operated by <strong>CHAUDHARY TANMAY</strong> (FUSIONBOT / FUSIONHUB). Support: <a href="mailto:support@fusionhub.in">support@fusionhub.in</a></p>
</footer>`;

const buildBreadcrumb = (name, url) => ({
  '@type': 'BreadcrumbList',
  '@id': `${url}#breadcrumb`,
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Fusion Bot', item: 'https://bot.fusionhub.in/' },
    { '@type': 'ListItem', position: 2, name, item: url }
  ]
});

const routes = [
  {
    path: '/commands',
    file: 'commands.html',
    url: 'https://bot.fusionhub.in/commands',
    priority: '0.9',
    changefreq: 'weekly',
    title: '100+ Discord Slash Commands Directory | Fusion Bot',
    desc: 'Browse all native Discord Slash Commands (/) across Anti-Nuke, Moderation, Sunday AI, Voice Recording, Google Drive Backups, Tickets, and Utilities.',
    badge: '100+ Slash Commands',
    schema: () => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          '@id': 'https://bot.fusionhub.in/commands#webpage',
          url: 'https://bot.fusionhub.in/commands',
          name: '100+ Discord Slash Commands Directory | Fusion Bot',
          description: 'Complete directory of native Discord Slash Commands (/) supported by Fusion Bot.',
          isPartOf: { '@id': 'https://bot.fusionhub.in/#website' },
          about: { '@id': 'https://bot.fusionhub.in/#software' },
          breadcrumb: { '@id': 'https://bot.fusionhub.in/commands#breadcrumb' }
        },
        buildBreadcrumb('Slash Commands Directory', 'https://bot.fusionhub.in/commands'),
        {
          '@type': 'ItemList',
          name: 'Fusion Bot Slash Command Categories',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Security & Cloud Backups (/antinuke, /nukebackup, /nukerestore, /autobackup, /driveauth, /automod)' },
            { '@type': 'ListItem', position: 2, name: 'Moderation & Staff Tools (/ban, /kick, /timeout, /warn, /purge, /purgeall, /lockdown, /unlock, /slowmode, /snipe)' },
            { '@type': 'ListItem', position: 3, name: 'Voice Recording & Studio (/join, /stop, /recordings, /voice)' },
            { '@type': 'ListItem', position: 4, name: 'AI & Creative Media (/imagine, /ai, /aiblock, /enableai, /disableai, @mention)' },
            { '@type': 'ListItem', position: 5, name: 'Roles, Tickets & Automation (/rolecreate, /giverole, /ticketsetup, /setuplogs, /giveaway, /poll)' },
            { '@type': 'ListItem', position: 6, name: 'Utilities, Ciphers & Minigames (/help, /avatar, /banner, /userinfo, /serverinfo, /translate, /weather, /encode, /decode)' }
          ]
        }
      ]
    }),
    body: () => `<div class="ssr-container">
      ${sharedNav('/commands')}
      <main>
        <header class="ssr-hero">
          <h1>Official Discord Slash Commands (<code>/</code>) Catalog</h1>
          <p>Explore Fusion Bot’s 100+ native Discord Slash Commands spanning Anti-Nuke disaster recovery, automated Google Drive backups, moderation, Sunday AI, voice recording, tickets, and community games. Legacy prefix commands are retired; see our <a href="https://docs.fusionhub.in/discord-bot/notice" style="color:#60a5fa;">Slash Commands Transition Notice</a>.</p>
        </header>
        <div class="ssr-grid">
          <section class="ssr-card"><h2>Security &amp; Cloud Backups</h2><ul><li><code>/antinuke</code> — Enable real-time audit-log raid protection and role lockdown shields.</li><li><code>/nukebackup</code> &amp; <code>/nukerestore</code> — Save and restore channels, roles, and overwrites from encrypted Google Drive snapshots.</li><li><code>/autobackup</code> &amp; <code>/driveauth</code> — Connect personal Google Drive OAuth2 for 24h automated snapshots.</li><li><code>/automod</code> — Toggle spam, attachment, mention, link, and word filtering rules.</li></ul></section>
          <section class="ssr-card"><h2>Moderation &amp; Channel Control</h2><ul><li><code>/ban</code>, <code>/unban</code>, <code>/unbanall</code>, <code>/kick</code> — Audit-logged member enforcement with role hierarchy validation.</li><li><code>/timeout</code> &amp; <code>/untimeout</code> — Timed communication restriction across channels and voice.</li><li><code>/warn</code>, <code>/warnings</code>, <code>/clearwarns</code> — Persistent staff warning tracking.</li><li><code>/purge</code>, <code>/purgeall</code>, <code>/lockdown</code>, <code>/unlock</code>, <code>/slowmode</code>, <code>/snipe</code> — Fast channel cleanup and lockdown utilities.</li></ul></section>
          <section class="ssr-card"><h2>Voice Recording &amp; Audio Studio</h2><ul><li><code>/join</code> — Enter a voice channel and begin AES-256 encrypted per-speaker multi-track capture.</li><li><code>/stop</code> — End session and deliver private FLAC/WAV/MP3 download + delete keys via DM.</li><li><code>/recordings</code> — Inspect active recordings and automatic 48-hour purge countdowns.</li><li><code>/voice</code> — Configure natural text-to-speech playback and channel audio controls.</li></ul></section>
          <section class="ssr-card"><h2>AI Chat &amp; Creative Generation</h2><ul><li><code>@FUSION BOT &lt;message&gt;</code> — Bilingual conversational AI assistant supporting English, Hindi, and Hinglish.</li><li><code>/imagine</code> — Generate high-detail artwork, logos, stickers, and community illustrations.</li><li><code>/ai on|off</code>, <code>/aiblock</code>, <code>/enableai</code>, <code>/disableai</code> — Granular channel and server AI controls.</li></ul></section>
          <section class="ssr-card"><h2>Server Setup, Tickets &amp; Community</h2><ul><li><code>/ticketsetup</code> — Deploy multi-category ticket panels with transcript archival.</li><li><code>/setuplogs</code> — Provision 8 structured audit log channels (#mod-logs, #member-logs, etc.).</li><li><code>/rolecreate</code>, <code>/giverole</code>, <code>/role</code>, <code>/setup</code> — Bulk role operations and self-role setup.</li><li><code>/giveaway</code>, <code>/gmanage</code>, <code>/poll</code>, <code>/invites</code> — Interactive giveaways, polls, and invite attribution.</li></ul></section>
          <section class="ssr-card"><h2>Utilities, Ciphers &amp; Games</h2><ul><li><code>/help</code>, <code>/ping</code>, <code>/dashboard</code>, <code>/support</code> — Core bot diagnostics and panel links.</li><li><code>/avatar</code>, <code>/banner</code>, <code>/userinfo</code>, <code>/serverinfo</code>, <code>/servericon</code>, <code>/steal</code> — High-resolution media &amp; profile lookup up to 4096px.</li><li><code>/translate</code>, <code>/weather</code>, <code>/remindme</code>, <code>/iplookup</code>, <code>/minecraft</code>, <code>/encode</code>, <code>/decode</code>, <code>/password</code> — Daily utilities and ciphers.</li><li><code>/tictactoe</code>, <code>/blackjack</code>, <code>/rps</code>, <code>/slots</code>, <code>/flip</code>, <code>/ship</code> — Interactive Discord minigames.</li></ul></section>
        </div>
        <p style="text-align:center;">For full permission matrices, cooldowns, and examples per command, open the <a href="https://docs.fusionhub.in/discord-bot/commands" style="color:#60a5fa;">Complete Documentation Command Spec Reference</a>.</p>
      </main>
      ${sharedFooter}
    </div>`
  },
  {
    path: '/updates',
    file: 'updates.html',
    url: 'https://bot.fusionhub.in/updates',
    priority: '0.8',
    changefreq: 'weekly',
    title: 'Product Updates & Release Changelog | Fusion Bot',
    desc: 'Track recent Fusion Bot releases including compliance updates, native Slash Commands (v4.1.0), Visual Embed Studio, Auto Purge, and Voice-Role Links.',
    badge: 'Release Changelog',
    schema: () => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          '@id': 'https://bot.fusionhub.in/updates#webpage',
          url: 'https://bot.fusionhub.in/updates',
          name: 'Product Updates & Release Changelog | Fusion Bot',
          description: 'Chronological changelog covering Fusion Bot features, dashboard tools, and security releases.',
          dateModified: todayIso,
          isPartOf: { '@id': 'https://bot.fusionhub.in/#website' },
          breadcrumb: { '@id': 'https://bot.fusionhub.in/updates#breadcrumb' }
        },
        buildBreadcrumb('Updates & Changelog', 'https://bot.fusionhub.in/updates')
      ]
    }),
    body: () => `<div class="ssr-container">
      ${sharedNav('/updates')}
      <main>
        <header class="ssr-hero">
          <h1>Fusion Bot Product Updates &amp; Release History</h1>
          <p>Review every major platform upgrade across Fusion Bot Slash Commands, Sunday AI Copilot, automated Google Drive backups, and the web dashboard.</p>
        </header>
        <div class="ssr-grid">
          <article class="ssr-card"><h2>v4.2.0 — December 4, 2026</h2><p><strong>Compliance policies, per-route previews &amp; trial safeguards:</strong></p><ul><li>Dynamic 1200x630 per-page Open Graph preview cards across bot, panel, and docs domains.</li><li>Synchronized policy disclosures, Coming Soon gateway states, and 5–7 business day refund terms.</li><li>Hardened Discord OAuth trial checks, 1-server trial slot limits, and rate-limiting protections.</li></ul></article>
          <article class="ssr-card"><h2>v4.1.0 — October 29, 2026</h2><p><strong>Exclusive Native Slash Commands (/) &amp; Documentation Hub:</strong></p><ul><li>Retired legacy prefix commands (<code>!</code>, <code>?</code>) in favor of reliable native Slash Commands while keeping <code>@FUSION BOT</code> dedicated to Sunday AI.</li><li>Launched centralized searchable documentation at <a href="https://docs.fusionhub.in/discord-bot/home" style="color:#60a5fa;">docs.fusionhub.in</a> with 99 technical guides and API specs.</li><li>Removed legacy prefix settings from the web dashboard.</li></ul></article>
          <article class="ssr-card"><h2>v4.0.0 — October 29, 2026</h2><p><strong>Visual Embed Studio, Auto Purge &amp; Voice-Role Suite:</strong></p><ul><li>Launched WYSIWYG Embed Studio with live markdown preview, color presets, and JSON import/export.</li><li>Introduced Scheduled Auto Purge across up to 15 channels with bot/link/attachment filters.</li><li>Added automatic temporary Voice-Role Links and unlocked Levels &amp; XP starting on Starter (&#8377;79/mo / $3/mo).</li></ul></article>
          <article class="ssr-card"><h2>v3.8.0 — v2.5.0 — Security &amp; Core Foundation</h2><p>Expanded Anti-Nuke audit shields, multi-track AES-256 voice recording with 48h auto-purge, <code>/imagine</code> creative generation, interactive giveaways, and Discord.js v14 shard caching.</p></article>
        </div>
        <p style="text-align:center;">Need developer change history? Inspect the <a href="https://docs.fusionhub.in/discord-bot/changelog" style="color:#60a5fa;">Documentation Changelog</a> or live telemetry at <a href="/status" style="color:#60a5fa;">System Status</a>.</p>
      </main>
      ${sharedFooter}
    </div>`
  },
  {
    path: '/status',
    file: 'status.html',
    url: 'https://bot.fusionhub.in/status',
    priority: '0.8',
    changefreq: 'daily',
    title: 'Real-Time Shard & System Status | Fusion Bot',
    desc: 'Monitor live Discord gateway WebSocket latency, active clusters, Google Drive backup sync health, Sunday AI availability, and 99.99% uptime SLA.',
    badge: 'Live Telemetry',
    schema: () => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': 'https://bot.fusionhub.in/status#webpage',
          url: 'https://bot.fusionhub.in/status',
          name: 'Real-Time Shard & System Status | Fusion Bot',
          description: 'Real-time operational health, shard latency, cluster status, and incident runbook links for Fusion Bot.',
          dateModified: todayIso,
          isPartOf: { '@id': 'https://bot.fusionhub.in/#website' },
          breadcrumb: { '@id': 'https://bot.fusionhub.in/status#breadcrumb' }
        },
        buildBreadcrumb('System Status', 'https://bot.fusionhub.in/status')
      ]
    }),
    body: () => `<div class="ssr-container">
      ${sharedNav('/status')}
      <main>
        <header class="ssr-hero">
          <h1>Fusion Bot System Status &amp; Telemetry</h1>
          <p>Track real-time Discord gateway latency, active shard clusters, automated backup workers, web dashboard responsiveness, and AI service readiness.</p>
        </header>
        <div class="ssr-grid">
          <section class="ssr-card"><h2>Monitored Subsystems</h2><ul><li><strong>Discord Gateway &amp; Shards:</strong> Continuous WebSocket heartbeat monitoring, shard load balancing, and automatic cluster recovery tracking.</li><li><strong>Web Control Panel:</strong> Availability of <code>panel.fusionhub.in</code> OAuth2 login sessions, guild configuration persistence, and dashboard API endpoints.</li><li><strong>Google Drive Cloud Backup Worker:</strong> Daily encrypted JSON snapshot scheduling and instant restore pipeline health.</li><li><strong>Sunday AI &amp; Voice Recording Nodes:</strong> LLM inference gateway availability and 48-hour ephemeral audio cleanup workers.</li></ul></section>
          <section class="ssr-card"><h2>Public Machine-Readable Telemetry</h2><p>Integrators and monitoring tools can query live operational JSON endpoints documented in our <a href="https://docs.fusionhub.in/discord-bot/api" style="color:#60a5fa;">Developer API Portal</a>:</p><ul><li><code>GET /api/v1/health</code> — Gateway health, uptime seconds, and WebSocket latency summary.</li><li><code>GET /api/v1/stats</code> — Protected server totals, active member metrics, and operational shard counts.</li><li><code>GET /api/stats</code> — Detailed cluster capacity, heap telemetry, and shard matrix JSON.</li></ul></section>
          <section class="ssr-card"><h2>Security Incident &amp; SLA Runbook</h2><p>Fusion Bot targets high-availability clustering across protected communities with proactive cluster recovery notifications in the official community status feed. Review operational escalation windows, data protection commitments, and coordinated vulnerability reporting in our <a href="https://docs.fusionhub.in/discord-bot/status" style="color:#60a5fa;">Service Status &amp; Incident Runbook</a> or check <a href="/updates" style="color:#60a5fa;">recent platform releases</a>.</p></section>
        </div>
      </main>
      ${sharedFooter}
    </div>`
  },
  {
    path: '/insider',
    file: 'insider.html',
    url: 'https://bot.fusionhub.in/insider',
    priority: '0.7',
    changefreq: 'weekly',
    title: 'Insider Program & Partner Discord Communities | Fusion Bot',
    desc: 'Discover verified partner communities in the Fusion Bot Insider Program receiving early AI features, custom deployment support, and priority shard routing.',
    badge: 'Insider Program',
    schema: () => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': 'https://bot.fusionhub.in/insider#webpage',
          url: 'https://bot.fusionhub.in/insider',
          name: 'Insider Program & Partner Communities | Fusion Bot',
          description: 'Showcase of verified Discord partner servers participating in the Fusion Bot Insider Program.',
          isPartOf: { '@id': 'https://bot.fusionhub.in/#website' },
          breadcrumb: { '@id': 'https://bot.fusionhub.in/insider#breadcrumb' }
        },
        buildBreadcrumb('Insider Program', 'https://bot.fusionhub.in/insider')
      ]
    }),
    body: () => `<div class="ssr-container">
      ${sharedNav('/insider')}
      <main>
        <header class="ssr-hero">
          <h1>Fusion Bot Insider Program &amp; Partner Communities</h1>
          <p>The Insider Program highlights active Discord communities helping test next-generation Anti-Nuke protections, Sunday AI workflows, and high-concurrency server tools.</p>
        </header>
        <div class="ssr-grid">
          <section class="ssr-card"><h2>Featured Partner Communities</h2><ul><li><strong>Dark Brother's Family:</strong> Verified community powered and guarded by Fusion Bot Anti-Nuke, automated backups, and staff moderation modules.</li><li><strong>The Forest Department:</strong> International community flagship using 24/7 Nuke Guard, structured ticket workflows, and cloud snapshots.</li><li><strong>Deep's Army (QLYNK):</strong> Creator and gaming hub safeguarded with enterprise anti-raid defenses and sharded event telemetry.</li><li><strong>Crimson Rosewood:</strong> Creative lounge community running Fusion Bot role automation and engagement workflows.</li></ul></section>
          <section class="ssr-card"><h2>Insider Benefits &amp; Verification</h2><ul><li>Early access to beta Slash Commands, experimental Sunday AI Copilot capabilities, and visual studio templates.</li><li>Direct engineering feedback loop via our <a href="https://discord.gg/tHAGVXg3vT" style="color:#60a5fa;">Official Support Server</a> and priority issue triage.</li><li>Featured listing showcase with live Discord invite and member count synchronization via Fusion Bot APIs.</li></ul></section>
          <section class="ssr-card"><h2>How Communities Qualify</h2><p>Partner servers actively deploy Fusion Bot’s security stack (<code>/antinuke</code>, <code>/setuplogs</code>, and automated backups), maintain healthy moderation standards under our <a href="https://docs.fusionhub.in/discord-bot/acceptable-use" style="color:#60a5fa;">Acceptable Use Policy</a>, and opt in to public partner discovery.</p></section>
        </div>
      </main>
      ${sharedFooter}
    </div>`
  },
  {
    path: '/about',
    file: 'about.html',
    url: 'https://bot.fusionhub.in/about',
    priority: '0.7',
    changefreq: 'monthly',
    title: 'About Fusion Bot & Merchant Profile — CHAUDHARY TANMAY',
    desc: 'Learn about Fusion Bot’s mission, platform architecture, transparent INR/USD plans, digital SaaS delivery model, and operator CHAUDHARY TANMAY in Gujarat, India.',
    badge: 'Merchant Profile',
    schema: () => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'AboutPage',
          '@id': 'https://bot.fusionhub.in/about#webpage',
          url: 'https://bot.fusionhub.in/about',
          name: 'About Fusion Bot & Merchant Profile — CHAUDHARY TANMAY',
          description: 'Company background, technical architecture, transparent pricing, and legal operator information for Fusion Bot.',
          mainEntity: { '@id': 'https://bot.fusionhub.in/#organization' },
          isPartOf: { '@id': 'https://bot.fusionhub.in/#website' },
          breadcrumb: { '@id': 'https://bot.fusionhub.in/about#breadcrumb' }
        },
        buildBreadcrumb('About Us', 'https://bot.fusionhub.in/about')
      ]
    }),
    body: () => `<div class="ssr-container">
      ${sharedNav('/about')}
      <main>
        <header class="ssr-hero">
          <h1>About Fusion Bot &amp; Platform Architecture</h1>
          <p>Fusion Bot is an automated Discord server security, Google Drive disaster-recovery backup, AI chat, and community management platform operated in India by <strong>CHAUDHARY TANMAY</strong> trading as <strong>FUSIONBOT (FUSIONHUB)</strong>.</p>
        </header>
        <div class="ssr-grid">
          <section class="ssr-card"><h2>Verified Operator &amp; Legal Identity</h2><ul><li><strong>Proprietor / Legal Owner:</strong> CHAUDHARY TANMAY</li><li><strong>Trade Name:</strong> FUSIONBOT (FUSIONHUB)</li><li><strong>Physical Operating Address:</strong> Near Anjar-Adipur Highway, Adipur / Anjar, Kutch, Gujarat - 370205, India</li><li><strong>Grievance Officer:</strong> CHAUDHARY TANMAY (<a href="mailto:support@fusionhub.in" style="color:#60a5fa;">support@fusionhub.in</a>)</li></ul></section>
          <section class="ssr-card"><h2>Transparent Pricing &amp; Gateway Status</h2><ul><li><strong>Free Tier ($0 / &#8377;0):</strong> Core Anti-Nuke, moderation, tickets, voice recording, and Sunday AI Copilot.</li><li><strong>Starter Plan ($3/mo · &#8377;79/mo · &#8377;759/yr):</strong> 1 Server license, Google Drive backups, AI chat, and XP leveling.</li><li><strong>Pro Plan ($5/mo · &#8377;149/mo · &#8377;1,429/yr):</strong> 3 Server licenses, Dual Cloud backups, <code>/imagine</code> AI art, and custom branding.</li><li><strong>Payment Gateways:</strong> Direct India PG (INR/UPI/Cards) and Global Direct Checkout are currently Coming Soon; logged-in users can evaluate Premium with a 1-Month Free Trial (<code>FUSIONBOT</code>) on <a href="https://panel.fusionhub.in/premium" style="color:#60a5fa;">panel.fusionhub.in/premium</a>.</li></ul></section>
          <section class="ssr-card"><h2>Policies &amp; Compliance</h2><p>Read complete legal terms across <a href="https://docs.fusionhub.in/discord-bot/terms" style="color:#60a5fa;">Terms of Service</a>, <a href="https://docs.fusionhub.in/discord-bot/privacy" style="color:#60a5fa;">Privacy Policy</a>, <a href="https://docs.fusionhub.in/discord-bot/refund-policy" style="color:#60a5fa;">Refund Policy</a>, and <a href="https://docs.fusionhub.in/discord-bot/shipping-policy" style="color:#60a5fa;">Digital Delivery Policy</a>.</p></section>
        </div>
      </main>
      ${sharedFooter}
    </div>`
  },
  {
    path: '/contact',
    file: 'contact.html',
    url: 'https://bot.fusionhub.in/contact',
    priority: '0.7',
    changefreq: 'monthly',
    title: 'Contact Us & Support Desk | Fusion Bot (+91 7383718802)',
    desc: 'Contact CHAUDHARY TANMAY (FUSIONBOT / FUSIONHUB) for Discord bot technical help, billing, refunds, or privacy requests via support@fusionhub.in or Discord.',
    badge: 'Support Desk',
    schema: () => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ContactPage',
          '@id': 'https://bot.fusionhub.in/contact#webpage',
          url: 'https://bot.fusionhub.in/contact',
          name: 'Contact Us & Support Desk | Fusion Bot (+91 7383718802)',
          description: 'Official customer support, email, telephone, grievance contact, and Discord help desk for Fusion Bot.',
          mainEntity: { '@id': 'https://bot.fusionhub.in/#organization' },
          isPartOf: { '@id': 'https://bot.fusionhub.in/#website' },
          breadcrumb: { '@id': 'https://bot.fusionhub.in/contact#breadcrumb' }
        },
        buildBreadcrumb('Contact & Support', 'https://bot.fusionhub.in/contact')
      ]
    }),
    body: () => `<div class="ssr-container">
      ${sharedNav('/contact')}
      <main>
        <header class="ssr-hero">
          <h1>Contact Us &amp; Customer Support Desk</h1>
          <p>Reach the <strong>FUSIONBOT (FUSIONHUB)</strong> support and compliance team operated by <strong>CHAUDHARY TANMAY</strong> for technical assistance, billing inquiries, refunds, or DPDP Act / GDPR privacy requests.</p>
        </header>
        <div class="ssr-grid">
          <section class="ssr-card"><h2>Direct Contact Channels</h2><ul><li><strong>Support Email:</strong> <a href="mailto:support@fusionhub.in" style="color:#60a5fa;">support@fusionhub.in</a></li><li><strong>General Inquiries:</strong> <a href="mailto:mail@fusionhub.in" style="color:#60a5fa;">mail@fusionhub.in</a></li><li><strong>Privacy &amp; Data Protection:</strong> <a href="mailto:privacy@fusionhub.in" style="color:#60a5fa;">privacy@fusionhub.in</a></li><li><strong>Telephone:</strong> <a href="tel:+917383718802" style="color:#60a5fa;">+91 7383718802</a></li><li><strong>Operating Hours:</strong> 10:00 AM – 8:00 PM IST (Mon – Sat) + 24/7 Discord Support</li><li><strong>Physical Address:</strong> Near Anjar-Adipur Highway, Adipur / Anjar, Kutch, Gujarat - 370205, India</li></ul></section>
          <section class="ssr-card"><h2>Real-Time Discord &amp; Self-Service Help</h2><ul><li>Join our <a href="https://discord.gg/tHAGVXg3vT" style="color:#60a5fa;">Official Support Discord Server</a> for live developer troubleshooting, Anti-Nuke setup help, and bug triage.</li><li>Message <strong>Elaina</strong> directly in Fusion Bot DMs or use <strong>Docs AI</strong> on <a href="https://docs.fusionhub.in/discord-bot/support" style="color:#60a5fa;">docs.fusionhub.in</a> for guided setup answers.</li><li>Submit statutory DPDP Act 2023 or GDPR data access/deletion requests at <a href="https://panel.fusionhub.in/privacy/data-request" style="color:#60a5fa;">panel.fusionhub.in/privacy/data-request</a>.</li></ul></section>
          <section class="ssr-card"><h2>Billing, Refunds &amp; Escalation</h2><p>Eligible refund requests are processed within <strong>5–7 business days</strong> in accordance with our <a href="https://docs.fusionhub.in/discord-bot/refund-policy" style="color:#60a5fa;">Refund &amp; Cancellation Policy</a>. Both Direct India and Global payment gateways are currently Coming Soon; logged-in Discord users can test Starter or Pro features cleanly using the 1-Month Free Trial (<code>FUSIONBOT</code>) on <a href="https://panel.fusionhub.in/premium" style="color:#60a5fa;">panel.fusionhub.in/premium</a>.</p></section>
        </div>
      </main>
      ${sharedFooter}
    </div>`
  }
];

for (const r of routes) {
  const ogImg = `https://panel.fusionhub.in/api/og.png?title=${encodeURIComponent(r.title)}&desc=${encodeURIComponent(r.desc)}&url=${encodeURIComponent(r.url)}&badge=${encodeURIComponent(r.badge)}`;
  let html = template;
  html = html.replace(/<title>[^<]*<\/title>/i, `<title>${esc(r.title)}</title>`);
  html = html.replace(/<meta\s+name="title"\s+content="[^"]*"\s*>/i, `<meta name="title" content="${esc(r.title)}">`);
  html = html.replace(/<meta\s+name="description"\s+content="[^"]*"\s*>/i, `<meta name="description" content="${esc(r.desc)}">`);
  html = html.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*>/i, `<link rel="canonical" href="${esc(r.url)}">`);
  html = html.replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*>/i, `<meta property="og:url" content="${esc(r.url)}">`);
  html = html.replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*>/i, `<meta property="og:title" content="${esc(r.title)}">`);
  html = html.replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*>/i, `<meta property="og:description" content="${esc(r.desc)}">`);
  html = html.replace(/<meta\s+property="og:image"\s+content="[^"]*"\s*>/i, `<meta property="og:image" content="${esc(ogImg)}">`);
  html = html.replace(/<meta\s+name="twitter:url"\s+content="[^"]*"\s*>/i, `<meta name="twitter:url" content="${esc(r.url)}">`);
  html = html.replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*>/i, `<meta name="twitter:title" content="${esc(r.title)}">`);
  html = html.replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*>/i, `<meta name="twitter:description" content="${esc(r.desc)}">`);
  html = html.replace(/<meta\s+name="twitter:image"\s+content="[^"]*"\s*>/i, `<meta name="twitter:image" content="${esc(ogImg)}">`);

  const routeJsonLd = `<!-- SSR_JSONLD_START -->\n    <script type="application/ld+json">${JSON.stringify(r.schema())}</script>\n    <!-- SSR_JSONLD_END -->`;
  html = html.replace(/<!-- SSR_JSONLD_START -->[\s\S]*?<!-- SSR_JSONLD_END -->/, () => routeJsonLd);

  const routeBody = `<!-- SSR_BODY_START -->\n        ${r.body()}\n        <!-- SSR_BODY_END -->`;
  html = html.replace(/<!-- SSR_BODY_START -->[\s\S]*?<!-- SSR_BODY_END -->/, () => routeBody);

  fs.writeFileSync(path.join(distDir, r.file), html, 'utf8');
  console.log(`[gen-route-html] Wrote dist/${r.file} (${r.url})`);
}

// Keep dist/sitemap.xml & public/sitemap.xml synced with canonical HTTP 200 pages
const sitemapUrls = [
  { url: 'https://bot.fusionhub.in/', changefreq: 'daily', priority: '1.0' },
  ...routes.map((r) => ({ url: r.url, changefreq: r.changefreq, priority: r.priority }))
];
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls
  .map((u) => `  <url>\n    <loc>${u.url}</loc>\n    <lastmod>${todayIso}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`)
  .join('\n')}\n</urlset>\n`;
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
if (fs.existsSync(publicDir)) {
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');
}
console.log(`[gen-route-html] Synced sitemap.xml (${sitemapUrls.length} canonical URLs, lastmod ${todayIso})`);
