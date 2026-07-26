import React from 'react';
import { useNavigate } from 'react-router-dom';
import Topbar from '../components/Topbar';
import { useAppContext } from '../context/AppContext';

export default function History() {
  const { historyLog, setLatestQuery } = useAppContext();
  const navigate = useNavigate();

  const handleHistoryClick = (query) => {
    setLatestQuery(query);
    navigate('/chat', { state: { prefillQuery: query } });
  };

  return (
    <div className="view active">
      <Topbar 
        title="Search History" 
        subtitle="Every query run against your document library this session" 
        info={`${historyLog.length} quer${historyLog.length === 1 ? 'y' : 'ies'}`} 
      />
      <div className="history-wrap">
        {historyLog.length === 0 ? (
          <div className="history-empty">
            <div className="chat-empty-glyph">⟲</div>
            <p>No searches yet. Questions you ask in AI Chat will appear here for quick recall.</p>
          </div>
        ) : (
          historyLog.map((h, i) => (
            <div className="history-item" key={i} onClick={() => handleHistoryClick(h.query)}>
              <div>
                <div className="history-q">{h.query}</div>
                <div className="history-meta">
                  <span>{h.time.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}</span>
                  <span>{h.citeCount} citation{h.citeCount === 1 ? '' : 's'} returned</span>
                </div>
              </div>
              <div className="history-arrow">↻</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
