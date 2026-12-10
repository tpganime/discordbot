import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Nav } from './components/Nav';
import { ScrollToTop } from './components/ScrollToTop';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { AIConsole } from './components/AIConsole';
import { NukeGuard } from './components/NukeGuard';
import { Footer } from './components/Footer';
import { ComparisonTable } from './components/ComparisonTable';
import { FAQSection } from './components/FAQSection';
import { WinterFrostEffect } from './components/WinterFrostEffect';

const CommandsPage = lazy(() => import('./pages/CommandsPage').then((m) => ({ default: m.CommandsPage })));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage').then((m) => ({ default: m.PrivacyPage })));
const TermsPage = lazy(() => import('./pages/TermsPage').then((m) => ({ default: m.TermsPage })));
const UpdatesPage = lazy(() => import('./pages/UpdatesPage').then((m) => ({ default: m.UpdatesPage })));
const StatusPage = lazy(() => import('./pages/StatusPage').then((m) => ({ default: m.StatusPage })));
const InsiderPage = lazy(() => import('./pages/InsiderPage').then((m) => ({ default: m.InsiderPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const CustomCursor = lazy(() => import('./components/CustomCursor').then((m) => ({ default: m.CustomCursor })));
import {
  DISCORD_INVITE_URL,
  TEMPLATES_ENABLED,
  TEMPLATES_URL,
  DOCS_URL,
  DOCS_TERMS_URL,
  DOCS_PRIVACY_URL,
  DOCS_NOTICE_URL,
  DOCS_REFUND_URL,
  DOCS_SHIPPING_URL,
  PREMIUM_URL
} from './constants';

const ExternalRedirect = ({ to }: { to: string }) => {
  React.useEffect(() => {
    window.location.replace(to);
  }, [to]);
  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white p-6">
      <div className="text-center space-y-4">
        <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-sm text-white/70">Redirecting to <a href={to} className="text-blue-400 underline">{to}</a>...</p>
      </div>
    </div>
  );
};

const HomePage = () => (
  <main>
    <Hero />
    <Features />
    <AIConsole />
    <NukeGuard />
    <ComparisonTable />
    <FAQSection />
  </main>
);

const PartnerRedirect = ({ code }: { code: string }) => {
  React.useEffect(() => {
    // Attempt tracking referral beacon then redirect to bot invite
    fetch(`https://panel.fusionhub.in/api/track/${code}?type=click`, { mode: 'no-cors' }).finally(() => {
      window.location.href = `https://panel.fusionhub.in/${code}`;
    });
    // Fallback if panel server is unreachable within 1.5s
    const timer = setTimeout(() => {
      window.location.href = DISCORD_INVITE_URL;
    }, 1500);
    return () => clearTimeout(timer);
  }, [code]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white p-6">
      <div className="text-center space-y-4">
        <div className="w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto" />
        <h2 className="text-xl font-bold">Redirecting to Fusion Bot Invite...</h2>
        <p className="text-sm text-white/50">Taking you to Discord authorization.</p>
      </div>
    </div>
  );
};

const App = () => {
  React.useEffect(() => {
    // Only register mouse movements on desktop with fine pointers
    if (!window.matchMedia('(pointer: fine)').matches) return;

    let rafId: number | null = null;
    const handleMouseMove = (e: MouseEvent) => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth) * 100;
        const y = (e.clientY / window.innerHeight) * 100;
        document.documentElement.style.setProperty('--mouse-x', `${x}%`);
        document.documentElement.style.setProperty('--mouse-y', `${y}%`);
        rafId = null;
      });
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-black text-white selection:bg-blue-600 selection:text-white relative">
        {/* Global Background (Lightweight on mobile) */}
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute inset-0 bg-[#020617]" />
          
          {/* Reactive Mouse Glow (Desktop Only) */}
          <div 
            className="absolute inset-0 opacity-40 transition-opacity duration-1000 hidden md:block"
            style={{
              background: `radial-gradient(circle 800px at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(30, 58, 138, 0.25), transparent 80%)`
            }}
          />

          {/* Optimized Ambient Glows */}
          <div 
            className="absolute -top-[10%] -left-[5%] w-[50%] h-[50%] rounded-full bg-blue-900/15 blur-[60px] md:blur-[140px] pointer-events-none"
          />
          <div 
            className="absolute -bottom-[10%] -right-[5%] w-[50%] h-[50%] rounded-full bg-blue-800/10 blur-[60px] md:blur-[140px] opacity-40 pointer-events-none"
          />
        </div>

        <div className="relative z-10">
          <Suspense fallback={null}>
            <CustomCursor />
          </Suspense>
          <WinterFrostEffect />
          <Nav />
          <Suspense fallback={<div className="min-h-screen bg-black" />}>
            <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/insider" element={<InsiderPage />} />
            <Route path="/insider-program" element={<InsiderPage />} />
            <Route path="/commands" element={<CommandsPage />} />
            <Route path="/updates" element={<UpdatesPage />} />
            <Route path="/status" element={<StatusPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/about-us" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/contact-us" element={<ContactPage />} />
            <Route path="/support" element={<ContactPage />} />
            <Route path="/privacy" element={<ExternalRedirect to={DOCS_PRIVACY_URL} />} />
            <Route path="/privacy-policy" element={<ExternalRedirect to={DOCS_PRIVACY_URL} />} />
            <Route path="/terms" element={<ExternalRedirect to={DOCS_TERMS_URL} />} />
            <Route path="/terms-of-service" element={<ExternalRedirect to={DOCS_TERMS_URL} />} />
            <Route path="/notice" element={<ExternalRedirect to={DOCS_NOTICE_URL} />} />
            <Route path="/docs" element={<ExternalRedirect to={DOCS_URL} />} />
            <Route path="/premium" element={<ExternalRedirect to={PREMIUM_URL} />} />
            <Route path="/pricing" element={<ExternalRedirect to={PREMIUM_URL} />} />
            <Route path="/templates" element={TEMPLATES_ENABLED ? <ExternalRedirect to={TEMPLATES_URL} /> : <HomePage />} />
            <Route path="/developers" element={<ExternalRedirect to="https://docs.fusionhub.in/discord-bot/api" />} />
            <Route path="/refund" element={<ExternalRedirect to={DOCS_REFUND_URL} />} />
            <Route path="/refund-policy" element={<ExternalRedirect to={DOCS_REFUND_URL} />} />
            <Route path="/shipping" element={<ExternalRedirect to={DOCS_SHIPPING_URL} />} />
            <Route path="/shipping-policy" element={<ExternalRedirect to={DOCS_SHIPPING_URL} />} />
            
            {/* Custom Partner / Referrals Routes */}
            <Route path="/fd" element={<PartnerRedirect code="fd" />} />
            <Route path="/invite/fd" element={<PartnerRedirect code="fd" />} />
            <Route path="/join/fd" element={<PartnerRedirect code="fd" />} />

            <Route path="/kaito" element={<PartnerRedirect code="kaito" />} />
            <Route path="/invite/kaito" element={<PartnerRedirect code="kaito" />} />
            <Route path="/join/kaito" element={<PartnerRedirect code="kaito" />} />

            <Route path="/rosewood" element={<PartnerRedirect code="rosewood" />} />
            <Route path="/invite/rosewood" element={<PartnerRedirect code="rosewood" />} />
            <Route path="/join/rosewood" element={<PartnerRedirect code="rosewood" />} />

            <Route path="/qlynk" element={<PartnerRedirect code="qlynk" />} />
            <Route path="/invite/qlynk" element={<PartnerRedirect code="qlynk" />} />
            <Route path="/join/qlynk" element={<PartnerRedirect code="qlynk" />} />
          </Routes>
          </Suspense>
          <Footer />
        </div>
      </div>
    </Router>
  );
};

export default App;
