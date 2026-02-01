import { type HTMLAttributes } from "react";

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  as?: "div" | "header" | "main" | "footer" | "section";
}

export default function Container({ as: Component = "div", className = "", children, ...props }: ContainerProps) {
  return (
    <Component className={`max-w-screen-2xl mx-auto px-6 md:px-12 ${className}`} {...props}>
      {children}
    </Component>
  );
}
