import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Topbar from '../components/Topbar';
import { useAppContext } from '../context/AppContext';
import { KB, FALLBACK, SUGGESTIONS } from '../utils/data';
import DOMPurify from 'dompurify';

/**
 * Chat Component
 * Provides the interactive AI chat interface and triggers the Citation Panel.
 */
export default function Chat() {
  const { 
    user, uploadedDocs, setLatestCites, setLatestQuery, 
    setHistoryLog, setSearchCount, searchCount 
  } = useAppContext();
  
  const location = useLocation();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [error, setError] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (location.state?.prefillQuery) {
      setInput(location.state.prefillQuery);
    }
  }, [location.state]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const findMatch = (query) => {
    const q = query.toLowerCase();
    for (const entry of KB) {
      if (entry.keys.some(k => q.includes(k))) return entry;
    }
    return null;
  };

  const handleSend = () => {
    const text = input.trim();
    if (!text) {
      setError(true);
      return;
    }
    setError(false);
    
    const newMsg = {
      id: Date.now() + Math.random(),
      role: 'user',
      text: text,
      time: new Date().toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages(prev => [...prev, newMsg]);
    setInput('');
    setIsTyping(true);

    const match = findMatch(text);
    const delay = 850 + Math.random() * 700;

    setTimeout(() => {
      const result = match || FALLBACK;
      let answerHtml = result.answer;
      
      if (match) {
        match.cites.forEach((c, i) => {
          answerHtml = answerHtml.replace(
            `{c${i}}`, 
            `<span class="cite-tag" data-doc="${c.doc}">${c.doc}</span>`
          );
        });
      }

      const aiMsg = {
        id: Date.now() + Math.random(),
        role: 'ai',
        html: answerHtml,
        time: new Date().toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
      setLatestCites(result.cites || []);
      setLatestQuery(text);
      
      setHistoryLog(prev => [
        { query: text, time: new Date(), citeCount: (result.cites || []).length },
        ...prev
      ]);
      setSearchCount(prev => prev + 1);
    }, delay);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleCiteClick = (e) => {
    if (e.target.classList.contains('cite-tag')) {
      const docId = e.target.getAttribute('data-doc');
      const cards = document.querySelectorAll('.index-card');
      cards.forEach(card => {
        if (card.getAttribute('data-doc') === docId) {
          card.scrollIntoView({ behavior: 'smooth', block: 'center' });
          card.style.boxShadow = '0 0 0 2px var(--brass), 0 6px 16px rgba(0,0,0,0.25)';
          setTimeout(() => card.style.boxShadow = '0 6px 16px rgba(0,0,0,0.25)', 900);
        }
      });
    }
  };

  return (
    <div className="view active">
      <Topbar 
        title="AI Chat" 
        subtitle="Ask questions across your indexed document library" 
        info={`${uploadedDocs.length} docs indexed`} 
      />
      
      <div className="chat-view" role="main" aria-label="AI Chat Interface">
        <div className="chat-scroll" ref={scrollRef} onClick={handleCiteClick} aria-live="polite" aria-atomic="false">
          {messages.length === 0 && !isTyping ? (
            <div className="chat-empty">
              <div className="chat-empty-glyph">§</div>
              <h2>Ready when you are, counsel.</h2>
              <p>Ask about termination clauses, confidentiality terms, indemnification, governing law, or anything else across your indexed matters. Responses are grounded in cited source documents.</p>
            </div>
          ) : (
            messages.map((m) => (
              <div className={`msg ${m.role}`} key={m.id}>
                <div className="msg-avatar">
                  {m.role === 'user' ? (user?.initial || 'A') : '§'}
                </div>
                <div className="msg-body">
                  <div className="msg-name">
                    {m.role === 'user' ? (user?.name || 'You') : 'LegalEase AI'}
                  </div>
                  {m.role === 'ai' ? (
                    <div className="msg-text" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(m.html) }}></div>
                  ) : (
                    <div className="msg-text">{m.text}</div>
                  )}
                  <div className="msg-time">{m.time}</div>
                </div>
              </div>
            ))
          )}

          {isTyping && (
            <div className="typing-row">
              <div className="msg-avatar" style={{ background: 'var(--ink)', color: 'var(--brass-light)', border: '1px solid var(--brass)' }}>
                §
              </div>
              <div className="typing-dots"><span></span><span></span><span></span></div>
            </div>
          )}
        </div>

        {messages.length === 0 && (
          <div className="suggested" aria-label="Suggested questions">
            {SUGGESTIONS.map((s, i) => (
              <button 
                key={i} 
                className="chip" 
                onClick={() => { setInput(s); setTimeout(handleSend, 50); }}
                aria-label={`Ask: ${s}`}
              >
                {s}
              </button>
            ))}
          </div>
        )}

        <div className="chat-input-wrap">
          <div className={`chat-input-err ${error ? 'show' : ''}`}>
            Enter a question before sending — the search field can't be empty.
          </div>
          <div className="chat-input-row">
            <textarea 
              rows={1} 
              placeholder="Ask about a clause, matter, or document…"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              maxLength={500}
              aria-label="Chat input field"
              aria-invalid={error ? "true" : "false"}
              style={{ height: 'auto', minHeight: '38px', maxHeight: '100px' }}
            ></textarea>
            <button className="send-btn" onClick={handleSend} disabled={isTyping} aria-label="Send message">
              ➤
            </button>
          </div>
          <div className="chat-disclaimer">
            Prototype simulation — responses are generated from sample data, not live legal research.
          </div>
        </div>
      </div>
    </div>
  );
}
