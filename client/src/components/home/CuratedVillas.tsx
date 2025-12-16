import { Container } from "@/components/layout/system/Container";
import { Section } from "@/components/layout/system/Section";
import { Link } from "wouter";
import { MoveRight } from "lucide-react";
import villasData from "@/cms/villas.json";
import { useWordsRotateIn, useMaskRollOut } from "@/hooks/use-gsap-animations";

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
            <p className="text-style-body text-hero-foreground/60 font-light text-sm">
              Step into a private retreat designed for absolute relaxation. Each villa blends luxury architecture with private pools, open-air spaces, and direct beach access—offering the perfect balance of privacy, romance, and world-class comfort.
            </p>
          </div>
        </div>

        {/* Two Cards Side by Side */}
        <div className="villas_grid grid grid-cols-1 md:grid-cols-2 gap-6">
          {villasData.slice(0, 1).map((villa) => (
            <VillaCard key={villa.id} villa={villa} />
          ))}
          <SisterVillasCard />
        </div>
      </Container>
    </Section>
  );
}

function VillaCard({ villa }: { villa: any }) {
  const imageRef = useMaskRollOut();
  
  return (
    <Link href={`/villas/${villa.slug}`} className="villa_card group cursor-pointer block w-full min-h-[600px] relative overflow-hidden isolate">
      {/* Image Container - Full height background */}
      <div ref={imageRef} className="absolute inset-0 w-full h-full z-0">
        <img 
          src="/attached_assets/Villa/reflections-image-15.webp" 
          alt={villa.name} 
          className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
          loading="lazy"
          decoding="async"
          width={1920}
          height={800}
        />
        {/* Gradient Overlay - Stronger Opacity */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20 opacity-90 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      {/* Content Overlay - Always at bottom */}
      <div className="absolute bottom-0 left-0 right-0 z-10 p-6 md:p-8">
        <div>
            {/* Decorative Line */}
            <div className="w-12 h-[1px] bg-hero-foreground/50 mb-4 group-hover:w-20 transition-all duration-500" />
            
            <h3 className="heading-style-h4 text-hero-foreground mb-2 text-xl tracking-wide font-medium">
                {villa.name}
            </h3>
            
            <p className="text-sm text-hero-foreground/70 mb-4 font-light max-w-xl">
                {villa.short_description}
            </p>

            <div className="flex items-center justify-between pt-4 border-t border-hero-foreground/10">
                <p className="text-xs uppercase tracking-widest text-hero-foreground/80">
                    from NZ ${villa.price}
                </p>
                <div className="text-hero-foreground">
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

function SisterVillasCard() {
  return (
    <a 
      href="https://www.rumours-rarotonga.com" 
      target="_blank" 
      rel="noopener noreferrer"
      className="group cursor-pointer block w-full min-h-[600px] relative overflow-hidden isolate bg-[#3D4A3A] border border-hero-foreground/10"
    >
      {/* Background Pattern/Texture */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />
      </div>
      {/* Content - Centered */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center p-6 md:p-8 text-center">
        <div className="max-w-md">
          {/* Decorative Line */}
          <div className="w-16 h-[1px] bg-hero-foreground/30 mx-auto mb-8" />
          
          <h3 className="heading-style-h4 text-hero-foreground mb-6 text-xl tracking-wide font-medium">
            Want to see more?
          </h3>
          
          <p className="text-sm text-hero-foreground/60 mb-8 font-light">Discover our collection of luxury villas at Rumours Luxury Villas</p>

          <span className="btn-animate-chars inline-block">
            <span className="btn-animate-chars__bg bg-white"></span>
            <span className="btn-animate-chars__text text-deep-teal" data-button-animate-chars="">
              {"See More".split('').map((char, index) => (
                <span 
                  key={index} 
                  style={{ 
                    transitionDelay: `${index * 0.02}s`,
                    whiteSpace: char === ' ' ? 'pre' : 'normal'
                  }}
                >
                  {char}
                </span>
              ))}
            </span>
          </span>
        </div>
      </div>
    </a>
  );
}
