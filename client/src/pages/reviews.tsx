import { PageHeader } from "@/components/common/page-header";
import { Section } from "@/components/layout/system/Section";
import { Container } from "@/components/layout/system/Container";
import { Grid } from "@/components/layout/system/Grid";
import testimonialsData from "@/cms/testimonials.json";
import { Star, Quote } from "lucide-react";

export default function Reviews() {
  return (
    <div className="bg-background">
      <PageHeader 
        title="Guest Reviews" 
        subtitle="What People Say"
        backgroundImage="/attached_assets/stock_images/fine_dining_tropical_bfbba197.jpg"
      />
      
      <Section spacing="xl">
        <Container>
          <Grid cols={2} gap="lg">
            {testimonialsData.map((review) => (
              <div key={review.id} className="bg-card p-10 border border-border/50 relative">
                <Quote className="absolute top-8 right-8 text-primary/20 w-12 h-12" />
                <div className="flex gap-1 text-primary mb-6">
                   {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-xl font-serif italic text-foreground/80 mb-8 leading-relaxed">
                  "{review.text}"
                </p>
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 rounded-full overflow-hidden">
                     <img src={review.image || "/attached_assets/stock_images/luxury_villa_exterio_d2d13d28.jpg"} alt={review.name} className="w-full h-full object-cover" />
                   </div>
                   <div>
                     <h4 className="font-medium text-foreground">{review.name}</h4>
                     <p className="text-sm text-muted-foreground uppercase tracking-wider text-xs">{review.role} • {review.location}</p>
                   </div>
                </div>
              </div>
            ))}
          </Grid>
        </Container>
      </Section>
    </div>
  );
}
