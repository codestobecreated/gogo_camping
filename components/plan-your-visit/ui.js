// Small building blocks shared by the Plan your visit sections.

/** Centred content column: 1032px wide on desktop, as in the Figma frame. */
export function Container({ className = "", children }) {
  return <div className={`mx-auto w-full max-w-[1080px] px-6 ${className}`}>{children}</div>;
}

/** Small uppercase label above a heading, with an optional rust dot. */
export function Eyebrow({ children, dot = true, className = "" }) {
  return (
    <p className={`flex items-center gap-[10px] text-[10px] font-semibold uppercase tracking-[0.14em] ${className}`}>
      {dot && <span className="h-[5px] w-[5px] rounded-full bg-plan-rust" aria-hidden="true" />}
      {children}
    </p>
  );
}

/** Serif section heading. */
export function Heading({ as: Tag = "h2", className = "", children }) {
  return (
    <Tag className={`font-serif font-normal leading-[1.12] tracking-[-0.015em] ${className}`}>{children}</Tag>
  );
}
