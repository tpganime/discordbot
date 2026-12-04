import React from 'react';
import { motion } from 'framer-motion';
import { Lock, ArrowLeft, Shield, Eye, Database, Server, UserCheck, Trash2, Mail, CreditCard } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';
import { Typography } from '../components/ui/Typography';
import { 
  SUPPORT_EMAIL, PRIVACY_EMAIL, DASHBOARD_URL, 
  LEGAL_ENTITY_NAME, BUSINESS_NAME, OFFICIAL_PHONE, PHYSICAL_ADDRESS, GRIEVANCE_OFFICER 
} from '../constants';

export const PrivacyPage = () => {
  const navigate = useNavigate();
  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  return (
    <main className="pt-32 pb-24">
      <Section spacing="xl">
        <Container size="md">
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs font-semibold text-white/60 hover:text-white hover:bg-white/10 active:scale-[0.98] mb-12 transition-all group cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            Back
          </button>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-14 h-14 rounded-[20px] bg-blue-500/15 border border-blue-500/25 flex items-center justify-center mb-8 shadow-lg">
              <Lock className="w-7 h-7 text-blue-400" />
            </div>
            <Typography variant="h1" weight="bold" className="mb-3 text-3xl sm:text-5xl tracking-[-0.035em]">
              Privacy <span className="text-blue-500">Policy</span>
            </Typography>
            <Typography variant="small" className="text-white/40 mb-10 block tracking-tight">
              Effective Date: December 7, 2026 • Last Updated: December 4, 2026 • Compliant with Indian DPDP Act 2023, Razorpay &amp; Cashfree Merchant Guidelines
            </Typography>
            
            <div className="p-8 md:p-12 rounded-[32px] border border-white/10 bg-white/[0.03] backdrop-blur-3xl shadow-2xl space-y-8 text-white/80 text-sm leading-relaxed tracking-tight">
              
              <section className="space-y-3">
                <Typography variant="h4" weight="bold" className="text-blue-400 flex items-center gap-2 text-lg">
                  <Shield className="w-5 h-5" /> 1. Commitment to Privacy &amp; Data Protection
                </Typography>
                <Typography variant="p" className="text-white/70">
                  <strong>{LEGAL_ENTITY_NAME}</strong> (operating as <strong>{BUSINESS_NAME}</strong>) values your privacy. This Privacy Policy outlines how we collect, handle, store, and safeguard your personal data when you interact with <strong>Fusion Bot</strong>, our web management dashboard at <a href={DASHBOARD_URL} className="text-blue-400 hover:underline">panel.fusionhub.in</a>, and our website at <a href="https://bot.fusionhub.in" className="text-blue-400 hover:underline">bot.fusionhub.in</a>.
                </Typography>
              </section>

              <section className="space-y-3">
                <Typography variant="h4" weight="bold" className="text-blue-400 flex items-center gap-2 text-lg">
                  <Database className="w-5 h-5" /> 2. Information We Collect
                </Typography>
                <div className="space-y-2 text-white/70">
                  <p>• <strong>Discord Account Data:</strong> Discord User ID, username, discriminator, avatar, and your Discord-connected email address (requested via OAuth2 <code>email</code> scope) when you authenticate via Discord OAuth2 to access the web panel.</p>
                  <p>• <strong>Server &amp; Channel Metadata:</strong> Discord Guild ID, channel IDs, role IDs, custom bot settings, welcome messages, and ticket configs necessary for bot features.</p>
                  <p>• <strong>Google Drive OAuth Tokens:</strong> Encrypted authorization tokens used exclusively to perform user-requested disaster recovery backups (<code>/nukebackup</code>). We never access, read, or monetize other files in your Google Drive.</p>
                  <p>• <strong>Transactional Data:</strong> Order IDs, billing email, amount, payment timestamp, and transaction status provided by RBI-authorized payment partners (Razorpay Software Private Limited, Cashfree Payments India Private Limited) or Patreon upon subscription purchase.</p>
                </div>
              </section>

              <section className="space-y-3">
                <Typography variant="h4" weight="bold" className="text-blue-400 flex items-center gap-2 text-lg">
                  <CreditCard className="w-5 h-5" /> 3. Payment Processing (Razorpay, Cashfree &amp; Patreon)
                </Typography>
                <div className="p-4 rounded-2xl bg-blue-950/30 border border-blue-500/20 space-y-2">
                  <p className="text-white/90 font-semibold">🔒 PCI-DSS Level 1 Compliant Payment Processing</p>
                  <p className="text-xs text-white/70 leading-relaxed">
                    Domestic INR payment processing is configured for RBI-authorized payment gateways <strong>Razorpay Software Private Limited</strong> and <strong>Cashfree Payments India Private Limited</strong> (currently completing merchant review / Coming Soon), and USD plans are handled via <strong>Patreon</strong>. {BUSINESS_NAME} <strong>NEVER collects, stores, or processes</strong> sensitive financial credentials such as credit/debit card numbers, CVVs, net banking passwords, or UPI PINs.
                  </p>
                </div>
              </section>

              <section className="space-y-3">
                <Typography variant="h4" weight="bold" className="text-blue-400 flex items-center gap-2 text-lg">
                  <Server className="w-5 h-5" /> 4. How We Use Your Information
                </Typography>
                <div className="space-y-2 text-white/70">
                  <p>We use the collected information strictly to:</p>
                  <ul className="list-disc list-inside space-y-1 pl-2 text-white/60">
                    <li>Deliver bot features (AutoMod, Reaction Roles, Welcome Cards, Ticket Systems).</li>
                    <li>Provision and authenticate premium subscription licenses across Discord shards.</li>
                    <li>Generate automated Google Drive server disaster snapshots upon admin execution.</li>
                    <li>Provide customer support, billing resolution, and notify server owners of critical security or legal policy updates (via Bot DM and alert@fusionhub.in).</li>
                  </ul>
                </div>
              </section>

              <section className="space-y-3">
                <Typography variant="h4" weight="bold" className="text-blue-400 flex items-center gap-2 text-lg">
                  <Eye className="w-5 h-5" /> 5. Data Sharing &amp; Third Parties
                </Typography>
                <Typography variant="p" className="text-white/70">
                  We <strong>do not sell, rent, trade, or monetize</strong> your personal data to third parties. Data is shared only with essential infrastructure partners:
                </Typography>
                <ul className="list-disc list-inside space-y-1 pl-2 text-white/60 text-xs">
                  <li><strong>Discord API:</strong> For gateway websocket communication and command routing.</li>
                  <li><strong>Razorpay, Cashfree Payments &amp; Patreon:</strong> For payment gateway processing, tax verification, and invoice generation.</li>
                  <li><strong>Google Drive API:</strong> For user-directed automated server snapshots.</li>
                </ul>
              </section>

              <section className="space-y-3">
                <Typography variant="h4" weight="bold" className="text-blue-400 flex items-center gap-2 text-lg">
                  <Trash2 className="w-5 h-5" /> 6. Data Retention &amp; User Deletion Rights
                </Typography>
                <Typography variant="p" className="text-white/70">
                  Under the Indian Digital Personal Data Protection Act (DPDP Act) and international data privacy regulations, you have the absolute right to request deletion of your server configs and account records at any time. Simply email <a href={`mailto:${SUPPORT_EMAIL}`} className="text-blue-400 hover:underline">{SUPPORT_EMAIL}</a> with your Discord Server ID. All server configurations will be permanently purged within 48 hours.
                </Typography>
              </section>

              <section className="space-y-3">
                <Typography variant="h4" weight="bold" className="text-emerald-400 flex items-center gap-2 text-lg">
                  <Lock className="w-5 h-5" /> 7. Voice Recording &amp; End-to-End Encryption
                </Typography>
                <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/20 space-y-2 text-xs text-white/80">
                  <p>When authorized server members use <code>/join</code> to record voice channels:</p>
                  <p>• <strong>End-to-End Encryption:</strong> Audio data is encrypted using AES-256-GCM before storage in our cloud database. Encryption keys are delivered directly to the recording initiator in Discord DMs.</p>
                  <p>• <strong>Cloud Database Storage:</strong> Audio files are stored strictly in our secure MongoDB Cloud database cluster. No persistent audio files are saved on host VPS server disks.</p>
                  <p>• <strong>48-Hour Automated Purge:</strong> All recorded audio is permanently and automatically deleted after exactly 48 hours. Initiators may also delete recordings immediately using their private delete key.</p>
                  <p>• <strong>Zero Inactive Storage:</strong> If no speech is detected during a session, all buffers are discarded and nothing is saved to database storage.</p>
                </div>
              </section>

              <section className="space-y-3 pt-6 border-t border-white/10">
                <Typography variant="h4" weight="bold" className="text-blue-400 flex items-center gap-2 text-lg">
                  <Mail className="w-5 h-5" /> 8. Grievance Officer &amp; Privacy Contact
                </Typography>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2 text-xs">
                  <p className="text-white/80"><strong>Grievance Officer &amp; Legal Representative:</strong> {GRIEVANCE_OFFICER} ({LEGAL_ENTITY_NAME})</p>
                  <p className="text-white/80"><strong>Official Business:</strong> {BUSINESS_NAME}</p>
                  <p className="text-white/80"><strong>Operating Address:</strong> {PHYSICAL_ADDRESS}</p>
                  <p className="text-white/80"><strong>Contact Phone:</strong> <a href="tel:+917383718802" className="text-blue-400 hover:underline">{OFFICIAL_PHONE}</a></p>
                  <p className="text-white/80"><strong>Privacy &amp; Data Inquiries:</strong> <a href={`mailto:${PRIVACY_EMAIL}`} className="text-blue-400 hover:underline">{PRIVACY_EMAIL}</a> (or <a href={`mailto:${SUPPORT_EMAIL}`} className="text-blue-400 hover:underline">{SUPPORT_EMAIL}</a>)</p>
                </div>
              </section>

              <div className="pt-4 flex items-center justify-center gap-4 flex-wrap text-xs text-white/40 border-t border-white/5">
                <Link to="/terms" className="hover:text-white transition">Terms of Service</Link>
                <span>•</span>
                <Link to="/privacy" className="hover:text-white transition">Privacy Policy</Link>
                <span>•</span>
                <a href={`mailto:${SUPPORT_EMAIL}`} className="hover:text-white transition">Support</a>
              </div>

            </div>
          </motion.div>
        </Container>
      </Section>
    </main>
  );
};
