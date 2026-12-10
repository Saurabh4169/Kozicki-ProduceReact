import React from 'react';

export function Logo({ size = 'md' }) {
  const height = size === 'sm' ? 34 : size === 'lg' ? 62 : 44;

  return (
    <img
      src="/logo.png"
      alt="Kozicki Produce"
      style={{
        height,
        width: 'auto',
        objectFit: 'contain',
        display: 'block',
        userSelect: 'none',
      }}
    />
  );
}
