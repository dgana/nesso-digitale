import { type HTMLAttributes, type ReactNode } from "react";

type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

interface SectionTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  as?: HeadingTag;
  children: ReactNode;
}

export function SectionTitle({
  as: Component = "h2",
  className = "",
  children,
  ...props
}: SectionTitleProps) {
  return (
    <Component className={`text-4xl font-bold ${className}`} {...props}>
      <span className="relative inline-block">
        <span
          className="absolute -left-1 bottom-[0.15em] h-[0.1em] w-[169px] bg-primary"
          aria-hidden="true"
        />
        <span className="relative z-10">{children}</span>
      </span>
    </Component>
  );
}
