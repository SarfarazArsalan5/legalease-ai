import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import CitationPanel from './CitationPanel';

export default function Layout() {
  return (
    <div id="app" className="active">
      <Sidebar />
      <div className="main">
        <Outlet />
      </div>
      <CitationPanel />
    </div>
  );
}
