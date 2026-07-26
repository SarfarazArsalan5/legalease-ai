import React from 'react';
import { useAppContext } from '../context/AppContext';

export default function CitationPanel() {
  const { latestCites, latestQuery, uploadedDocs } = useAppContext();

  const getDocTitle = (id) => {
    const doc = uploadedDocs.find(d => d.id === id);
    return doc ? doc.title : id;
  };

  const truncate = (s, n) => s.length > n ? s.slice(0, n - 1) + '…' : s;

  return (
    <div className="cite-panel">
      <div className="cite-panel-head">
        <h2>Citation Index</h2>
        <p id="cite-panel-sub">
          {latestCites.length > 0 
            ? `${latestCites.length} source${latestCites.length > 1 ? 's' : ''} · ${truncate(latestQuery, 34)}`
            : 'Awaiting query'}
        </p>
      </div>
      <div className="cite-scroll" id="cite-scroll">
        {latestCites.length === 0 ? (
          <div className="cite-empty" id="cite-empty">
            <div className="cite-empty-icon">▤</div>
            {latestQuery ? (
              <p>No indexed sources matched "{truncate(latestQuery, 60)}". Try a more specific clause or party name.</p>
            ) : (
              <p>Source citations for the AI's most recent answer will appear here as index cards, pulled directly from your document library.</p>
            )}
          </div>
        ) : (
          latestCites.map((c, i) => (
            <div className="index-card" data-doc={c.doc} key={i}>
              <div className="index-card-tab">EXHIBIT {String.fromCharCode(65 + i)}</div>
              <div className="index-card-punch"><span></span><span></span></div>
              <div className="index-card-body">
                <div className="index-card-doc">{c.doc}</div>
                <div className="index-card-title">{getDocTitle(c.doc)}</div>
                <div className="index-card-excerpt">"{c.excerpt}"</div>
                <div className="index-card-foot">
                  <span className="index-card-section">{c.section}</span>
                  <span className="relevance-badge">{c.relevance}% match</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
