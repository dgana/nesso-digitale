import { HTMLAttributes } from "react";

interface SectionProps extends HTMLAttributes<HTMLElement> {
  as?: "section" | "div" | "article";
  container?: boolean;
}

export default function Section({
  as: Component = "section",
  container = true,
  className = "",
  children,
  ...props
}: SectionProps) {
  return (
    <Component
      className={`py-16 md:py-24 ${container ? "max-w-screen-2xl mx-auto px-6" : ""} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
