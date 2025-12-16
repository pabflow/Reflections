import { motion } from "framer-motion";
import { Container } from "@/components/layout/system/Container";
import { Section } from "@/components/layout/system/Section";
import { StaggerButton } from "@/components/ui/stagger-button";
import { GalleryMarquee } from "@/components/common/GalleryMarquee";
import { useWordsRotateIn, useLinesFadeIn, useMaskRollOut } from "@/hooks/use-gsap-animations";

export default function Dining() {
  const heroTitleRef = useWordsRotateIn();
  const breakfastHeadingRef = useWordsRotateIn();
  const breakfastTextRef = useLinesFadeIn();
  const breakfastImageRef = useMaskRollOut();
  const localHeadingRef = useWordsRotateIn();
  const localTextRef = useLinesFadeIn();
  const localImageRef = useMaskRollOut();
  const platterHeadingRef = useWordsRotateIn();
  const platterTextRef = useLinesFadeIn();
  const platterImageRef = useMaskRollOut();
  const ctaHeadingRef = useWordsRotateIn();

  return (
    <>
      {/* Hero Section */}
      <div className="relative h-[70vh] w-full overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/attached_assets/dining/dining.jpg')" }}
        >
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        <div className="relative h-full container-large padding-global flex flex-col justify-center items-center text-center z-10 pt-20">
          <div>
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-xs uppercase tracking-widest text-white/80 mb-4 block"
            >
              Experience
            </motion.span>
            <h1 ref={heroTitleRef} className="heading-style-h1 text-white mb-6">Dining</h1>
            <motion.div 
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
              className="w-24 h-1 bg-white/30 mx-auto origin-left" 
            />
          </div>
        </div>
      </div>

      <Section className="bg-background">
        <Container size="large">
          <div className="space-y-24 md:space-y-32">
            
            {/* Breakfast Section */}
            <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
              <div className="order-2 md:order-1">
                <div ref={breakfastImageRef} className="aspect-[4/3] overflow-hidden rounded-sm relative">
                   <img 
                    src="/attached_assets/dining-breakfast.jpg" 
                    alt="Daily Continental Breakfast" 
                    className="w-full h-full object-cover scale-110"
                  />
                </div>
              </div>
              
              <div className="order-1 md:order-2 space-y-6">
                <h2 ref={breakfastHeadingRef} className="heading-style-h2 text-deep-teal">Daily Continental Breakfast</h2>
                <div className="w-16 h-[1px] bg-sand mb-6" />
                <p ref={breakfastTextRef} className="text-style-body text-muted-foreground font-light text-lg">
                  Rumours Luxury Villas provide daily continental breakfast for guests. Our breakfast platter is delivered to your villa each morning or the day before if you have an early tour planned. Please advise in advance if you have any special dietary requirements.
                </p>
              </div>
            </div>

            {/* Restaurants Section */}
            <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
              <div className="space-y-6">
                <h2 ref={localHeadingRef} className="heading-style-h2 text-deep-teal">Local Dining</h2>
                <div className="w-16 h-[1px] bg-sand mb-6" />
                <p ref={localTextRef} className="text-style-body text-muted-foreground font-light text-lg">
                  Rumours does not have an on-site restaurant, but there are many wonderful restaurants close by and around the island that we would be happy to recommend and book for you. Please email us if you require any assistance prior to your stay.
                </p>
              </div>

              <div ref={localImageRef} className="aspect-[4/3] overflow-hidden rounded-sm relative">
                 <img 
                  src="/attached_assets/dining-hero.jpg" 
                  alt="Local Dining" 
                  className="w-full h-full object-cover scale-110"
                />
              </div>
            </div>

            {/* Platters Section */}
            <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
              <div className="order-2 md:order-1">
                <div ref={platterImageRef} className="aspect-[4/3] overflow-hidden rounded-sm relative">
                   <img 
                    src="/attached_assets/dining-platter.jpg" 
                    alt="Island Platter" 
                    className="w-full h-full object-cover scale-110"
                  />
                </div>
              </div>
              
              <div className="order-1 md:order-2 space-y-6">
                <h2 ref={platterHeadingRef} className="heading-style-h2 text-deep-teal">In-Villa Platters</h2>
                <div className="w-16 h-[1px] bg-sand mb-6" />
                <p ref={platterTextRef} className="text-style-body text-muted-foreground font-light text-lg">
                  A popular choice with our guests is a delivered "Island Platter", the most popular one being the "Grazing Platter" and these are well priced for the amount of food the platter presents with. We can order these for our guests with 24 hours notice.
                </p>
              </div>
            </div>

          </div>
        </Container>
      </Section>

      {/* CTA Section */}
      <Section className="bg-[#F5F2ED] py-20">
        <Container className="flex flex-col items-center justify-center text-center">
          <h2 ref={ctaHeadingRef} className="heading-style-h2 text-deep-teal mb-8">Have specific dietary requirements?</h2>
          <StaggerButton
            text="Call us for dietary assistance"
            href="tel:+68222551"
            className="w-auto px-8 py-4"
          />
        </Container>
      </Section>

      <GalleryMarquee />
    </>
  );
}
