import { useState } from "react";
import { PageHeader } from "@/components/common/page-header";
import { Section } from "@/components/layout/system/Section";
import { Container } from "@/components/layout/system/Container";
import { useRoute, Link } from "wouter";
import promotionsData from "@/cms/promotions.json";
import { StaggerButton } from "@/components/ui/stagger-button";
import { Mail, ExternalLink, ArrowRight, Check, Copy } from "lucide-react";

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

export default function PromotionDetail() {
  const [match, params] = useRoute("/promotions/:category/:slug");
  const [copied, setCopied] = useState(false);
  const slug = params?.slug;
  const promo = promotionsData.find(p => p.slug === slug);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Filter related promotions (same category, excluding current)
  const relatedPromotions = promotionsData
    .filter(p => p.category === promo?.category && p.slug !== promo?.slug)
    .slice(0, 3);

  if (!promo) return <div>Promotion not found</div>;

  return (
    <div className="bg-background">
      <PageHeader 
        title={promo.title}
        subtitle="Special Offer"
        backgroundImage={promo.image}
      />
      
      <Section className="py-24 md:py-32">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-8 space-y-8">
               <h2 className="text-2xl md:text-3xl font-serif text-deep-teal">{promo.title}</h2>
               <div className="prose prose-lg text-muted-foreground font-light leading-relaxed whitespace-pre-line max-w-none">
                 {promo.description.split('\n').map((line, i) => {
                   if (line.trim().startsWith('~')) {
                     return (
                       <div key={i} className="flex items-start gap-3 my-2">
                         <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 mt-1">
                           <Check className="w-3 h-3" />
                         </div>
                         <span>{line.replace('~', '').trim()}</span>
                       </div>
                     );
                   }
                   return <p key={i}>{line}</p>;
                 })}
               </div>
            </div>
            
            <div className="lg:col-span-4">
              <div className="bg-[#F5F2ED] p-8 rounded-sm border border-sand/20 sticky top-32">
                <h3 className="text-xl font-serif text-deep-teal mb-6">Interested in this offer?</h3>
                
                <div className="space-y-6">
                  {promo.booking_code && (
                    <div className="bg-white p-4 rounded border border-black/5">
                      <p className="text-xs uppercase tracking-widest text-primary mb-1">Quote Code</p>
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-medium text-deep-teal">"{promo.booking_code}"</p>
                        <button
                          onClick={() => copyToClipboard(promo.booking_code!)}
                          className="p-2 rounded hover:bg-black/5 transition-colors"
                          aria-label="Copy code to clipboard"
                          data-testid="button-copy-code"
                        >
                          {copied ? (
                            <Check className="w-4 h-4 text-green-600" />
                          ) : (
                            <Copy className="w-4 h-4 text-muted-foreground" />
                          )}
                        </button>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">Please quote this under 'special requests' when booking.</p>
                    </div>
                  )}

                  {promo.booking_link && (
                    <StaggerButton
                      text="Book Now"
                      href={promo.booking_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="dark"
                      className="w-full py-4 justify-center"
                    />
                  )}

                  {promo.email && (
                    <StaggerButton
                      text="Email Us"
                      href={`mailto:${promo.email}?subject=Inquiry: ${promo.title}`}
                      variant={promo.booking_link ? "light" : "dark"}
                      className="w-full py-4 justify-center"
                      icon={<Mail className="w-4 h-4" />}
                    />
                  )}
                  
                  <div className="text-center pt-4">
                    <p className="text-xs text-muted-foreground italic">
                      Terms and conditions apply. Subject to availability.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {relatedPromotions.length > 0 && (
        <Section className="py-24 bg-[#F5F2ED]">
          <Container>
            <div className="flex items-center justify-between mb-12 border-b border-black/10 pb-6">
               <h2 className="text-xl font-serif text-deep-teal">Explore More {promo.category === 'special-occasions' ? 'Occasions' : 'Offers'}</h2>
               <Link href="/promotions" className="flex items-center gap-2 text-sm uppercase tracking-widest text-primary hover:text-deep-teal transition-colors">
                 View All <ArrowRight className="w-4 h-4" />
               </Link>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {relatedPromotions.map((related) => (
                <Link key={related.id} href={`/promotions/${related.category}/${related.slug}`}>
                  <div className="cursor-pointer h-full">
                     <PromotionCard promo={related} />
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </Section>
      )}
    </div>
  );
}
