import React from 'react';
import { useNavigate } from 'react-router-dom';
import Topbar from '../components/Topbar';
import { useAppContext } from '../context/AppContext';
import { ACTIVITY_DATA } from '../utils/data';
import DOMPurify from 'dompurify';

/**
 * Dashboard Component
 * Displays high-level analytics, recent activity, quick actions, and the document library.
 */
export default function Dashboard() {
  const { uploadedDocs, searchCount } = useAppContext();
  const navigate = useNavigate();

  const now = new Date();
  const dateStr = now.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

  const truncate = (s, n) => s.length > n ? s.slice(0, n - 1) + '…' : s;

  return (
    <div className="view active">
      <Topbar 
        title="Dashboard" 
        subtitle="Overview of indexed matters and recent search activity" 
        info={dateStr} 
      />
      
      <div className="dash-scroll">
        <div className="stat-grid">
          <div className="stat-card">
            <div className="stat-label">Documents Indexed</div>
            <div className="stat-value">{uploadedDocs.length + 141}</div>
            <div className="stat-delta">+6 this week</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Active Matters</div>
            <div className="stat-value">12</div>
            <div className="stat-delta neutral">3 pending review</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Searches This Week</div>
            <div className="stat-value">{searchCount}</div>
            <div className="stat-delta">+14% vs last week</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Avg. Response Time</div>
            <div className="stat-value">1.8s</div>
            <div className="stat-delta neutral">Within SLA</div>
          </div>
        </div>

        <div className="dash-cols">
          <div>
            <div className="dash-section-title">Recent Activity</div>
            <div className="panel">
              {ACTIVITY_DATA.map((a, i) => (
                <div className="activity-row" key={i}>
                  <div className="activity-dot"></div>
                  <div>
                    <div className="activity-text" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(a.text) }}></div>
                    <div className="activity-time">{a.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="dash-section-title">Quick Actions</div>
            <div className="panel">
              <div className="quick-actions">
                <button className="qa-btn" onClick={() => navigate('/chat')}>
                  <span className="qa-ico">✦</span> Ask the AI a question
                </button>
                <button className="qa-btn" onClick={() => navigate('/upload')}>
                  <span className="qa-ico">⇧</span> Upload a new document
                </button>
                <button className="qa-btn" onClick={() => navigate('/history')}>
                  <span className="qa-ico">⟲</span> Review search history
                </button>
              </div>
            </div>
            <div className="dash-section-title">Document Library</div>
            <div className="panel">
              {uploadedDocs.slice(0, 5).map((d) => (
                <div className="doc-mini-row" key={d.id}>
                  <div className="doc-mini-icon"></div>
                  <div>
                    <div className="doc-mini-title">{truncate(d.title, 38)}</div>
                    <div className="doc-mini-meta">{d.id} · {d.pages}p</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
