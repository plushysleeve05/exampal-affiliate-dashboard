import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Wallet, Bell, Save, Shield, Copy, CheckCircle2 } from 'lucide-react';
import './PageLayout.css';
import './PageComponents.css';

const child = { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } };
const stagger = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.07 } } };

const Toggle: React.FC<{ checked: boolean; onChange: () => void }> = ({ checked, onChange }) => (
  <button role="switch" aria-checked={checked} onClick={onChange} style={{
    width: 42, height: 24, borderRadius: 999, border: 'none', cursor: 'pointer',
    background: checked ? 'var(--primary-color)' : 'var(--border-color)',
    position: 'relative', transition: 'background 0.2s', flexShrink: 0,
  }}>
    <span style={{
      position: 'absolute', top: 4, left: checked ? 21 : 4,
      width: 16, height: 16, borderRadius: '50%', background: '#fff',
      transition: 'left 0.2s', display: 'block',
    }} />
  </button>
);

const SettingsPage: React.FC = () => {
  const [name, setName]   = useState('Young Alaska');
  const [email, setEmail] = useState('young.alaska@example.com');
  const [phone, setPhone] = useState('024 000 0000');
  const [notifs, setNotifs] = useState({ email: true, referral: true, monthly: false, bonus: true });
  const [saved, setSaved]   = useState(false);
  const [copied, setCopied] = useState(false);

  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };
  const copyId = () => { navigator.clipboard.writeText('AFF-2026-0892'); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  return (
    <motion.div className="page-container" initial="hidden" animate="visible" variants={stagger}>

      {/* Header */}
      <motion.div className="page-header" variants={child}>
        <div className="page-header-text">
          <h1>Settings</h1>
          <p>Manage your profile, payout method, and notification preferences.</p>
        </div>
        <button className="btn-primary" onClick={save}>
          <Save size={16} /> {saved ? 'Saved!' : 'Save Changes'}
        </button>
      </motion.div>

      {/* Full-width grid: main form (left) + account summary (right) */}
      <motion.div className="page-grid" variants={child}>

        {/* ── Left: main settings ────────────────────────────────────────────── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

          {/* Profile */}
          <div className="card">
            <div className="card-title"><User size={15} /> Profile Information</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input className="form-input" value={name} onChange={e => setName(e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input className="form-input" type="email" value={email} onChange={e => setEmail(e.target.value)} />
              </div>
            </div>
          </div>

          {/* Payout */}
          <div className="card">
            <div className="card-title"><Wallet size={15} /> Payout Method</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div className="form-group">
                <label className="form-label">Primary Payout Channel</label>
                <select className="form-input" defaultValue="mtn">
                  <option value="mtn">MTN MoMo</option>
                  <option value="voda">Vodafone Cash</option>
                  <option value="bank">Bank Transfer</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Mobile Number (MoMo)</label>
                <input className="form-input" type="tel" value={phone} onChange={e => setPhone(e.target.value)} />
                <span className="form-hint">This number receives all your withdrawal payouts.</span>
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div className="card">
            <div className="card-title"><Bell size={15} /> Notification Preferences</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {[
                { key: 'email',    label: 'Email Alerts',        desc: 'Important updates delivered to your inbox' },
                { key: 'referral', label: 'New Referral Alerts',  desc: 'Get notified when someone signs up via your link' },
                { key: 'monthly',  label: 'Monthly Report',       desc: 'A monthly earnings summary sent by email' },
                { key: 'bonus',    label: 'Bonus Notifications',  desc: 'Promotions and double-commission opportunities' },
              ].map(n => (
                <div key={n.key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1.5rem' }}>
                  <div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--text-main)' }}>{n.label}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>{n.desc}</div>
                  </div>
                  <Toggle
                    checked={notifs[n.key as keyof typeof notifs]}
                    onChange={() => setNotifs(p => ({ ...p, [n.key]: !p[n.key as keyof typeof notifs] }))}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Right: account summary ─────────────────────────────────────────── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

          {/* Account card */}
          <div className="card">
            <div className="card-title"><Shield size={15} /> Account Details</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

              {/* Avatar */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{
                  width: 56, height: 56, borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--primary-color), #2e9e4f)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.4rem', fontWeight: 700, color: '#fff', flexShrink: 0,
                }}>
                  {name.charAt(0)}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '1rem' }}>{name}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{email}</div>
                </div>
              </div>

              <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)' }} />

              {/* Fields */}
              {[
                { label: 'Affiliate ID',  value: 'AFF-2026-0892', copyable: true },
                { label: 'Account Type', value: 'Business', copyable: false },
                { label: 'Member Since', value: 'January 2026', copyable: false },
                { label: 'Status',       value: 'Active', copyable: false },
              ].map(f => (
                <div key={f.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{f.label}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontSize: '0.9rem', fontWeight: 600, color: f.label === 'Status' ? 'var(--primary-color)' : 'var(--text-main)' }}>
                      {f.value}
                    </span>
                    {f.copyable && (
                      <button onClick={copyId} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: 0, display: 'flex' }}>
                        {copied ? <CheckCircle2 size={14} color="var(--primary-color)" /> : <Copy size={14} />}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Security */}
          <div className="card">
            <div className="card-title"><Shield size={15} /> Security</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                Keep your account secure. Change your password regularly and never share your affiliate link with untrusted sources.
              </div>
              <button className="btn-secondary" style={{ alignSelf: 'flex-start', fontSize: '0.85rem', padding: '0.6rem 1.25rem' }}>
                Change Password
              </button>
            </div>
          </div>

          {/* Danger zone */}
          <div className="card" style={{ borderLeft: '3px solid var(--danger-color)' }}>
            <div className="card-title" style={{ color: 'var(--danger-color)' }}>
              <Shield size={15} style={{ color: 'var(--danger-color)' }} /> Danger Zone
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '1rem' }}>
              Deleting your account is permanent and cannot be undone.
            </div>
            <button style={{
              background: 'var(--danger-bg)', color: 'var(--danger-color)', border: 'none',
              padding: '0.6rem 1.25rem', borderRadius: 'var(--radius-md)', cursor: 'pointer',
              fontSize: '0.85rem', fontWeight: 600, fontFamily: 'inherit',
            }}>
              Delete Account
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default SettingsPage;
