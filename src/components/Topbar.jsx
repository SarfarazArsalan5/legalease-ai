import React from 'react';

export default function Topbar({ title, subtitle, info }) {
  return (
    <div className="topbar">
      <div>
        <h1>{title}</h1>
        <div className="topbar-sub">{subtitle}</div>
      </div>
      <div className="topbar-time">{info}</div>
    </div>
  );
}
