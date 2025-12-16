import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Section } from "@/components/layout/system/Section";
import { Container } from "@/components/layout/system/Container";
import promotionsData from "@/cms/promotions.json";
import { StaggerButton } from "@/components/ui/stagger-button";
import { Link } from "wouter";

function PromotionCard({ promo }: { promo: any }) {
  return (
    <Link href={`/promotions/${promo.category}/${promo.slug}`}>
      <div className="flex flex-col group h-full cursor-pointer">
        <div className="relative aspect-video overflow-hidden rounded-lg">
          <img 
            src={promo.image} 
            alt={promo.title} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
            decoding="async"
            width={600}
            height={338}
          />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <span className="text-hero-foreground font-serif text-xl tracking-wider">View Details</span>
          </div>
        </div>
        <div className="pt-6 flex flex-col flex-grow text-left">
          <h3 className="text-xl font-serif mb-2 text-foreground group-hover:text-primary transition-colors">
            {promo.title}
          </h3>
          <p className="text-foreground/70 text-sm leading-relaxed line-clamp-3">
            {promo.short_description}
          </p>
        </div>
      </div>
    </Link>
  );
}

export function PromotionsSlider() {
  // Filter and sort promotions: Special Occasions first (honeymoon etc), then Packages
  const specialOccasions = promotionsData.filter(p => p.category === "special-occasions");
  const packages = promotionsData.filter(p => p.category === "packages");
  
  // Combine them with special occasions first
  const sortedPromotions = [...specialOccasions, ...packages];

  return (
    <Section className="py-24 bg-surface-alt">
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-serif text-foreground">Promotions</h2>
            <p className="text-foreground/70 max-w-md font-light leading-relaxed">
              Discover our exclusive offers and special packages designed to make your stay unforgettable.
            </p>
          </div>
          <div className="hidden md:block">
            <StaggerButton 
              text="View All Packages" 
              href="/promotions" 
              variant="dark"
            />
          </div>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {sortedPromotions.map((promo) => (
              <CarouselItem key={promo.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <PromotionCard promo={promo} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-end gap-2 mt-8">
            <CarouselPrevious className="static translate-y-0" />
            <CarouselNext className="static translate-y-0" />
          </div>
        </Carousel>
        
        <div className="mt-8 md:hidden flex justify-center">
          <StaggerButton 
            text="View All Packages" 
            href="/promotions" 
            variant="dark"
          />
        </div>
      </Container>
    </Section>
  );
}
