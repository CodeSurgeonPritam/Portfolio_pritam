/** Faint ring behind a centred section heading, with a light travelling round its top edge. */
export default function HeadingArc({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`heading-arc pointer-events-none absolute left-1/2 top-[-9rem] h-[34rem] w-[34rem] max-w-[92vw] -translate-x-1/2 ${className}`}
    >
      <div className="absolute inset-0 rounded-full border border-white/[0.06] [background:radial-gradient(ellipse_at_center,rgba(255,255,255,0.07),transparent_60%)]" />
      <div className="heading-arc-sweep" />
    </div>
  );
}
