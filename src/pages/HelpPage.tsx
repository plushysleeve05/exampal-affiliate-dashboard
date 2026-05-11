import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, BookOpen, Calculator, Wallet, ChevronDown, Mail } from 'lucide-react';
import './PageLayout.css';
import './PageComponents.css';

const child = { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } };
const stagger = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.07 } } };

const FAQS = [
  { q: 'How do I earn commissions?', a: 'You earn a commission every time someone subscribes to myExamPal using your referral link. The commission amount depends on the plan they choose (GHC 10–100).' },
  { q: 'When are commissions paid out?', a: 'Commissions are credited to your affiliate balance immediately after a referred user\'s subscription is confirmed. You can withdraw anytime from the Withdraw Funds page.' },
  { q: 'What is the minimum withdrawal amount?', a: 'The minimum withdrawal amount is GHC 10. Withdrawals are processed within 1–3 business days via MTN MoMo, Vodafone Cash, or Bank Transfer.' },
  { q: 'How do I generate my referral link?', a: 'Go to the Generate Link page, enter your preferred handle, accept the terms, and click Generate. You can then share the link directly via WhatsApp, email, or copy it.' },
  { q: 'What happens if a referral cancels their subscription?', a: 'If a referred user cancels within 7 days, the commission may be reversed. Commissions for subscriptions older than 7 days are kept.' },
  { q: 'Can I have multiple referral links?', a: 'Yes! You can generate multiple links with different handles to track performance across different channels (e.g., WhatsApp vs. social media).' },
];

const HelpPage: React.FC = () => {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <motion.div className="page-container" initial="hidden" animate="visible" variants={stagger}>
      <motion.div className="page-header" variants={child}>
        <div className="page-header-text"><h1>Help &amp; Support</h1><p>Everything you need to make the most of your affiliate account.</p></div>
      </motion.div>

      {/* Resource cards */}
      <motion.div className="stat-row" variants={child}>
        {[
          { icon: <BookOpen size={22} />, title: 'Getting Started', desc: 'Learn how to set up your account and generate your first link.', link: '#' },
          { icon: <Calculator size={22} />, title: 'Commission Guide', desc: 'Understand how commissions are calculated across all plans.', link: '#' },
          { icon: <Wallet size={22} />, title: 'Payout Guide', desc: 'Step-by-step instructions for withdrawing your earnings.', link: '#' },
        ].map(r => (
          <a key={r.title} href={r.link} className="resource-card">
            <span className="resource-icon">{r.icon}</span>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: '0.3rem' }}>{r.title}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>{r.desc}</div>
            </div>
            <span style={{ color: 'var(--primary-color)', fontSize: '0.8rem', fontWeight: 600, marginTop: 'auto' }}>Read →</span>
          </a>
        ))}
      </motion.div>

      {/* FAQ */}
      <motion.div className="card" variants={child}>
        <div className="card-title"><HelpCircle size={15} /> Frequently Asked Questions</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {FAQS.map((faq, i) => (
            <div key={i} className="faq-item">
              <button className="faq-question" onClick={() => setOpen(open === i ? null : i)}>
                <span>{faq.q}</span>
                <motion.span animate={{ rotate: open === i ? 180 : 0 }} transition={{ duration: 0.2 }}>
                  <ChevronDown size={18} />
                </motion.span>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    className="faq-answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    style={{ overflow: 'hidden' }}
                  >
                    <p style={{ padding: '0 0 1rem', color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 1.7 }}>{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Contact */}
      <motion.div className="card" variants={child} style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
        <div style={{ background: 'var(--primary-light)', borderRadius: 'var(--radius-lg)', padding: '1rem', color: 'var(--primary-color)' }}>
          <Mail size={28} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '0.25rem' }}>Still need help?</div>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Our support team usually responds within 24 hours on business days.</div>
        </div>
        <a href="mailto:support@myexampal.com" className="btn-primary">
          <Mail size={16} /> support@myexampal.com
        </a>
      </motion.div>
    </motion.div>
  );
};

export default HelpPage;
