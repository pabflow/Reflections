import React from "react";
import { cn } from "@/lib/utils";

interface GridProps extends React.HTMLAttributes<HTMLDivElement> {
  cols?: 1 | 2 | 3 | 4 | 12;
  gap?: "sm" | "md" | "lg";
  as?: React.ElementType;
}

export function Grid({ 
  cols = 3, 
  gap = "md",
  className, 
  as: Component = "div", 
  children, 
  ...props 
}: GridProps) {
  const colsClass = {
    1: "grid-cols-1",
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-3",
    4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
    12: "grid-cols-4 md:grid-cols-12",
  };

  const gapClass = {
    sm: "gap-[var(--space-sm)]",
    md: "gap-[var(--space-md)]",
    lg: "gap-[var(--space-lg)]",
  };

  return (
    <Component
      className={cn(
        "grid",
        colsClass[cols],
        gapClass[gap],
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
