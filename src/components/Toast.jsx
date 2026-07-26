import React from 'react';
import { useAppContext } from '../context/AppContext';

export default function Toast() {
  const { toast } = useAppContext();
  
  return (
    <div className={`toast ${toast.show ? 'show' : ''} ${toast.type}`}>
      {toast.msg}
    </div>
  );
}
