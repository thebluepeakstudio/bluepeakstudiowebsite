export default function BluePeakLogo({ gradId = "bp-grad", size = 32, showWordmark = true, className = "" }) {
  return (
    <span className={`inline-flex items-center gap-gutter-sm ${className}`}>
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="8" y1="56" x2="54" y2="10" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1D2B8C" />
            <stop offset="100%" stopColor="#1DB6F2" />
          </linearGradient>
        </defs>
        <path
          d="M12 52C12 40 22 30 34 26C41 23.5 44 19 42 14C39 10 30 10 20 12V24C26 20 33 19 35 22C36.5 24 31 28 24 33C17 38 12 45 12 52Z"
          fill={`url(#${gradId})`}
        />
        <path
          d="M16 52H36C44 52 49 46 49 39C49 34 45 30 39 29L33 34C38 35 41 37 41 40C41 43 38 45 33 45H22L16 52Z"
          fill={`url(#${gradId})`}
        />
        <rect x="44" y="12" width="6" height="6" rx="1.2" fill="#1DB6F2" />
        <rect x="52" y="16" width="5" height="5" rx="1" fill="#1DB6F2" />
        <rect x="47" y="21" width="5" height="5" rx="1" fill="#1DB6F2" />
      </svg>
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-headline-md text-violet-accent tracking-tight">BluePeak</span>
          <span className="font-mono text-mono-xs text-brand-cyan uppercase">STUDIO</span>
        </span>
      )}
    </span>
  );
}