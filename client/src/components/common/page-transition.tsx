import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

interface PageTransitionProps {
  children: React.ReactNode;
  className?: string;
}

export function PageTransition({ children, className }: PageTransitionProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Simple "Modern" Entry Animation
    // Fade in + Slide Up slightly + Stagger children if possible (generic approach)
    
    const elements = containerRef.current?.children;
    
    gsap.fromTo(containerRef.current, 
      { opacity: 0, y: 20, filter: "blur(10px)" },
      { 
        opacity: 1, 
        y: 0, 
        filter: "blur(0px)",
        duration: 0.8, 
        ease: "power3.out",
        clearProps: "all" // Clean up after animation to prevent conflicts
      }
    );

  }, { scope: containerRef });

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
