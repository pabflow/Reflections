import { Container } from "@/components/layout/system/Container";
import { Section } from "@/components/layout/system/Section";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, MoveRight } from "lucide-react";
import villasData from "@/cms/villas.json";
import { useWordsRotateIn, useMaskRollOut } from "@/hooks/use-gsap-animations";
import { StaggerButton } from "@/components/ui/stagger-button";

export function CuratedVillas() {
  const headingRef = useWordsRotateIn();
  
  return (
    <Section spacing="large" className="section-villas bg-hero text-hero-foreground overflow-hidden">
      <Container size="large">
        <div className="villas_header-wrapper flex flex-col md:flex-row justify-between items-start mb-12 gap-8">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-widest text-hero-foreground/60 mb-4 block">Our Villas</span>
            {/* Single line, aligned top, smaller size */}
            <h2 ref={headingRef} className="heading-style-h3 text-hero-foreground mb-0 leading-tight text-3xl md:text-4xl">
              Explore Our Villas
            </h2>
          </div>
          
          <div className="max-w-md text-right hidden md:block">
            <p className="text-style-body text-hero-foreground/60 font-light text-sm mb-6">
              Step into a private retreat designed for absolute relaxation. Each villa blends luxury architecture with private pools, open-air spaces, and direct beach access—offering the perfect balance of privacy, romance, and world-class comfort.
            </p>
            <StaggerButton 
              text="View All Villas" 
              href="/rumours-villas" 
              variant="light" 
              className="inline-flex"
            />
          </div>
        </div>

        {/* Grid of 4 - Modified to 2x2 Grid as requested */}
        <div className="villas_grid grid grid-cols-1 md:grid-cols-2 gap-6">
          {villasData.slice(0, 4).map((villa) => (
            <VillaCard key={villa.id} villa={villa} />
          ))}
        </div>
        
        <div className="mt-8 md:hidden flex justify-center">
           <StaggerButton 
              text="View All Villas" 
              href="/rumours-villas" 
              variant="light" 
              className="w-full justify-center"
            />
        </div>
      </Container>
    </Section>
  );
}

function VillaCard({ villa }: { villa: any }) {
  const imageRef = useMaskRollOut();
  
  return (
    <Link href={`/villas/${villa.slug}`} className="villa_card group cursor-pointer block h-full min-h-[500px] relative overflow-hidden isolate">
      {/* Image Container - Full height background */}
      <div ref={imageRef} className="absolute inset-0 w-full h-full z-0">
        <img 
          src={villa.thumbnail} 
          alt={villa.name} 
          className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
          loading="lazy"
          decoding="async"
          width={800}
          height={600}
        />
        {/* Gradient Overlay - Stronger Opacity */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20 opacity-90 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      {/* Content Overlay - Clean, Minimal, Premium */}
      <div className="relative z-10 h-full flex flex-col justify-end p-6 md:p-8">
        <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
            {/* Decorative Line */}
            <div className="w-12 h-[1px] bg-hero-foreground/50 mb-4 group-hover:w-20 transition-all duration-500" />
            
            <h3 className="heading-style-h4 text-hero-foreground mb-2 text-xl tracking-wide font-medium">
                {villa.name}
            </h3>
            
            {/* Description - Hidden initially, reveals smoothly on hover */}
            <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-in-out">
                <div className="overflow-hidden">
                    <p className="text-sm text-hero-foreground/70 mb-4 font-light pt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                        {villa.short_description}
                    </p>
                </div>
            </div>

            <div className="flex items-center justify-between mt-2 pt-4 border-t border-hero-foreground/10">
                <p className="text-xs uppercase tracking-widest text-hero-foreground/80">
                    from NZ ${villa.price}
                </p>
                {/* Arrow Icon that slides in */}
                <div className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 delay-200 text-hero-foreground">
                    <MoveRight className="w-5 h-5" />
                </div>
            </div>
        </div>
      </div>
      
      {/* Premium Border Effect on Hover */}
      <div className="absolute inset-0 border border-hero-foreground/0 group-hover:border-hero-foreground/10 transition-colors duration-500 pointer-events-none" />
    </Link>
  );
}
