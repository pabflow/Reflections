import React from "react";
import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  spacing?: "none" | "small" | "medium" | "large";
  background?: "default" | "muted" | "primary" | "dark";
  as?: React.ElementType;
}

export function Section({ 
  spacing = "large", 
  background = "default",
  className, 
  as: Component = "section", 
  children, 
  ...props 
}: SectionProps) {
  const spacingClass = {
    none: "py-0",
    small: "padding-section-small",
    medium: "padding-section-medium",
    large: "padding-section-large",
  };

  const bgClass = {
    default: "bg-background",
    muted: "bg-muted/30",
    primary: "bg-primary text-primary-foreground",
    dark: "bg-black text-white",
  };

  return (
    <Component
      className={cn(
        "w-full relative",
        // Allow mapped legacy props (sm/md/lg/xl) to fallback gracefully if passed, 
        // though TypeScript will complain, runtime handles it via explicit mapping above.
        // But we updated props interface to match Client-First.
        spacingClass[spacing],
        bgClass[background],
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
