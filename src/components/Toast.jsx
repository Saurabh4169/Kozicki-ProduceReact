import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Toast() {
  const { toast } = useApp();
  if (!toast) return null;

  return (
    <div
      style={{
        position: 'absolute',
        top: 54,
        left: 20,
        right: 20,
        background: 'var(--field-green)',
        color: '#fff',
        padding: '10px 14px',
        borderRadius: 14,
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        fontSize: 13,
        fontWeight: 600,
        boxShadow: 'var(--shadow-md)',
        zIndex: 60,
        animation: 'fadeIn 0.2s ease',
      }}
    >
      <CheckCircle2 size={16} color="#E3B52B" />
      <span>{toast}</span>
    </div>
  );
}
