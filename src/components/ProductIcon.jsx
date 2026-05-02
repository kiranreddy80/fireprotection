// 12 unique SVG icons for the product catalogue.
// Each icon is a clean line-art representation of the product type.
// Stroke-based so they scale and tint cleanly via CSS.
const ICONS = {
  hoses: (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="32" cy="32" r="22" />
      <circle cx="32" cy="32" r="14" />
      <circle cx="32" cy="32" r="6" />
      <path d="M32 10v44M10 32h44" strokeDasharray="2 4" opacity=".4" />
      <circle cx="50" cy="32" r="2.5" fill="currentColor" />
    </svg>
  ),
  pumps: (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="16" y="22" width="32" height="32" rx="2" />
      <path d="M22 22V14h20v8" />
      <circle cx="32" cy="38" r="7" />
      <path d="M32 31v3M32 42v3M25 38h3M36 38h3" />
      <path d="M48 30h6M48 46h6" />
    </svg>
  ),
  alarms: (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M32 8a14 14 0 0 0-14 14v14l-4 6h36l-4-6V22A14 14 0 0 0 32 8z" />
      <path d="M28 50a4 4 0 0 0 8 0" />
      <circle cx="32" cy="26" r="3" fill="currentColor" />
      <path d="M10 22q3-3 6 0M54 22q-3-3-6 0" />
    </svg>
  ),
  valves: (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="32" cy="32" r="14" />
      <path d="M32 18v28M18 32h28M22 22l20 20M42 22 22 42" />
      <rect x="6" y="28" width="6" height="8" />
      <rect x="52" y="28" width="6" height="8" />
      <circle cx="32" cy="32" r="3" fill="currentColor" />
    </svg>
  ),
  sprinklers: (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M32 8v18" />
      <circle cx="32" cy="30" r="5" fill="currentColor" />
      <path d="M14 44q4-6 10-2M50 44q-4-6-10-2M22 54q3-4 8-2M42 54q-3-4-8-2M32 56v-8" />
      <path d="M20 14h24" />
    </svg>
  ),
  foam: (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="22" cy="38" r="10" />
      <circle cx="38" cy="28" r="12" />
      <circle cx="48" cy="44" r="8" />
      <circle cx="14" cy="22" r="5" />
      <circle cx="20" cy="14" r="3" />
    </svg>
  ),
  monitors: (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 36 36 18l8 8-22 18z" />
      <path d="M44 26l10-6v8l-8 6z" />
      <circle cx="14" cy="48" r="8" />
      <path d="M14 56v-4M10 50h8" />
      <path d="M48 16l4-4M52 22l4-2" opacity=".5" />
    </svg>
  ),
  nozzles: (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 24v16l8 6h12l8-12V18l-8-6H22z" />
      <path d="M50 22l8-2v22l-8-2" />
      <circle cx="34" cy="32" r="3" fill="currentColor" />
      <path d="M14 28h36M14 36h36" opacity=".4" />
    </svg>
  ),
  cabinets: (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="14" y="8" width="36" height="48" rx="2" />
      <path d="M32 8v48" />
      <circle cx="26" cy="32" r="1.6" fill="currentColor" />
      <circle cx="38" cy="32" r="1.6" fill="currentColor" />
      <path d="M20 18h6M38 18h6" opacity=".5" />
      <path d="M18 50h6M40 50h6" opacity=".3" />
    </svg>
  ),
  hydrants: (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16h20v8c0 6-4 10-10 10s-10-4-10-10z" />
      <path d="M28 12h8v4h-8z" />
      <circle cx="32" cy="20" r="3" fill="currentColor" />
      <path d="M14 26h6M44 26h6" />
      <path d="M26 34v18h12V34" />
      <path d="M22 56h20" />
    </svg>
  ),
  couplings: (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="22" width="22" height="20" rx="2" />
      <rect x="36" y="22" width="22" height="20" rx="2" />
      <path d="M28 32h8" strokeWidth="3" />
      <path d="M14 26v12M22 26v12" opacity=".5" />
      <path d="M42 26v12M50 26v12" opacity=".5" />
    </svg>
  ),
  reel: (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="32" cy="32" r="20" />
      <circle cx="32" cy="32" r="14" />
      <circle cx="32" cy="32" r="8" />
      <circle cx="32" cy="32" r="3" fill="currentColor" />
      <path d="M52 32h8M32 12V4" />
      <path d="M14 50l-6 6M50 50l6 6" opacity=".4" />
    </svg>
  ),
}

export default function ProductIcon({ name, ...rest }) {
  const icon = ICONS[name] || ICONS.hoses
  return <span className="prod-icon" {...rest}>{icon}</span>
}
