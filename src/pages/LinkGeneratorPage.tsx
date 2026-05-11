import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link as LinkIcon, CheckCircle2, Share2, MessageCircle, Mail, Copy, MousePointerClick, Users } from 'lucide-react';
import './PageLayout.css';
import './PageComponents.css';

const child = { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } };
const stagger = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.07 } } };

const LINKS_PERF = [
  { handle: 'myexampal_ref1', clicks: 1240, conversions: 42, earnings: 420 },
  { handle: 'exampal_promo',  clicks: 850,  conversions: 28, earnings: 280 },
  { handle: 'affiliate_test', clicks: 320,  conversions: 12, earnings: 120 },
];

const LinkGeneratorPage: React.FC = () => {
  const [handle, setHandle] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [link, setLink] = useState('');
  const [copied, setCopied] = useState(false);

  const generate = () => {
    if (handle.trim() && agreed) setLink(`https://myexampal.com/ref/${handle.trim()}`);
  };

  const copy = () => {
    if (link) { navigator.clipboard.writeText(link); setCopied(true); setTimeout(() => setCopied(false), 2000); }
  };

  const shareWhatsApp = () => link && window.open(`https://wa.me/?text=${encodeURIComponent(`Sign up on myExamPal with my link: ${link}`)}`);
  const shareEmail    = () => link && window.open(`mailto:?subject=Join myExamPal&body=Use my link: ${link}`);

  return (
    <motion.div className="page-container" initial="hidden" animate="visible" variants={stagger}>

      {/* Header */}
      <motion.div className="page-header" variants={child}>
        <div className="page-header-text">
          <h1>Generate Link</h1>
          <p>Create your personalised referral link and track its performance.</p>
        </div>
      </motion.div>

      <motion.div className="page-grid" variants={child}>

        {/* Generator */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="card no-bg">
            <div className="card-title"><LinkIcon size={15} /> Your Referral Link</div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Your handle</label>
                <div className="link-input-row">
                  <span className="link-prefix">myexampal.com/ref/</span>
                  <input
                    className="form-input link-handle-input"
                    placeholder="your_handle"
                    value={handle}
                    onChange={e => setHandle(e.target.value)}
                  />
                </div>
              </div>

              <label className="checkbox-row">
                <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} />
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  I agree to the <a href="#" style={{ color: 'var(--primary-color)' }}>Terms and Conditions</a>
                </span>
              </label>

              <button className="btn-primary" onClick={generate} disabled={!handle.trim() || !agreed}
                style={{ opacity: !handle.trim() || !agreed ? 0.5 : 1 }}>
                <LinkIcon size={16} /> Generate Link
              </button>
            </div>

            <AnimatePresence>
              {link && (
                <motion.div
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: 'auto', marginTop: 16 }}
                  exit={{ opacity: 0, height: 0, marginTop: 0 }}
                  style={{ overflow: 'hidden' }}
                >
                  <div className="generated-link-box">
                    <span className="generated-link-text">{link}</span>
                    <button className="btn-secondary" style={{ padding: '0.4rem 0.9rem', fontSize: '0.8rem' }} onClick={copy}>
                      {copied ? <><CheckCircle2 size={14} /> Copied!</> : <><Copy size={14} /> Copy</>}
                    </button>
                  </div>

                  {/* Share options */}
                  <div style={{ marginTop: '1rem' }}>
                    <div className="form-label" style={{ marginBottom: '0.6rem' }}>Share via</div>
                    <div className="share-row">
                      <button className="share-btn whatsapp" onClick={shareWhatsApp}><MessageCircle size={18} /> WhatsApp</button>
                      <button className="share-btn email"    onClick={shareEmail}><Mail size={18} /> Email</button>
                      <button className="share-btn copy"     onClick={copy}><Share2 size={18} /> Copy Link</button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Link performance */}
          <div className="card">
            <div className="card-title"><MousePointerClick size={15} /> Link Performance</div>
            <table className="data-table">
              <thead>
                <tr><th>Handle</th><th>Clicks</th><th>Conversions</th><th>Earnings</th></tr>
              </thead>
              <tbody>
                {LINKS_PERF.map(l => (
                  <tr key={l.handle}>
                    <td><code style={{ fontSize: '0.82rem' }}>{l.handle}</code></td>
                    <td>{l.clicks.toLocaleString()}</td>
                    <td>{l.conversions}</td>
                    <td style={{ fontWeight: 600, color: 'var(--primary-color)' }}>GHC {l.earnings}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Tips */}
        <div className="card">
          <div className="card-title"><Users size={15} /> Tips to Maximise Referrals</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              { tip: 'Share your link in study WhatsApp groups', icon: '📱' },
              { tip: 'Post to your social media stories during exam season', icon: '📸' },
              { tip: 'Recommend the Yearly plan — highest commission (GHC 100)', icon: '💰' },
              { tip: 'Follow up with referred friends to ensure they activate', icon: '✅' },
              { tip: 'Use your university email for a more trusted approach', icon: '🎓' },
            ].map((t, i) => (
              <div key={i} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '1.2rem', flexShrink: 0 }}>{t.icon}</span>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>{t.tip}</span>
              </div>
            ))}
          </div>
        </div>

      </motion.div>
    </motion.div>
  );
};

export default LinkGeneratorPage;
