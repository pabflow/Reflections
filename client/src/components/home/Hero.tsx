import { useRef } from "react";
import { StaggerButton } from "@/components/ui/stagger-button";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const hasVisited = sessionStorage.getItem("hasVisited");
    
    // Prepare elements
    gsap.set([titleRef.current, textRef.current, buttonRef.current], { 
      opacity: 0, 
      y: 50 
    });
    gsap.set(bgRef.current, { scale: 1.1, opacity: 0 });

    const playAnimation = () => {
      const tl = gsap.timeline();

      tl.to(bgRef.current, {
        scale: 1,
        opacity: 1,
        duration: 1.5,
        ease: "power2.out"
      })
      .to([titleRef.current, textRef.current, buttonRef.current], {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out"
      }, "-=1");
    };

    if (hasVisited) {
      // Play immediately if already visited
      playAnimation();
    } else {
      // Wait for preloader
      const handlePreloaderComplete = () => {
        playAnimation();
      };
      window.addEventListener("preloader-complete", handlePreloaderComplete);
      return () => window.removeEventListener("preloader-complete", handlePreloaderComplete);
    }

  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="section-hero relative h-screen w-full overflow-hidden">
      {/* Single Background Image */}
      <div 
        ref={bgRef}
        className="hero_background-wrapper absolute inset-0 w-full h-full"
      >
        <img 
          src="/attached_assets/Aerial-View-Island-Ocean_1764309249134.jpg"
          alt="Aerial view of Rarotonga island and ocean"
          className="absolute inset-0 w-full h-full object-cover block"
          fetchPriority="high"
          decoding="sync"
          width={1920}
          height={1080}
        />
        {/* Overlay */}
        <div className="hero_overlay absolute inset-0 bg-black/50" />
      </div>
      {/* Content */}
      <div className="hero_content-wrapper relative h-full container-large padding-global flex flex-col justify-center items-start text-left z-10 pt-20">
        <h1 
          ref={titleRef}
          className="heading-style-h1 text-white mb-8 max-w-4xl"
        >A Private Spa Retreat in Rarotonga</h1>
        
        <p 
          ref={textRef}
          className="text-white/90 text-xl max-w-2xl mb-10 font-light text-left"
        >Luxury villas just steps away from the Waterfall Spa — designed for rest, reconnection, and renewal.</p>
        
        <div ref={buttonRef}>
          <StaggerButton 
            text="Explore our Spa" 
            href="/spa" 
            className="w-auto px-10 py-5"
          />
        </div>
      </div>
    </div>
  );
}
