import { PageHeader } from "@/components/common/page-header";
import { Section } from "@/components/layout/system/Section";
import { Container } from "@/components/layout/system/Container";
import { Grid } from "@/components/layout/system/Grid";
import promotionsData from "@/cms/promotions.json";
import { StaggerButton } from "@/components/ui/stagger-button";
import { Link } from "wouter";

function PromotionCard({ promo }: { promo: any }) {
  return (
    <div className="flex flex-col group h-full">
      <div className="relative aspect-video overflow-hidden">
        <img 
          src={promo.image} 
          alt={promo.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <span className="text-white font-serif text-xl tracking-wider">View Details</span>
        </div>
      </div>
      <div className="pt-6 flex flex-col flex-grow text-left">
        <h3 className="text-xl font-serif mb-2 text-deep-teal group-hover:text-primary transition-colors">
          {promo.title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed">
          {promo.short_description}
        </p>
      </div>
    </div>
  );
}

export default function Promotions() {
  const packages = promotionsData.filter(p => p.category === "packages");
  const occasions = promotionsData.filter(p => p.category === "special-occasions");

  return (
    <div className="bg-background">
      <PageHeader 
        title="Promotions" 
        subtitle="Exclusive Offers"
        backgroundImage="/attached_assets/villas-hero.jpg"
      />
      
      {/* All Promotions */}
      <Section className="pt-24 pb-10">
        <Container>
          <div className="mb-12 border-b border-black/10 pb-6">
             <h2 className="text-lg uppercase tracking-widest text-deep-teal font-medium">All Promotions</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((promo) => (
              <Link key={promo.id} href={`/promotions/${promo.category}/${promo.slug}`}>
                <div className="cursor-pointer h-full">
                   <PromotionCard promo={promo} />
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* Special Occasions */}
      <Section className="pt-[80px] pb-[80px]">
        <Container>
          <div className="mb-12 border-b border-black/10 pb-6">
             <h2 className="text-lg uppercase tracking-widest text-deep-teal font-medium">Special Occasions & Packages</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {occasions.map((promo) => (
              <Link key={promo.id} href={`/promotions/${promo.category}/${promo.slug}`}>
                 <div className="cursor-pointer h-full">
                   <PromotionCard promo={promo} />
                 </div>
              </Link>
            ))}
          </div>

          {/* Sister Property Promotion */}
          <div className="mt-16 text-center py-12 px-8 bg-warm-sand/30 border border-warm-sand">
            <h3 className="text-2xl font-serif text-deep-teal mb-4">Want to see more packages?</h3>
            <p className="text-muted-foreground mb-6">Visit Rumours Luxury Villas for additional exclusive offers and experiences.</p>
            <a 
              href="https://rumours-rarotonga.com" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <StaggerButton variant="outline" className="border-deep-teal text-deep-teal hover:bg-deep-teal hover:text-white">
                Visit Rumours Luxury Villas
              </StaggerButton>
            </a>
          </div>
        </Container>
      </Section>
    </div>
  );
}
