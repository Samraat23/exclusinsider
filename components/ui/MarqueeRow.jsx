/**
 * Infinite auto-scroll marquee for the trusted-companies wordmark strip.
 * Duplicates the item list once so the CSS animation loops seamlessly.
 */
export default function MarqueeRow({ items, className = "" }) {
  const doubled = [...items, ...items];

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-midnight to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-midnight to-transparent" />
      <div className="flex w-max animate-marquee gap-16">
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="font-display text-2xl sm:text-3xl tracking-wide text-cream-dim/50 whitespace-nowrap"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
