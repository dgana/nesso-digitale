import { type ElementType, type HTMLAttributes, type ReactNode, forwardRef } from "react";

type TypographyVariant =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6"
  | "subtitle1"
  | "subtitle2"
  | "body1"
  | "body2"
  | "caption"
  | "overline";

type FontWeight = "thin" | "extralight" | "light" | "normal" | "medium" | "semibold" | "bold" | "extrabold" | "black";

type TextTransform = "uppercase" | "lowercase" | "capitalize" | "normal";

interface TypographyProps extends HTMLAttributes<HTMLElement> {
  variant?: TypographyVariant;
  as?: ElementType;
  weight?: FontWeight;
  size?: string;
  leading?: string;
  tracking?: string;
  transform?: TextTransform;
  color?: string;
  children?: ReactNode;
}

const variantMapping: Record<TypographyVariant, ElementType> = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  h5: "h5",
  h6: "h6",
  subtitle1: "h6",
  subtitle2: "h6",
  body1: "p",
  body2: "p",
  caption: "span",
  overline: "span",
};

const variantStyles: Record<TypographyVariant, string> = {
  h1: "text-5xl md:text-6xl font-extrabold leading-none",
  h2: "text-4xl md:text-5xl font-bold leading-tight",
  h3: "text-3xl md:text-4xl font-bold leading-tight",
  h4: "text-2xl md:text-3xl font-semibold leading-snug",
  h5: "text-xl md:text-2xl font-semibold leading-snug",
  h6: "text-lg md:text-xl font-semibold leading-normal",
  subtitle1: "text-lg font-medium leading-normal",
  subtitle2: "text-base font-medium leading-normal",
  body1: "text-base font-normal leading-relaxed",
  body2: "text-sm font-normal leading-relaxed",
  caption: "text-xs font-normal leading-normal",
  overline: "text-xs font-medium uppercase tracking-wider leading-normal",
};

const weightClasses: Record<FontWeight, string> = {
  thin: "font-thin",
  extralight: "font-extralight",
  light: "font-light",
  normal: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
  bold: "font-bold",
  extrabold: "font-extrabold",
  black: "font-black",
};

const weightValues: Record<FontWeight, number> = {
  thin: 100,
  extralight: 200,
  light: 300,
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  extrabold: 800,
  black: 900,
};

const transformClasses: Record<TextTransform, string> = {
  uppercase: "uppercase",
  lowercase: "lowercase",
  capitalize: "capitalize",
  normal: "normal-case",
};

export const Typography = forwardRef<HTMLElement, TypographyProps>(
  (
    {
      variant = "body1",
      as,
      weight,
      size,
      leading,
      tracking,
      transform,
      color,
      className = "",
      children,
      style,
      ...props
    },
    ref
  ) => {
    const Component = as || variantMapping[variant];

    const classes = [
      variantStyles[variant],
      weight && weightClasses[weight],
      transform && transformClasses[transform],
      color,
      className,
    ]
      .filter(Boolean)
      .join(" ");

    const mergedStyle = {
      ...(style || {}),
      ...(size ? { fontSize: size } : {}),
      ...(leading ? { lineHeight: leading } : {}),
      ...(tracking ? { letterSpacing: tracking } : {}),
      ...(weight ? { fontWeight: weightValues[weight] } : {}),
    };

    return (
      <Component ref={ref} className={classes} style={mergedStyle} {...props}>
        {children}
      </Component>
    );
  }
);

Typography.displayName = "Typography";

export const Heading = forwardRef<
  HTMLHeadingElement,
  Omit<TypographyProps, "variant"> & { level?: 1 | 2 | 3 | 4 | 5 | 6 }
>(({ level = 1, ...props }, ref) => {
  const variant = `h${level}` as TypographyVariant;
  return <Typography ref={ref} variant={variant} {...props} />;
});

Heading.displayName = "Heading";

export const Text = forwardRef<
  HTMLParagraphElement,
  Omit<TypographyProps, "variant"> & { variant?: "body1" | "body2" | "caption" }
>(({ variant = "body1", ...props }, ref) => {
  return <Typography ref={ref} variant={variant} {...props} />;
});

Text.displayName = "Text";
