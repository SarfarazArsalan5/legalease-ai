import React, { useState, useRef } from 'react';
import Topbar from '../components/Topbar';
import { useAppContext } from '../context/AppContext';

export default function Upload() {
  const { showToast, setUploadedDocs } = useAppContext();
  const fileInputRef = useRef(null);
  const [uploads, setUploads] = useState([]);
  const [isDrag, setIsDrag] = useState(false);

  const ALLOWED_EXT = ['pdf', 'docx', 'doc', 'txt'];

  const handleFiles = (fileList) => {
    if (!fileList || !fileList.length) return;
    Array.from(fileList).forEach(file => {
      const ext = file.name.split('.').pop().toLowerCase();
      const sizeMB = file.size / (1024 * 1024);

      if (!ALLOWED_EXT.includes(ext)) {
        addUploadRecord(file.name, sizeMB, 'error', `Unsupported file type ".${ext}" — please upload PDF, DOCX, or TXT.`, 100);
        showToast(`Rejected "${file.name}" — unsupported file type.`, 'error');
        return;
      }
      if (sizeMB > 25) {
        addUploadRecord(file.name, sizeMB, 'error', 'File exceeds the 25MB upload limit.', 100);
        showToast(`Rejected "${file.name}" — exceeds 25MB limit.`, 'error');
        return;
      }
      simulateUpload(file.name, sizeMB, ext);
    });
  };

  const addUploadRecord = (name, sizeMB, status, note, progress = 0) => {
    const id = Date.now() + Math.random();
    setUploads(prev => [{ id, name, sizeMB, status, note, progress }, ...prev]);
    return id;
  };

  const updateUploadRecord = (id, updates) => {
    setUploads(prev => prev.map(u => u.id === id ? { ...u, ...updates } : u));
  };

  const simulateUpload = (name, sizeMB, ext) => {
    const id = addUploadRecord(name, sizeMB, 'indexing', 'Uploading…', 0);
    let pct = 0;
    
    const interval = setInterval(() => {
      pct += Math.random() * 18 + 8;
      if (pct >= 100) {
        pct = 100;
        clearInterval(interval);
        updateUploadRecord(id, { progress: 100, note: 'Running OCR & indexing…' });
        
        setTimeout(() => {
          updateUploadRecord(id, { status: 'indexed', note: 'Indexed and searchable' });
          const newDocId = `DOC-2026-${String(Math.floor(Math.random() * 900 + 100))}`;
          setUploadedDocs(prev => [
            { 
              id: newDocId, 
              title: name.replace(/\.[^.]+$/, ''), 
              type: ext.toUpperCase(), 
              pages: Math.max(1, Math.round(sizeMB * 4)), 
              added: 'Just now' 
            },
            ...prev
          ]);
          showToast(`"${name}" indexed successfully.`, 'success');
        }, 1100);
      } else {
        updateUploadRecord(id, { progress: pct });
      }
    }, 220);
  };

  return (
    <div className="view active">
      <Topbar 
        title="Document Upload" 
        subtitle="Add filings to the searchable index" 
        info="Max 25MB · PDF, DOCX, TXT" 
      />
      <div className="upload-wrap">
        <div 
          className={`dropzone ${isDrag ? 'drag' : ''}`}
          role="button"
          tabIndex={0}
          aria-label="Upload document dropzone. Press Enter to browse files."
          onClick={(e) => {
            if (e.target.id !== 'browse-btn') fileInputRef.current.click();
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              fileInputRef.current.click();
            }
          }}
          onDragEnter={(e) => { e.preventDefault(); setIsDrag(true); }}
          onDragOver={(e) => { e.preventDefault(); setIsDrag(true); }}
          onDragLeave={(e) => { e.preventDefault(); setIsDrag(false); }}
          onDrop={(e) => { e.preventDefault(); setIsDrag(false); handleFiles(e.dataTransfer.files); }}
        >
          <div className="dropzone-icon">⇧</div>
          <h3>Drag and drop files to upload</h3>
          <p>Or browse your device — files are OCR-scanned and indexed automatically</p>
          <button className="browse-btn" id="browse-btn" onClick={() => fileInputRef.current.click()}>
            Browse files
          </button>
          <input 
            type="file" 
            ref={fileInputRef} 
            multiple 
            style={{ display: 'none' }} 
            accept=".pdf,.docx,.doc,.txt" 
            onChange={(e) => {
              handleFiles(e.target.files);
              e.target.value = '';
            }}
          />
          <div className="file-types">SUPPORTED: PDF · DOCX · TXT &nbsp;|&nbsp; UNSUPPORTED FILES WILL BE REJECTED</div>
        </div>

        <div className="dash-section-title">Upload Queue &amp; Library</div>
        <div className="upload-list">
          {uploads.map(u => (
            <div className="up-item" key={u.id}>
              <div className="up-file-icon"></div>
              <div className="up-info">
                <div className="up-name">{u.name}</div>
                <div className="up-meta">{u.sizeMB.toFixed(2)} MB {u.note ? '· ' + u.note : ''}</div>
                <div className="up-bar-track">
                  <div className="up-bar-fill" style={{ width: `${u.progress}%` }}></div>
                </div>
              </div>
              <div className={`up-status ${u.status}`}>{u.status}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
