import { useGsapHeadingReveal } from "@/hooks/use-gsap-reveal";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  backgroundImage?: string;
  className?: string;
}

export function PageHeader({ title, subtitle, backgroundImage, className }: PageHeaderProps) {
  const headingRef = useGsapHeadingReveal();

  return (
    <div className={cn("relative h-[60vh] w-full overflow-hidden flex items-center justify-center text-center", className)}>
      {/* Background with Parallax-like fixed position if desired, or just cover */}
      <img 
        src={backgroundImage || '/attached_assets/image_1764238357417.webp'}
        alt=""
        className="absolute inset-0 w-full h-full object-cover block"
        loading="eager"
        decoding="async"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 bg-black/40" />
      
      <div className="relative z-10 container px-4">
        {subtitle && (
          <span className="block text-hero-foreground/90 uppercase tracking-[0.3em] text-sm md:text-base font-medium mb-6 animate-fade-in-up">
            {subtitle}
          </span>
        )}
        <h1 
          ref={headingRef}
          className="text-5xl md:text-7xl font-serif text-hero-foreground font-medium leading-tight"
        >
          {title}
        </h1>
      </div>
    </div>
  );
}
