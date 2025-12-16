import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { StaggerButton } from "@/components/ui/stagger-button";
import gsap from 'gsap';
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

import { MapPin } from "lucide-react";

const navItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about-us" },
  { name: "Our Villas", href: "/reflections-villas" },
  { name: "Spa & Wellness", href: "/spa" },
  { name: "Dining", href: "/dining" },
  { name: "Promotions", href: "/promotions" },
  { name: "Contact Us", href: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [location] = useLocation();
  const isHome = location === "/";
  
  const navRef = useRef<HTMLElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleEsc);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleEsc);
    };
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // GSAP Animation for Toggle
  useGSAP(() => {
    if (!navRef.current) return;

    const tile = navRef.current.querySelector('.bold-nav-full__tile');
    const bg = navRef.current.querySelector('.bold-nav-full__bg');
    const links = navRef.current.querySelectorAll('.bold-nav-full__link-text');
    const bottomInfo = navRef.current.querySelector('.bold-nav__bottom');

    // Initialize GSAP Timeline
    tlRef.current = gsap.timeline({ 
      paused: true,
      onStart: () => setIsAnimating(true),
      onReverseComplete: () => setIsAnimating(false)
    })
      .set([tile, bg], { autoAlpha: 1 });

    tlRef.current
      // Scale Background Circle instead of clip-path
      .fromTo(bg, 
        { scale: 0, opacity: 1 },
        {
          scale: 1,
          duration: 0.6,
          ease: "power3.inOut",
          force3D: true
        }
      )
      .to(tile, { opacity: 1, duration: 0.1 }, "-=0.4")
      // Stagger Links
      .to(links, {
        y: 0,
        duration: 0.6,
        stagger: 0.05,
        ease: "power3.out"
      }, "-=0.3")
      // Bottom Info
      .to(bottomInfo, {
        opacity: 1,
        duration: 0.5,
        ease: "power2.out"
      }, "-=0.4");

  }, { scope: navRef }); // Scope to this component

  // Control timeline based on isOpen state
  useEffect(() => {
    if (tlRef.current) {
      if (isOpen) {
        tlRef.current.play();
        document.body.style.overflow = 'hidden'; // Stop scrolling (simple version of Lenis.stop())
      } else {
        tlRef.current.reverse();
        document.body.style.overflow = ''; // Enable scrolling
      }
    }
  }, [isOpen]);

  const toggleNav = () => setIsOpen(!isOpen);

  const getLogoClasses = () => {
    // Logo is always white (inverted) when menu is open OR animating
    if (isOpen || isAnimating) return "brightness-0 invert"; 
    // On all pages: white logo when not scrolled (transparent header), normal logo when scrolled (solid header)
    if (!isScrolled) return "brightness-0 invert"; 
    return ""; 
  };

  const getHamburgerColor = () => {
    // Hamburger is always white when menu is open OR animating
    if (isOpen || isAnimating) return "text-white";
    // On all pages: white hamburger when not scrolled, dark when scrolled
    if (!isScrolled) return "text-white";
    return "text-deep-teal"; 
  };

  return (
    <nav 
      ref={navRef}
      data-navigation-status={isOpen ? "active" : "not-active"} 
      className="bold-nav-full"
    >
      <div className={cn(
        "bold-nav-full__bar",
        // Navbar background logic:
        // 1. When menu is open or animating: transparent
        // 2. When scrolled: solid background with blur
        // 3. Other pages when not scrolled: fully transparent
        !isOpen && !isAnimating && isScrolled 
          ? "bg-background/90 backdrop-blur-md border-b shadow-sm" 
          : "bg-transparent"
      )}>
        <Link href="/" className="bold-nav-full__logo w-inline-block">
          <img 
            src="/attached_assets/Ref-logo-trans-705x305_1765855260032.png" 
            alt="Reflections on Rarotonga" 
            className={cn("h-12 md:h-16 w-auto transition-all duration-300", getLogoClasses())} 
          />
        </Link>
        
        <div className="flex items-center gap-4 md:gap-6">
           <StaggerButton
             text="Book Now"
             href="https://bookdirect.prenohq.com/inst/#home?propertyId=881IH4FWjMFAE8LFaziTCcqy51klgX1osiSqQycAr9F3gIDajUwNzAxMSI=&JDRN=Y"
             variant={isOpen || isAnimating || !isScrolled ? "light" : "dark"}
             className="hidden md:flex text-xs px-6 py-3"
             target="_blank" 
             rel="noopener noreferrer"
           />

           <button 
             data-navigation-toggle="toggle" 
             className={cn("bold-nav-full__hamburger", getHamburgerColor())}
             onClick={toggleNav}
             aria-label="Toggle Navigation"
           >
             <div className="bold-nav-full__hamburger-bar"></div>
             <div className="bold-nav-full__hamburger-bar"></div>
             <div className="bold-nav-full__hamburger-bar"></div>
           </button>
        </div>
      </div>

      {/* Background Circle */}
      <div className="bold-nav-full__bg" style={{ transform: "scale(0)", opacity: 0 }}></div>
      
      {/* Content Overlay */}
      <div className="bold-nav-full__tile invisible opacity-0">
        <ul className="bold-nav-full__ul">
          {navItems.map((item) => (
            <li key={item.name} className="bold-nav-full__li overflow-hidden">
              <Link href={item.href} className={cn("bold-nav-full__link", location === item.href ? "is--current" : "")}>
                <span className="bold-nav-full__link-text translate-y-full block">{item.name}</span>
              </Link>
            </li>
          ))}
        </ul>
        
        <div className="bold-nav__bottom text-white/60 opacity-0">
          <p className="bold-nav__word flex items-center gap-2 justify-center md:justify-start">
            <MapPin className="w-4 h-4" /> Muri Beach, Rarotonga
          </p>
          <a href="mailto:info@reflectionsonrarotonga.com" className="bold-nav__word hover:text-white transition-colors">
            info@reflectionsonrarotonga.com
          </a>
        </div>
      </div>
    </nav>
  );
}
