import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = typeof window !== 'undefined' 
  ? window.matchMedia('(prefers-reduced-motion: reduce)').matches 
  : false;

// Hook for Headings: Words Rotate In
export function useWordsRotateIn() {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    
    if (prefersReducedMotion) {
      gsap.set(ref.current, { opacity: 1 });
      return;
    }

    const split = new SplitType(ref.current, { types: 'words' });
    
    gsap.from(split.words, {
      scrollTrigger: {
        trigger: ref.current,
        start: "top 85%",
        toggleActions: "play none none reverse"
      },
      duration: 1.2,
      y: "100%",
      rotateX: -90,
      opacity: 0,
      stagger: 0.06,
      ease: "power4.out",
      transformOrigin: "0% 50% -50",
      force3D: true
    });

    return () => {
      split.revert();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return ref;
}

// Hook for Paragraphs: Lines Fade In
export function useLinesFadeIn() {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    
    if (prefersReducedMotion) {
      gsap.set(ref.current, { opacity: 1 });
      return;
    }

    const split = new SplitType(ref.current, { types: 'lines' });

    gsap.from(split.lines, {
      scrollTrigger: {
        trigger: ref.current,
        start: "top 90%",
        toggleActions: "play none none reverse"
      },
      duration: 1.2,
      y: 20,
      opacity: 0,
      stagger: 0.08,
      ease: "power3.out",
      force3D: true
    });

    return () => {
      split.revert();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return ref;
}

// Hook for Images: Mask Roll Out From Top
export function useMaskRollOut() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    
    if (prefersReducedMotion) {
      gsap.set(ref.current, { clipPath: "inset(0 0 0% 0)", opacity: 1 });
      return;
    }

    gsap.fromTo(ref.current, 
      { clipPath: "inset(0 0 100% 0)" },
      {
        clipPath: "inset(0 0 0% 0)",
        duration: 1.4,
        ease: "power4.inOut",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 85%", 
        }
      }
    );
    
    const img = ref.current.querySelector('img');
    if (img) {
      gsap.fromTo(img, 
        { scale: 1.15 }, 
        { 
          scale: 1, 
          duration: 1.4, 
          ease: "power4.out",
          force3D: true,
          scrollTrigger: {
            trigger: ref.current,
            start: "top 85%",
          }
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return ref;
}
