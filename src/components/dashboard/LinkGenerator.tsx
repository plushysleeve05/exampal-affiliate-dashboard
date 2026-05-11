import React, { useState } from 'react';
import { Link as LinkIcon, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './LinkGenerator.css';

const LinkGenerator: React.FC = () => {
  const [handle, setHandle] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [generatedLink, setGeneratedLink] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerate = () => {
    if (handle.trim() && agreed) {
      setGeneratedLink(`https://myexampal.com/ref/${handle.trim()}`);
      setCopied(false);
    }
  };

  const handleCopy = () => {
    if (generatedLink) {
      navigator.clipboard.writeText(generatedLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="dashboard-widget link-generator-widget">
      <div className="widget-title">
        <LinkIcon className="widget-icon" />
        Generate Affiliate Link
      </div>

      <div className="generator-form">
        <div className="input-group">
          <span className="input-prefix">@</span>
          <input
            type="text"
            placeholder="your_handle"
            value={handle}
            onChange={(e) => setHandle(e.target.value)}
            className="handle-input"
          />
          <button 
            className="generate-btn"
            onClick={handleGenerate}
            disabled={!handle.trim() || !agreed}
          >
            Generate
          </button>
        </div>

        <label className="checkbox-label">
          <input 
            type="checkbox" 
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="terms-checkbox"
          />
          <span>I agree to the <a href="#" className="text-link">Terms and Conditions</a></span>
        </label>
      </div>

      <AnimatePresence>
        {generatedLink && (
          <motion.div 
            className="generated-link-container"
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: 'auto', marginTop: 16 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
          >
            <div className="link-display">
              <span className="link-text">{generatedLink}</span>
              <button className="copy-btn" onClick={handleCopy}>
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <div className="success-msg">
              <CheckCircle2 size={16} /> Link ready to share!
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LinkGenerator;
