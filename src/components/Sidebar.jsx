import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

export default function Sidebar() {
  const { user, logout, historyLog } = useAppContext();

  return (
    <div className="rail">
      <div className="rail-brand">
        <div className="rail-glyph">§</div>
        <div className="rail-brand-text">LegalEase AI</div>
      </div>
      <div className="rail-nav">
        <NavLink to="/" className={({isActive}) => `rail-btn ${isActive ? 'active' : ''}`} end>
          <svg className="ico" viewBox="0 0 20 20" fill="none">
            <rect x="2.5" y="2.5" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.4"/>
            <rect x="11.5" y="2.5" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.4"/>
            <rect x="2.5" y="11.5" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.4"/>
            <rect x="11.5" y="11.5" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.4"/>
          </svg>
          <span className="label">Dashboard</span>
        </NavLink>
        <NavLink to="/chat" className={({isActive}) => `rail-btn ${isActive ? 'active' : ''}`}>
          <svg className="ico" viewBox="0 0 20 20" fill="none">
            <path d="M2.5 5.5A2 2 0 0 1 4.5 3.5h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H8l-3.5 3v-3h-2a2 2 0 0 1-2-2v-6Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
          </svg>
          <span className="label">AI Chat</span>
        </NavLink>
        <NavLink to="/upload" className={({isActive}) => `rail-btn ${isActive ? 'active' : ''}`}>
          <svg className="ico" viewBox="0 0 20 20" fill="none">
            <path d="M10 13V4M10 4 6.5 7.5M10 4l3.5 3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M3.5 13.5v1.8a1.7 1.7 0 0 0 1.7 1.7h9.6a1.7 1.7 0 0 0 1.7-1.7v-1.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
          </svg>
          <span className="label">Upload</span>
        </NavLink>
        <NavLink to="/history" className={({isActive}) => `rail-btn ${isActive ? 'active' : ''}`}>
          <svg className="ico" viewBox="0 0 20 20" fill="none">
            <path d="M10 5.5V10l3 2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.4"/>
          </svg>
          <span className="label">History</span>
          <span className="rail-badge">{historyLog.length}</span>
        </NavLink>
      </div>
      <div className="rail-footer">
        <div className="rail-user">
          <div className="rail-avatar">{user?.initial || 'A'}</div>
          <div>
            <div className="rail-user-name">{user?.name || 'Attorney'}</div>
            <div className="rail-user-role">Harrowgate &amp; Voss LLP</div>
          </div>
        </div>
        <button className="rail-signout" onClick={logout}>Sign out</button>
      </div>
    </div>
  );
}
