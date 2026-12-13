import React from 'react';

export default function CalmPageTransition({ children }) {
  return <div className="transition-opacity duration-300 ease-out">{children}</div>;
}
