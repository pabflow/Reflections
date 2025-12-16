import { useEffect } from "react";
import { useLocation } from "wouter";
import { useLenis } from "lenis/react";

export function ScrollToTop() {
  const [pathname] = useLocation();
  const lenis = useLenis();

  useEffect(() => {
    // Immediate scroll to top
    window.scrollTo(0, 0);
    
    // If Lenis is active, force it to scroll to top as well
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    }
  }, [pathname, lenis]);

  return null;
}
