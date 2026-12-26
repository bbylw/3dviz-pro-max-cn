import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { useInView } from "../hooks/useMotion";

type RevealProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "article" | "figure" | "li";
};

export default function Reveal({
  children,
  className = "",
  delay = 0,
  as = "div",
  ...rest
}: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const Tag = as;

  return (
    <Tag
      {...rest}
      ref={ref as never}
      className={`reveal ${inView ? "is-in" : ""} ${className}`.trim()}
      style={{ "--reveal-delay": `${delay}ms`, ...rest.style } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
