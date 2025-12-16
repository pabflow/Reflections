import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export function Preloader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);

  // Check if we've already visited in this session
  useEffect(() => {
    const hasVisited = sessionStorage.getItem("hasVisited");
    if (hasVisited) {
      setIsVisible(false);
    } else {
      document.body.style.overflow = "hidden"; // Lock scroll
    }
  }, []);

  useGSAP(() => {
    if (!isVisible) return;

    const tl = gsap.timeline({
      onComplete: () => {
        setIsVisible(false);
        document.body.style.overflow = ""; // Unlock scroll
        sessionStorage.setItem("hasVisited", "true");
        // Dispatch event to trigger page animations
        window.dispatchEvent(new Event("preloader-complete"));
      }
    });

    // Initial state
    tl.set(logoRef.current, { opacity: 0, y: 20 })
      .set(progressRef.current, { width: "0%" });

    // Animation
    tl.to(logoRef.current, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "power3.out"
    })
    .to(progressRef.current, {
      width: "100%",
      duration: 1.5,
      ease: "power2.inOut"
    }, "-=0.5")
    .to(logoRef.current, {
      opacity: 0,
      y: -20,
      duration: 0.5,
      ease: "power3.in"
    })
    .to(containerRef.current, {
      y: "-100%",
      duration: 1,
      ease: "power4.inOut"
    });

  }, { scope: containerRef, dependencies: [isVisible] });

  if (!isVisible) return null;

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-white text-deep-teal"
    >
      <div className="relative z-10 flex flex-col items-center gap-8">
        <img 
          ref={logoRef}
          src="/attached_assets/Ref-logo-trans-705x305_1765855260032.png" 
          alt="Reflections on Rarotonga" 
          className="h-24 md:h-32 w-auto brightness-0 opacity-60 object-contain"
        />
        
        <div className="h-0.5 w-48 bg-gray-200 rounded-full overflow-hidden">
          <div 
            ref={progressRef}
            className="h-full bg-gray-500 w-0"
          />
        </div>
      </div>
    </div>
  );
}
