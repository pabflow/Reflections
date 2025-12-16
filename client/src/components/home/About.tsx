import { useInView, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/system/Container";
import { Section } from "@/components/layout/system/Section";
import { useWordsRotateIn, useLinesFadeIn, useMaskRollOut } from "@/hooks/use-gsap-animations";
import { StaggerButton } from "@/components/ui/stagger-button";

function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const spring = useSpring(0, { mass: 0.8, stiffness: 75, damping: 15 });
  const display = useTransform(spring, (current) => Math.round(current) + suffix);
  const [displayValue, setDisplayValue] = useState("0" + suffix);

  useEffect(() => {
    if (inView) {
      spring.set(value);
    }
  }, [inView, value, spring]);

  useEffect(() => {
    return display.on("change", (latest) => setDisplayValue(latest));
  }, [display]);

  return <span ref={ref}>{displayValue}</span>;
}

export function About() {
  const headingRef = useWordsRotateIn();
  const paraRef = useLinesFadeIn();
  const imageContainerRef = useMaskRollOut();

  return (
    <Section spacing="large" className="section-about relative overflow-hidden">
      <Container size="large">
        {/* Increased gap for expansion */}
        <div className="about_layout-grid grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          
          {/* Text Content - Spans 6 columns - Removed extra padding */}
          <div className="about_content-wrapper lg:col-span-6 flex flex-col pt-4 lg:pt-8">
            <div>
               <span className="text-xs uppercase tracking-widest text-primary mb-6 block font-medium">
                About Us
              </span>
              <h2 ref={headingRef} className="heading-style-h2 text-foreground mb-8">
                Experience <br /> Unmatched Luxury
              </h2>
              {/* Removed max-w-md to let text expand fully */}
              <p ref={paraRef} className="text-sm md:text-base text-muted-foreground font-light mb-10 leading-relaxed text-pretty">
                Rumours Luxury Villas is a luxury retreat in Muri Lagoon, designed for those seeking absolute privacy, romance, and a world-class experience. In an adults-only setting, our villas offer private pools, tropical gardens, and direct beach access.
              </p>
              
              <div className="about_button-wrapper mb-8">
                <StaggerButton 
                  text="Learn more about us" 
                  href="/about-us" 
                  variant="dark"
                />
              </div>
            </div>

            {/* Stats - Expanded styling */}
            <div className="about_stats-wrapper flex flex-wrap gap-x-12 gap-y-8 border-t border-primary/20 pt-8 mt-0">
              <div className="stats_item space-y-2">
                <p className="heading-style-h3 text-foreground">
                  <Counter value={100} suffix="%" />
                </p>
                <p className="text-[10px] uppercase tracking-widest text-foreground/70 font-medium">
                  Natural Surroundings
                </p>
              </div>
              <div className="stats_item space-y-2">
                <p className="heading-style-h3 text-foreground flex items-baseline gap-1">
                  <Counter value={30} suffix="" /> <span className="text-xl font-serif">MIN</span>
                </p>
                <p className="text-[10px] uppercase tracking-widest text-foreground/70 font-medium">To Town</p>
              </div>
              <div className="stats_item space-y-2 flex flex-col items-center md:items-start">
                <p className="heading-style-h3 text-foreground text-center md:text-left w-full">
                  <Counter value={5} />
                </p>
                <p className="text-[10px] uppercase tracking-widest text-foreground/70 font-medium text-center md:text-left">Luxurious villas</p>
              </div>
            </div>
          </div>

          {/* Image - Starts at col 7 (adjacent) to close the gap */}
          <div className="about_image-wrapper lg:col-span-6 lg:col-start-7 relative pt-8 lg:pt-0 flex justify-end">
            <div className="relative w-full max-w-full aspect-[4/5] overflow-hidden rounded-sm">
              <div ref={imageContainerRef} className="w-full h-full relative overflow-hidden">
                 <img
                  src="/attached_assets/Rumours-Fullscreen-Room-Overlooking-Sea_1764323450914.jpg"
                  alt="Rumours Luxury Interior with Ocean View"
                  className="w-full h-full object-cover scale-110"
                  loading="lazy"
                  decoding="async"
                  width={800}
                  height={1000}
                />
              </div>
              
              {/* Subtle offset decorative box for "Layered" feel */}
              <div className="absolute -z-10 top-12 -left-12 w-full h-full border border-primary/10 hidden lg:block" />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
