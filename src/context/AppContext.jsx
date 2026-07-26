import React, { createContext, useContext, useState } from 'react';
import { DOCS } from '../utils/data';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [user, setUser] = useState(null); // null when not logged in
  const [toast, setToast] = useState({ msg: '', type: '', show: false });
  const [historyLog, setHistoryLog] = useState([]);
  const [uploadedDocs, setUploadedDocs] = useState([...DOCS]);
  const [searchCount, setSearchCount] = useState(38);
  const [latestCites, setLatestCites] = useState([]);
  const [latestQuery, setLatestQuery] = useState('');

  const showToast = (msg, type = '') => {
    setToast({ msg, type, show: true });
    setTimeout(() => {
      setToast(prev => ({ ...prev, show: false }));
    }, 3400);
  };

  const login = (email) => {
    const name = email.split('@')[0].split(/[.\-_]/).map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' ');
    setUser({ name: name || 'Attorney', initial: (name || 'A').charAt(0).toUpperCase() });
  };

  const logout = () => setUser(null);

  return (
    <AppContext.Provider value={{
      user, login, logout,
      toast, showToast,
      historyLog, setHistoryLog,
      uploadedDocs, setUploadedDocs,
      searchCount, setSearchCount,
      latestCites, setLatestCites,
      latestQuery, setLatestQuery
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useAppContext = () => useContext(AppContext);
