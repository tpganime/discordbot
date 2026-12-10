import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const templatePath = path.join(distDir, 'index.html');
if (!fs.existsSync(templatePath)) {
  console.error('dist/index.html missing — run vite build first');
  process.exit(1);
}

const template = fs.readFileSync(templatePath, 'utf8');

const escAttr = (s) =>
  String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const routes = [
  {
    file: 'commands.html',
    url: 'https://bot.fusionhub.in/commands',
    title: 'Slash Commands Directory | Fusion Bot',
    desc: 'Browse all 100 native Discord Slash Commands (/) across Anti-Nuke, Moderation, Sunday AI, Voice Recording, Google Drive Backups, and Automation.',
    badge: '100+ Slash Commands'
  },
  {
    file: 'updates.html',
    url: 'https://bot.fusionhub.in/updates',
    title: 'Product Updates & Changelog | Fusion Bot',
    desc: 'Latest Fusion Bot platform updates, Slash Commands (/) transition notes, compliance policy updates, and AI feature releases.',
    badge: 'Changelog'
  },
  {
    file: 'status.html',
    url: 'https://bot.fusionhub.in/status',
    title: 'Real-Time Shard & Service Status | Fusion Bot',
    desc: 'Inspect live gateway latency, active clusters, API readiness, and incident history for Fusion Bot.',
    badge: 'Live Telemetry'
  },
  {
    file: 'insider.html',
    url: 'https://bot.fusionhub.in/insider',
    title: 'Insider Program & VIP Partner Communities | Fusion Bot',
    desc: 'Explore verified Discord partner communities enrolled in the Fusion Bot Insider Program.',
    badge: 'Insider Program'
  },
  {
    file: 'about.html',
    url: 'https://bot.fusionhub.in/about',
    title: 'About Us & Merchant Profile | Fusion Bot (CHAUDHARY TANMAY)',
    desc: 'Official legal entity, Gujarat India physical address, payment gateway status (Global & India Gateways Coming Soon), transparent INR/USD pricing, and digital fulfillment details.',
    badge: 'Merchant Profile'
  },
  {
    file: 'contact.html',
    url: 'https://bot.fusionhub.in/contact',
    title: 'Contact Us & Support Desk | Fusion Bot (+91 7383718802)',
    desc: 'Reach CHAUDHARY TANMAY (FUSIONBOT / FUSIONHUB) via support@fusionhub.in, +91 7383718802, or Discord Support Server.',
    badge: 'Support Desk'
  }
];

for (const r of routes) {
  const ogImg = `https://panel.fusionhub.in/api/og.png?title=${encodeURIComponent(r.title)}&desc=${encodeURIComponent(r.desc)}&url=${encodeURIComponent(r.url)}&badge=${encodeURIComponent(r.badge)}`;
  let html = template;
  html = html.replace(/<title>[^<]*<\/title>/i, `<title>${escAttr(r.title)}</title>`);
  html = html.replace(/<meta\s+name="title"\s+content="[^"]*"\s*>/i, `<meta name="title" content="${escAttr(r.title)}">`);
  html = html.replace(/<meta\s+name="description"\s+content="[^"]*"\s*>/i, `<meta name="description" content="${escAttr(r.desc)}">`);
  html = html.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*>/i, `<link rel="canonical" href="${escAttr(r.url)}">`);
  html = html.replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*>/i, `<meta property="og:url" content="${escAttr(r.url)}">`);
  html = html.replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*>/i, `<meta property="og:title" content="${escAttr(r.title)}">`);
  html = html.replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*>/i, `<meta property="og:description" content="${escAttr(r.desc)}">`);
  html = html.replace(/<meta\s+property="og:image"\s+content="[^"]*"\s*>/i, `<meta property="og:image" content="${escAttr(ogImg)}">`);
  html = html.replace(/<meta\s+name="twitter:url"\s+content="[^"]*"\s*>/i, `<meta name="twitter:url" content="${escAttr(r.url)}">`);
  html = html.replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*>/i, `<meta name="twitter:title" content="${escAttr(r.title)}">`);
  html = html.replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*>/i, `<meta name="twitter:description" content="${escAttr(r.desc)}">`);
  html = html.replace(/<meta\s+name="twitter:image"\s+content="[^"]*"\s*>/i, `<meta name="twitter:image" content="${escAttr(ogImg)}">`);
  fs.writeFileSync(path.join(distDir, r.file), html, 'utf8');
  console.log(`[gen-route-html] Wrote dist/${r.file} (${r.url})`);
}
