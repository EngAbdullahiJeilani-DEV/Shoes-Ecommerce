import React from 'react';
import { Link } from 'react-router-dom';

export default function Logo({
  to = '/',
  variant = 'light', // 'light' (for white bg) | 'dark' (white pill on dark bg)
  size = 'md', // 'sm' | 'md' | 'lg'
  className = '',
}) {
  const heightClasses = {
    sm: 'h-7',
    md: 'h-9',
    lg: 'h-12',
  };

  const img = (
    <img
      src="/images/mavro-logo.png"
      alt="MAVRO Official Logo"
      className={`${heightClasses[size] || heightClasses.md} w-auto object-contain select-none`}
    />
  );

  const wrapped =
    variant === 'dark' ? (
      <span
        className={`inline-flex items-center justify-center rounded-xl bg-white px-3 py-1.5 shadow-sm ${className}`}
      >
        {img}
      </span>
    ) : (
      <span className={`inline-flex items-center ${className}`}>{img}</span>
    );

  if (!to) return wrapped;
  return (
    <Link to={to} aria-label="MAVRO Home" className="inline-flex items-center shrink-0">
      {wrapped}
    </Link>
  );
}
