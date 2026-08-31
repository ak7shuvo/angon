import type { ReactNode } from "react";

/** Full-bleed editorial pull quote used between sections. */
export default function PullQuote({ children }: { children: ReactNode }) {
  return (
    <blockquote className="angon-pullquote">
      <p className="angon-pullquote-text">{children}</p>
    </blockquote>
  );
}
