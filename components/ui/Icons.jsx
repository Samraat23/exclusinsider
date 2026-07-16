/**
 * Hand-built inline SVG icon set. No icon-library dependency — every glyph
 * here is a plain component so the bundle stays lean and the line weight
 * matches the brass hairline motif used throughout the site.
 */

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function IconGlobe({ className = "w-6 h-6", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <ellipse cx="12" cy="12" rx="4" ry="9" />
      <path d="M3 12h18M4.5 7.5h15M4.5 16.5h15" />
    </svg>
  );
}

export function IconDevice({ className = "w-6 h-6", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base} {...props}>
      <rect x="7" y="2.5" width="10" height="19" rx="2" />
      <path d="M11 18h2" />
    </svg>
  );
}

export function IconSearch({ className = "w-6 h-6", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base} {...props}>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M20 20l-5-5" />
    </svg>
  );
}

export function IconMail({ className = "w-6 h-6", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base} {...props}>
      <rect x="2.5" y="5" width="19" height="14" rx="2" />
      <path d="M3 6.5l9 6.5 9-6.5" />
    </svg>
  );
}

export function IconShare({ className = "w-6 h-6", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base} {...props}>
      <circle cx="18" cy="5" r="2.5" />
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="19" r="2.5" />
      <path d="M8.2 10.7l7.6-4.4M8.2 13.3l7.6 4.4" />
    </svg>
  );
}

export function IconCode({ className = "w-6 h-6", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base} {...props}>
      <path d="M8.5 7L3.5 12l5 5M15.5 7l5 5-5 5M13.5 4.5l-3 15" />
    </svg>
  );
}

export function IconWordpress({ className = "w-6 h-6", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M4 10l3.5 8L10 12l2.5 6L16 10M15 8h4" />
    </svg>
  );
}

export function IconLayers({ className = "w-6 h-6", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base} {...props}>
      <path d="M12 3l9 5-9 5-9-5 9-5z" />
      <path d="M3 13.5l9 5 9-5" />
      <path d="M3 9.2l9 5 9-5" />
    </svg>
  );
}

export function IconArrowRight({ className = "w-4 h-4", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base} {...props}>
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  );
}

export function IconChevronDown({ className = "w-4 h-4", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base} {...props}>
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export function IconMenu({ className = "w-6 h-6", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base} {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function IconClose({ className = "w-6 h-6", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base} {...props}>
      <path d="M5 5l14 14M19 5L5 19" />
    </svg>
  );
}

export function IconSeal({ className = "w-6 h-6", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base} {...props}>
      <circle cx="12" cy="9" r="6" />
      <path d="M9 14l-2 7 5-2.5L17 21l-2-7" />
    </svg>
  );
}

export function IconQuote({ className = "w-8 h-8", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor" {...props}>
      <path d="M9.5 6.5C6.5 7.8 5 10 5 12.7c0 1.9 1.2 3.3 3 3.3 1.6 0 2.8-1.2 2.8-2.8 0-1.5-1-2.5-2.4-2.6.4-1.6 1.8-2.9 3.3-3.6L9.5 6.5zm9 0C15.5 7.8 14 10 14 12.7c0 1.9 1.2 3.3 3 3.3 1.6 0 2.8-1.2 2.8-2.8 0-1.5-1-2.5-2.4-2.6.4-1.6 1.8-2.9 3.3-3.6L18.5 6.5z" />
    </svg>
  );
}

export function IconPin({ className = "w-5 h-5", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base} {...props}>
      <path d="M12 21s7-6.6 7-11.5A7 7 0 0 0 5 9.5C5 14.4 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.4" />
    </svg>
  );
}

export function IconClock({ className = "w-5 h-5", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </svg>
  );
}

export function IconMailOutline({ className = "w-5 h-5", ...props }) {
  return <IconMail className={className} {...props} />;
}

export function IconInstagram({ className = "w-5 h-5", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconLinkedIn({ className = "w-5 h-5", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M7.5 10v6.5M7.5 7.5v.01M12 16.5V13c0-1.4 1-2.4 2.2-2.4S16.5 11.6 16.5 13v3.5M12 10v6.5" />
    </svg>
  );
}

export function IconX({ className = "w-5 h-5", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base} {...props}>
      <path d="M4 4l16 16M20 4L4 20" />
    </svg>
  );
}

export function IconYoutube({ className = "w-5 h-5", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base} {...props}>
      <rect x="2.5" y="6" width="19" height="12" rx="3" />
      <path d="M10.5 9.5l4.5 2.5-4.5 2.5v-5z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export const SERVICE_ICONS = {
  globe: IconGlobe,
  device: IconDevice,
  search: IconSearch,
  mail: IconMail,
  share: IconShare,
  code: IconCode,
  wordpress: IconWordpress,
  layers: IconLayers,
};
