export function Snowflake({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 2v20" />
      <path d="M4.2 7l15.6 10M19.8 7L4.2 17" />
      <path d="M12 5.6L8.8 3.4M12 5.6l3.2-2.2M12 18.4l-3.2 2.2M12 18.4l3.2 2.2" />
      <path d="M5.4 8.9 6.8 5.6M6.9 10.2 3.8 9.4M18.6 8.9 17.2 5.6M17.1 10.2l3.1-.8" />
      <path d="M5.4 15.1 6.8 18.4M6.9 13.8 3.8 14.6M18.6 15.1 17.2 18.4M17.1 13.8l3.1.8" />
    </svg>
  );
}

export function Star({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 1.5l2.6 7.1 7.4.3-5.8 4.2 2.4 7.1L12 15.9l-6.6 4.3 2.4-7.1-5.8-4.2 7.4-.3z" />
    </svg>
  );
}

export function ArrowDown({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 4v16M6 14l6 6 6-6" />
    </svg>
  );
}

export function ArrowRight({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  );
}

export function Ticket({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M3 8.5A2.5 2.5 0 0 1 5.5 6H19a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5.5A2.5 2.5 0 0 1 3 15.5v-7Z" />
      <path d="M13 7v2M13 11v2M13 15v2" strokeDasharray="1.6 2.4" />
    </svg>
  );
}

export function Instagram({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Youtube({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="M10.2 9.4l4.6 2.6-4.6 2.6z" fill="currentColor" />
    </svg>
  );
}

export function Tiktok({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.6 2.9c.4 2.3 2 4 4.4 4.3v3c-1.7 0-3.3-.5-4.6-1.4v6.2a5.9 5.9 0 1 1-5.9-5.9c.4 0 .7 0 1 .1v3.1a2.9 2.9 0 1 0 2 2.8V2.9h3.1Z" />
    </svg>
  );
}

export function Mail({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m3.5 7.5 8.5 6 8.5-6" />
    </svg>
  );
}

export function Menu({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className} aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function Close({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className} aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

/* ── Logo mark: losango com floco de neve ───
   `id` é um parâmetro porque o logo aparece mais que uma vez na página:
   dois elementos com o mesmo id são HTML inválido. */
export function LogoMark({ className = "", id = "nv-logo" }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff2e88" />
          <stop offset="100%" stopColor="#ffd166" />
        </linearGradient>
      </defs>
      <path d="M24 1.5 46.5 24 24 46.5 1.5 24z" fill="#0a0d1a" stroke={`url(#${id})`} strokeWidth="2.4" />
      <g stroke={`url(#${id})`} strokeWidth="2" strokeLinecap="round">
        <path d="M24 10v28" />
        <path d="M11.8 17l24.4 14" />
        <path d="M36.2 17 11.8 31" />
        <path d="M24 14.5l-3-3M24 14.5l3-3M24 33.5l-3 3M24 33.5l3 3" />
      </g>
    </svg>
  );
}