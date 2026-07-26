import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';

export default function LoginScreen() {
  const { login, showToast } = useAppContext();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [emailErr, setEmailErr] = useState(false);
  const [passErr, setPassErr] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);

  const handleDemoFill = () => {
    setEmail('m.reyes@harrowgate-legal.com');
    setPassword('demo-access-2026');
    setEmailErr(false);
    setPassErr(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const em = email.trim();
    const pa = password.trim();
    
    let bad = false;
    if (!em) { setEmailErr(true); bad = true; } else setEmailErr(false);
    if (!pa) { setPassErr(true); bad = true; } else setPassErr(false);

    if (bad) {
      setError("Please enter both a work email and password to continue.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(em)) {
      setEmailErr(true);
      setError("That email address doesn't look valid — check the format and try again.");
      return;
    }
    
    setError('');
    setLoading(true);

    setTimeout(() => {
      setIsFadingOut(true);
      setTimeout(() => {
        login(em);
        showToast('Signed in successfully. Welcome back.', 'success');
      }, 300);
    }, 900);
  };

  return (
    <div id="login-screen" style={{ opacity: isFadingOut ? 0 : 1, transition: 'opacity 0.3s ease' }}>
      <div className="login-grain"></div>
      <div className="login-card">
        <div className="login-brass-rule"></div>
        <div className="login-inner">
          <div className="brand-mark">
            <div className="brand-glyph">§</div>
            <div className="brand-name">LegalEase AI</div>
          </div>
          <div className="brand-tag">Document Intelligence for Counsel</div>
          <div className="login-title">Sign in to your firm workspace to search matters, review citations, and query indexed filings.</div>

          <div className={`login-error ${error ? 'show' : ''}`} role="alert" aria-live="assertive">{error}</div>

          <form id="login-form" noValidate onSubmit={handleSubmit} aria-label="Login form">
            <div className="field">
              <label htmlFor="email">Work email</label>
              <input 
                type="text" 
                id="email" 
                placeholder="you@harrowgate-legal.com" 
                autoComplete="off"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className={emailErr ? 'err' : ''}
              />
            </div>
            <div className="field">
              <label htmlFor="password">Password</label>
              <input 
                type="password" 
                id="password" 
                placeholder="••••••••••" 
                autoComplete="off"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className={passErr ? 'err' : ''}
              />
            </div>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? (
                <><span className="spinner"></span> Verifying credentials…</>
              ) : (
                "Sign in"
              )}
            </button>
          </form>

          <div className="login-demo">
            This is a simulated environment — no real credentials required.<br />
            <button type="button" onClick={handleDemoFill}>Use demo credentials</button>
          </div>
        </div>
      </div>
    </div>
  );
}
