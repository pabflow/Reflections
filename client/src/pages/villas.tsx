import { PageHeader } from "@/components/common/page-header";
import { StaggerButton } from "@/components/ui/stagger-button";
import { Section } from "@/components/layout/system/Section";
import { Container } from "@/components/layout/system/Container";
import { Testimonials } from "@/components/home/Testimonials";
import villasData from "@/cms/villas.json";
import { useMaskRollOut, useWordsRotateIn, useLinesFadeIn } from "@/hooks/use-gsap-animations";

interface VillasPageProps {
  category?: string;
}

function VillaItem({ villa, index }: { villa: any, index: number }) {
  const imageRef = useMaskRollOut();
  const headingRef = useWordsRotateIn();
  const textRef = useLinesFadeIn();

  return (
    <div className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-24 items-center mb-32 lg:mb-48 last:mb-0`}>
      <div className="w-full lg:w-1/2">
        <div ref={imageRef} className="relative aspect-[4/3] overflow-hidden group rounded-sm">
          <img 
            src={villa.thumbnail} 
            alt={villa.name} 
            className="w-full h-full object-cover scale-110 transition-transform duration-1000 ease-out group-hover:scale-125"
          />
        </div>
      </div>
      
      <div className="w-full lg:w-1/2 space-y-8">
        <div className="space-y-4">
          <span className="text-primary uppercase tracking-[0.2em] text-xs font-medium block">
            {villa.size} • {villa.guests} Guests
          </span>
          <h2 ref={headingRef} className="heading-style-h2 text-deep-teal">
            {villa.name}
          </h2>
          <div className="w-16 h-[1px] bg-deep-teal/20" />
        </div>
        
        <p ref={textRef} className="text-style-body text-muted-foreground leading-relaxed">
          {villa.description}
        </p>
        
        <div className="pt-6">
          <StaggerButton 
            text="View More Details" 
            href={`/villas/${villa.slug}`}
            variant="dark"
            className="px-8 py-4 text-sm"
          />
        </div>
      </div>
    </div>
  );
}

export default function Villas({ category }: VillasPageProps) {
  const filteredVillas = category 
    ? villasData.filter(v => v.category === category)
    : villasData;

  const title = category === "Reflections" ? "Reflections Villas" : "Rumours Villas";

  return (
    <div className="bg-background">
      <PageHeader 
        title={title}
        subtitle="Luxury Accommodation"
        backgroundImage="/attached_assets/villas-hero.jpg"
      />
      
      <Section className="py-32 lg:py-40">
        <Container>
          {filteredVillas.map((villa, index) => (
            <VillaItem key={villa.id} villa={villa} index={index} />
          ))}
        </Container>
      </Section>
      
      <Testimonials />
    </div>
  );
}
