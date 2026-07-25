"use client";

import useReveal from "@/hooks/useReveal";

// Wraps any block of content so it fades/slides in the first time it
// scrolls into view. `as` lets you render a different tag (div, li, etc).
export default function Reveal({ children, as: Tag = "div", className = "", ...rest }) {
  const [ref, inView] = useReveal();
  return (
    <Tag ref={ref} className={`reveal ${inView ? "gj-in-view" : ""} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
