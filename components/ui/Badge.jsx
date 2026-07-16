export default function Badge({ children, className = "" }) {
  return (
    <span
      className={`eyebrow inline-flex items-center gap-2 rounded-full border border-brass/40 px-4 py-1.5 ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-brass" aria-hidden="true" />
      {children}
    </span>
  );
}
