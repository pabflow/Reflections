import React from 'react';
import { cn } from '@/lib/utils';
import { Link } from 'wouter';

interface StaggerButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  text: string;
  href?: string; // Optional link behavior
  className?: string;
  variant?: 'light' | 'dark';
  icon?: React.ReactNode;
  target?: string;
  rel?: string;
}

export function StaggerButton({ text, href, className, variant = 'light', icon, target, rel, ...props }: StaggerButtonProps) {
  const offsetIncrement = 0.02; // Slightly faster for smoother feel

  const renderContent = () => {
    if (!icon) {
      return (
        <>
          <div className={cn(
            "btn-animate-chars__bg",
            variant === 'dark' ? "bg-primary" : "bg-white"
          )}></div>
          <span className={cn(
            "btn-animate-chars__text",
            // If dark variant, text should be white, if light, text deep teal
            variant === 'dark' ? "text-white" : "text-deep-teal"
          )} data-button-animate-chars="">
            {text.split('').map((char, index) => (
              <span 
                key={index} 
                style={{ 
                  transitionDelay: `${index * offsetIncrement}s`,
                  whiteSpace: char === ' ' ? 'pre' : 'normal'
                }}
              >
                {char}
              </span>
            ))}
          </span>
        </>
      );
    }

    return (
      <>
        <div className={cn(
          "btn-animate-chars__bg",
          variant === 'dark' ? "bg-primary" : "bg-white"
        )}></div>
        <span className={cn(
          "btn-animate-chars__text flex items-center justify-center gap-2",
          // If dark variant, text should be white, if light, text deep teal
          variant === 'dark' ? "text-white" : "text-deep-teal"
        )} data-button-animate-chars="">
          <span className="relative z-10 pointer-events-none">{icon}</span>
          <span className="relative z-10 flex pointer-events-none">
            {text.split('').map((char, index) => (
              <span 
                key={index} 
                style={{ 
                  transitionDelay: `${index * offsetIncrement}s`,
                  whiteSpace: char === ' ' ? 'pre' : 'normal'
                }}
              >
                {char}
              </span>
            ))}
          </span>
        </span>
      </>
    );
  };

  const content = renderContent();

  const baseClasses = cn(
    "btn-animate-chars",
    variant === 'dark' ? "dark-btn" : "",
    className
  );

  if (href) {
    // If external link or has target, use regular anchor tag
    if (href.startsWith('http') || target) {
      return (
        <a href={href} className={baseClasses} target={target} rel={rel}>
          {content}
        </a>
      );
    }
    
    // Internal routing
    return (
      <Link href={href} className={baseClasses}>
        {content}
      </Link>
    );
  }

  return (
    <button className={baseClasses} {...props}>
      {content}
    </button>
  );
}
