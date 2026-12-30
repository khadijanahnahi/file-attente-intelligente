import { useId } from 'react';

/**
 * Logo « File d'attente intelligente » : un ticket numérique sur lequel une file de trois
 * personnes attend son tour (la première, en jaune, est la prochaine à être appelée).
 */
export function Logo({ className = 'size-10' }: { className?: string }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4573B3" />
          <stop offset=".55" stopColor="#0650BA" />
          <stop offset="1" stopColor="#074197" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill={`url(#${id})`}/><g transform="rotate(-6 32 32) translate(32 32) scale(.9) translate(-32 -32)"><path d="M10 15h44a4 4 0 0 1 4 4v6a7 7 0 0 0 0 14v6a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4v-6a7 7 0 0 0 0-14v-6a4 4 0 0 1 4-4z" fill="#fff"/><path d="M19 19v26" stroke="#7BA2CF" strokeWidth="2" strokeLinecap="round" strokeDasharray="1.8 3.4"/><circle cx="29" cy="27" r="3.4" fill="#f5b301"/><path d="M24.4 41.5v-4.2a4.6 4.6 0 0 1 9.2 0v4.2z" fill="#f5b301"/><circle cx="38" cy="27" r="3.4" fill="#4573B3"/><path d="M33.4 41.5v-4.2a4.6 4.6 0 0 1 9.2 0v4.2z" fill="#4573B3"/><circle cx="47" cy="27" r="3.4" fill="#7BA2CF"/><path d="M42.4 41.5v-4.2a4.6 4.6 0 0 1 9.2 0v4.2z" fill="#7BA2CF"/></g>
    </svg>
  );
}
