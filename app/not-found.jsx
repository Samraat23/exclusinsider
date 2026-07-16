import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden">
      <div className="vignette-spotlight" />
      <div className="relative flex flex-col items-center gap-6 px-6 text-center">
        <span className="eyebrow">Clearance Denied</span>
        <h1 className="font-display text-6xl sm:text-8xl text-brass">404</h1>
        <p className="max-w-md text-cream-dim">
          This file doesn&apos;t exist in our records. It may have been moved, redacted, or never
          filed at all.
        </p>
        <Button href="/" className="mt-2">
          Return To The Foyer
        </Button>
      </div>
    </section>
  );
}
