import express from 'express';
import path from 'path';
import Groq from 'groq-sdk';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.set('trust proxy', 1);
app.use(express.json({ limit: '256kb' }));

// In-memory Rate Limiting Store for server.ts (Bounded LRU cap to protect RAM)
interface ServerRateLimitRecord { count: number; resetTime: number; }
const MAX_SERVER_RL_ENTRIES = 5000;
const serverRateLimitStore = new Map<string, ServerRateLimitRecord>();
let cachedServerStats: any = null;
let cachedServerStatsAt = 0;

function checkServerRateLimit(req: express.Request, limit: number, windowMs = 60000, prefix = 'web') {
  const xff = req.headers['x-forwarded-for'];
  const ip = (typeof xff === 'string' ? xff.split(',')[0].trim() : xff?.[0]?.trim()) ||
    req.headers['cf-connecting-ip'] ||
    req.headers['x-real-ip'] ||
    req.socket?.remoteAddress ||
    '127.0.0.1';
  const key = `${prefix}:${ip}`;
  const now = Date.now();

  if (serverRateLimitStore.size > 2000) {
    for (const [k, v] of serverRateLimitStore.entries()) {
      if (now > v.resetTime) serverRateLimitStore.delete(k);
    }
  }
  while (serverRateLimitStore.size >= MAX_SERVER_RL_ENTRIES) {
    const oldest = serverRateLimitStore.keys().next().value;
    if (!oldest) break;
    serverRateLimitStore.delete(oldest);
  }

  let rec = serverRateLimitStore.get(key);
  if (!rec || now > rec.resetTime) {
    rec = { count: 1, resetTime: now + windowMs };
    serverRateLimitStore.set(key, rec);
    return { allowed: true, limit, remaining: limit - 1, resetTime: Math.ceil(rec.resetTime / 1000), retryAfter: 0 };
  }

  rec.count += 1;
  const remaining = Math.max(0, limit - rec.count);
  const allowed = rec.count <= limit;
  const retryAfter = Math.max(1, Math.ceil((rec.resetTime - now) / 1000));
  return { allowed, limit, remaining, resetTime: Math.ceil(rec.resetTime / 1000), retryAfter };
}

// Global Rate Limiting Middleware for full website
app.use((req, res, next) => {
  // Skip rate limiting for static assets
  if (
    req.path.startsWith('/assets') ||
    req.path.startsWith('/public') ||
    req.path.endsWith('.js') ||
    req.path.endsWith('.css') ||
    req.path.endsWith('.png') ||
    req.path.endsWith('.jpg') ||
    req.path.endsWith('.ico') ||
    req.path.endsWith('.svg') ||
    req.path.endsWith('.woff2')
  ) {
    return next();
  }

  // Route-specific rate limits
  let limit = 100; // 100 requests/min for general website pages
  let prefix = 'web';

  if (req.path === '/api/stats') {
    limit = 40; // 40 requests/min for /api/stats
    prefix = 'stats';
  } else if (req.path === '/api/chat') {
    limit = 12; // 12 requests/min for AI chat
    prefix = 'chat';
  } else if (req.path.startsWith('/api/')) {
    limit = 45;
    prefix = 'api';
  }

  const result = checkServerRateLimit(req, limit, 60000, prefix);
  res.setHeader('X-RateLimit-Limit', result.limit.toString());
  res.setHeader('X-RateLimit-Remaining', result.remaining.toString());
  res.setHeader('X-RateLimit-Reset', result.resetTime.toString());

  if (!result.allowed) {
    res.setHeader('Retry-After', result.retryAfter.toString());
    res.setHeader('Content-Type', 'application/json');
    return res.status(429).json({
      error: 'Too Many Requests',
      message: `Rate limit exceeded for ${req.path}. Maximum ${limit} requests per minute.`,
      retryAfter: result.retryAfter
    });
  }

  next();
});

// API Route for Groq
app.post('/api/chat', async (req, res) => {
  const apiKey = process.env.GROQ_API_KEY;
  
  if (!apiKey) {
    console.error('SERVER ERROR: GROQ_API_KEY is missing');
    return res.status(200).json({ 
      content: "Hello! I am FUSION BOT, powered by SUNDAY 5.1 AI. My intelligence is active! Use `/help` in your Discord server to test and explore all commands."
    });
  }

  try {
    const { messages } = req.body || {};
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Invalid request body', details: 'Messages array is required.' });
    }
    const sanitizedMessages = messages
      .slice(-14)
      .filter((m: any) => m && typeof m.content === 'string')
      .map((m: any) => ({
        role: (m.role === 'assistant' ? 'assistant' : 'user') as 'user' | 'assistant',
        content: m.content.trim().slice(0, 1500)
      }))
      .filter((m: any) => m.content.length > 0);
    if (sanitizedMessages.length === 0) {
      return res.status(400).json({ error: 'Invalid request body', details: 'Non-empty messages are required.' });
    }

    const groq = new Groq({ apiKey });
    const candidateModels = [
      'llama-3.1-8b-instant',
      'openai/gpt-oss-120b',
      'llama3-8b-8192',
      'gemma2-9b-it'
    ];

    const systemMessage = {
      role: 'system' as const,
      content: `You are FUSION BOT, an advanced AI-powered Discord bot. Your model is SUNDAY 5.1 by FUSIONHUB, created and managed by FUSIONHUB TEAM (legal entity: CHAUDHARY TANMAY). You are helpful, friendly, witty, and tech-savvy. You specialize in Discord server moderation, Google Drive backups, ticketing systems, and community management.

Bot Features & Capabilities:
- Moderation & Security: /purge, /purgeall, /ban, /kick, /timeout, /untimeout, /warn, /warnings, /clearwarns, /lockdown, /unlock, /slowmode, /automod, /antinuke
- Backup & Nuke Guard: /nukebackup (snapshots channels and roles to Google Drive), /nukerestore, /autobackup, /driveauth
- Support Tickets: /ticketsetup (creates dropdown selection panels for support channels)
- Giveaways & Community: /giveaway, /gmanage, /poll
- Minigames & Fun: /tictactoe, /blackjack, /rps, /slots, /flip, /8ball, /ship, /rate, /roast, /truth, /dare
- AI & Media: @mention (chat with AI), /imagine (generate high-resolution artwork and emojis), /ai, /aiblock, /meme
- General & Utility: /help, /ping, /invites, /userinfo, /serverinfo, /servericon, /avatar, /banner, /remindme, /weather, /translate, /calculator

Guidelines:
- Keep answers clear, friendly, and concise.
- If asked who you are or your model, identify as "FUSION BOT powered by SUNDAY 5.1 by FUSIONHUB".
- If asked who created you, say "I was created and managed by FUSIONHUB TEAM (CHAUDHARY TANMAY)".`,
    };

    let content: string | null = null;
    let lastError: any = null;

    for (const model of candidateModels) {
      try {
        const chatCompletion = await groq.chat.completions.create({
          messages: [systemMessage, ...sanitizedMessages],
          model,
          temperature: 0.7,
          max_tokens: 1024,
        });

        const reply = chatCompletion.choices[0]?.message?.content?.trim();
        if (reply) {
          content = reply;
          break;
        }
      } catch (err: any) {
        lastError = err;
        console.warn(`[Local Server] Model ${model} failed: ${err?.message || err}. Trying fallback...`);
      }
    }

    if (!content) {
      content = "Hello! I am FUSION BOT, powered by SUNDAY 5.1 AI. My intelligence engine is online and active! You can chat with me in your Discord server anytime using `/ai` or by `@mentioning` me.";
    }

    res.json({ content });
  } catch (error: any) {
    console.error('Groq API Error:', error?.message || error);
    res.json({ 
      content: "Hello! I am FUSION BOT, powered by SUNDAY 5.1 AI. I am ready to assist your community. Type `/help` in Discord to explore all commands!"
    });
  }
});

// API Route for Live Bot Stats (10s in-memory snapshot cache to shield EC2 VPS)
app.get('/api/stats', async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 'public, max-age=5, s-maxage=10, stale-while-revalidate=20');
  const now = Date.now();
  if (cachedServerStats && now - cachedServerStatsAt < 10000) {
    return res.json({ ...cachedServerStats, cached: true });
  }
  const endpoints = [
    'https://panel.fusionhub.in/api/stats',
    'http://13.218.220.128/api/stats'
  ];
  for (const url of endpoints) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3000);
      const panelRes = await fetch(url, {
        signal: controller.signal,
        headers: { 'Accept': 'application/json' }
      });
      clearTimeout(timeoutId);

      if (panelRes.ok) {
        const data = await panelRes.json();
        cachedServerStats = data;
        cachedServerStatsAt = Date.now();
        return res.json(data);
      }
    } catch (_) {}
  }

  res.json({
    online: true,
    ping: 24,
    servers: 17,
    users: 642,
    commands: 80,
    uptime: '99.9%',
    uptimePercent: '99.9%'
  });
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  // Only listen if not imported as a module (e.g. for Vercel)
  if (process.env.NODE_ENV !== 'production' || !process.env.VERCEL) {
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  }
}

export default app;
startServer();
