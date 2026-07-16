import Link from "next/link";
import { IconArrowRight } from "@/components/ui/Icons";

const VARIANTS = {
  solid:
    "bg-brass text-midnight border border-brass hover:bg-brass-light hover:border-brass-light",
  outline:
    "bg-transparent text-brass border border-brass/70 hover:bg-brass/10 hover:border-brass",
  ghost:
    "bg-transparent text-cream border border-cream/25 hover:border-brass/60 hover:text-brass",
};

const SIZES = {
  sm: "px-5 py-2.5 text-sm",
  md: "px-7 py-3.5 text-sm",
  lg: "px-9 py-4 text-base",
};

/**
 * Shared CTA button. Renders a Next.js <Link> when `href` is provided,
 * otherwise a native <button> for form/JS-driven actions.
 */
export default function Button({
  children,
  href,
  variant = "solid",
  size = "md",
  icon = true,
  className = "",
  type = "button",
  onClick,
  ...props
}) {
  const classes = `focus-gold group inline-flex items-center justify-center gap-2.5 rounded-sm font-body font-semibold tracking-[0.05em] uppercase transition-colors duration-300 ${VARIANTS[variant]} ${SIZES[size]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <IconArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} {...props}>
      {content}
    </button>
  );
}
