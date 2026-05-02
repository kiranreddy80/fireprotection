// Line-art industry icons. Stroke-only so they tint via `currentColor`.
const ICONS = {
  marine: (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 50h52" />
      <path d="M12 50V30M16 30v20M22 50V20M26 20v30" />
      <path d="M10 30h18M14 22h12M18 22v-4" />
      <path d="M34 50V14h18v36" />
      <path d="M40 14V8h6v6" />
      <path d="M34 22h18M34 32h18M34 42h18" />
      <path d="M40 22v20M46 22v20" />
    </svg>
  ),
  offshore: (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 50V14h12v36" />
      <path d="M18 14V8h4v6" />
      <path d="M14 22h12M14 30h12M14 38h12" />
      <rect x="32" y="22" width="20" height="28" rx="2" />
      <path d="M42 22V14a4 4 0 0 1 4-4h0a4 4 0 0 1 4 4v8" />
      <path d="M36 30h12M36 38h12" />
      <circle cx="38" cy="44" r="1.6" fill="currentColor" />
      <circle cx="46" cy="44" r="1.6" fill="currentColor" />
    </svg>
  ),
  power: (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 52V28c0-2 2-4 4-4h2c2 0 4 2 4 4v24" />
      <path d="M24 52V20c0-2 2-4 4-4h4c2 0 4 2 4 4v32" />
      <path d="M36 52V32c0-2 2-4 4-4h6c2 0 4 2 4 4v20" />
      <path d="M14 24q-2-4 0-8M18 24q-2-4 0-8" />
      <path d="M28 16q-2-4 0-8M32 16q-2-4 0-8" />
      <path d="M40 28q-2-4 0-8M46 28q-2-4 0-8" />
      <path d="M8 52h48" />
    </svg>
  ),
  building: (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 52V20l16-8 16 8v32" />
      <path d="M28 52v-12h0M28 30h0" />
      <path d="M18 28h4M18 36h4M18 44h4" />
      <path d="M34 28h4M34 36h4M34 44h4" />
      <path d="M44 52V28l8-4v28" />
      <path d="M48 36h0M48 44h0" />
    </svg>
  ),
  data: (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="14" y="10" width="36" height="44" rx="2" />
      <path d="M14 22h36M14 34h36M14 46h36" />
      <circle cx="20" cy="16" r="1.4" fill="currentColor" />
      <circle cx="24" cy="16" r="1.4" fill="currentColor" />
      <path d="M40 16h6" />
      <circle cx="20" cy="28" r="1.4" fill="currentColor" />
      <circle cx="24" cy="28" r="1.4" fill="currentColor" />
      <path d="M40 28h6" />
      <circle cx="20" cy="40" r="1.4" fill="currentColor" />
      <circle cx="24" cy="40" r="1.4" fill="currentColor" />
      <path d="M40 40h6" />
    </svg>
  ),
  airport: (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M32 8 28 30 6 38v4l22-4 0 12-6 4v2l10-2 10 2v-2l-6-4 0-12 22 4v-4L36 30 32 8z" />
    </svg>
  ),
  tunnel: (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 52V28a24 24 0 0 1 48 0v24" />
      <path d="M16 52V32a16 16 0 0 1 32 0v20" />
      <path d="M28 52v-8M36 52v-8" />
      <path d="M28 38h8" />
      <path d="M4 52h56" />
    </svg>
  ),
  warehouse: (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 52V24l26-12 26 12v28" />
      <path d="M14 52V32h36v20" />
      <path d="M14 38h36M14 44h36" />
      <path d="M22 52v-12M32 52v-12M42 52v-12" />
    </svg>
  ),
  pharma: (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M26 8h12v14l10 22a4 4 0 0 1-4 6H20a4 4 0 0 1-4-6L26 22V8z" />
      <path d="M22 8h20" />
      <path d="M20 38h24" />
      <circle cx="28" cy="44" r="1.5" fill="currentColor" />
      <circle cx="36" cy="46" r="1.5" fill="currentColor" />
      <circle cx="32" cy="42" r="1.5" fill="currentColor" />
    </svg>
  ),
}

export default function IndustryIcon({ name, ...rest }) {
  return <span {...rest}>{ICONS[name] || ICONS.building}</span>
}
