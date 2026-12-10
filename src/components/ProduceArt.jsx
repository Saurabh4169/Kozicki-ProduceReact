import React from 'react';

export function ProduceArt({ id, height = 120, rounded = 16, style = {} }) {
  const src = `/images/${id}.jpg`;

  return (
    <div
      style={{
        width: '100%',
        height,
        borderRadius: rounded,
        backgroundColor: '#EBF4E5',
        overflow: 'hidden',
        position: 'relative',
        ...style,
      }}
    >
      <img
        src={src}
        alt={id.replace(/-/g, ' ')}
        loading="lazy"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block',
        }}
      />
    </div>
  );
}
