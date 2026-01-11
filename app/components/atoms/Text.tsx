import { ReactNode } from "react";

interface TextProps {
  size?: "sm" | "base" | "lg" | "xl";
  weight?: "normal" | "medium" | "semibold";
  color?: "default" | "muted" | "light";
  children: ReactNode;
  className?: string;
  as?: "p" | "span" | "div";
}

export function Text({
  size = "base",
  weight = "normal",
  color = "default",
  children,
  className = "",
  as = "p",
}: TextProps) {
  const sizeStyles = {
    sm: "text-sm",
    base: "text-base md:text-lg",
    lg: "text-lg md:text-xl",
    xl: "text-xl md:text-2xl",
  };

  const weightStyles = {
    normal: "font-normal",
    medium: "font-medium",
    semibold: "font-semibold",
  };

  const colorStyles = {
    default: "text-gray-900",
    muted: "text-gray-600",
    light: "text-gray-500",
  };

  const Tag = as;

  return (
    <Tag
      className={`${sizeStyles[size]} ${weightStyles[weight]} ${colorStyles[color]} ${className}`}
    >
      {children}
    </Tag>
  );
}
