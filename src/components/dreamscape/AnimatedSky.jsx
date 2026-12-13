import React from 'react';

export default function AnimatedSky({ children, className = '' }) {
  return (
    <div className={`relative ${className}`}>
      {children}
    </div>
  );
}
