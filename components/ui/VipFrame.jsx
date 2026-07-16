/**
 * Decorative press-pass / VIP badge frame — corner brackets in brass over a
 * midnight panel. Used to house monograms, numbers, or short glyphs.
 */
export default function VipFrame({ children, size = "w-16 h-16", className = "" }) {
  return (
    <div className={`relative ${size} ${className}`}>
      <svg viewBox="0 0 64 64" className="absolute inset-0 h-full w-full text-brass/60" aria-hidden="true">
        <path d="M2 14V2h12" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M50 2h12v12" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M62 50v12H50" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M14 62H2V50" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <div className="flex h-full w-full items-center justify-center font-display text-lg text-brass">
        {children}
      </div>
    </div>
  );
}
