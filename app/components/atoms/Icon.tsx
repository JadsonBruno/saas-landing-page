interface IconProps {
  name: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export function Icon({ name, size = "md", className = "" }: IconProps) {
  const sizeStyles = {
    sm: "w-4 h-4",
    md: "w-6 h-6",
    lg: "w-8 h-8",
    xl: "w-12 h-12",
  };

  return (
    <div
      className={`${sizeStyles[size]} flex items-center justify-center bg-blue-100 text-blue-600 rounded-lg font-bold ${className}`}
      aria-label={name}
    >
      {name.charAt(0).toUpperCase()}
    </div>
  );
}
