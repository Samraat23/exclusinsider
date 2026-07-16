/**
 * Base "press pass" card: dark panel, thin gold hairline frame, brass glow
 * on hover. Composed by most grid sections (services, team, testimonials).
 */
export default function Card({ children, className = "", as: Tag = "div", ...props }) {
  return (
    <Tag
      className={`hairline-frame group relative overflow-hidden rounded-sm bg-midnight-light/60 p-8 transition-all duration-500 hover:border-brass/70 hover:shadow-[0_0_40px_-12px_rgba(201,164,92,0.35)] ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
