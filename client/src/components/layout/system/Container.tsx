import React from "react";
import { cn } from "@/lib/utils";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "small" | "medium" | "large" | "fluid";
  as?: React.ElementType;
}

export function Container({ 
  size = "large", 
  className, 
  as: Component = "div", 
  children, 
  ...props 
}: ContainerProps) {
  const maxWidthClass = {
    small: "container-small",
    medium: "container-medium",
    large: "container-large",
    fluid: "w-full",
  };

  return (
    <Component
      className={cn(
        "padding-global mx-auto w-full",
        maxWidthClass[size],
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
