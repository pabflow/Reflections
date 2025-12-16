import { MapPin, Phone } from "lucide-react";
import { Section } from "@/components/layout/system/Section";
import { Container } from "@/components/layout/system/Container";
import { Grid } from "@/components/layout/system/Grid";
import { motion } from "framer-motion";
import { useWordsRotateIn } from "@/hooks/use-gsap-animations";

export default function Contact() {
  const heroTitleRef = useWordsRotateIn();
  const contactHeadingRef = useWordsRotateIn();

  return (
    <>
      {/* Hero Section */}
      <div className="relative h-[50vh] min-h-[400px] w-full overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/attached_assets/Aerial-View-Island-Ocean_1764309249134.jpg')" }}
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
              Get in Touch
            </motion.span>
            <h1 ref={heroTitleRef} className="heading-style-h1 text-white mb-6">Contact Us</h1>
            <motion.div 
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
              className="w-24 h-1 bg-white/30 mx-auto origin-left" 
            />
          </div>
        </div>
      </div>

      <Section className="bg-background py-24">
        <Container>
          <Grid cols={12} gap="lg" className="items-start">
            
            {/* Contact Info */}
            <div className="col-span-12 md:col-span-4 space-y-12 order-1">
              <div>
                <h2 ref={contactHeadingRef} className="heading-style-h2 text-deep-teal mb-8">Get in Touch</h2>
                
                <div className="space-y-10">
                  {/* Reception */}
                  <div className="flex items-start gap-4 group">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-medium uppercase tracking-widest text-deep-teal mb-2">Reception</h4>
                      <a href="tel:+68222551" className="text-lg text-muted-foreground hover:text-primary transition-colors font-light">
                        +682 22551
                      </a>
                    </div>
                  </div>

                  {/* Villa Reservations */}
                  <div className="flex items-start gap-4 group">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-medium uppercase tracking-widest text-deep-teal mb-2">Villa Reservations</h4>
                      <div className="flex flex-col gap-1">
                        <a href="tel:+61404253520" className="text-lg text-muted-foreground hover:text-primary transition-colors font-light">
                          +61 404 253 520
                        </a>
                        <a href="mailto:info@reflectionsonrarotonga.com" className="text-base text-muted-foreground hover:text-primary transition-colors font-light mt-1">
                          info@reflectionsonrarotonga.com
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Waterfall Spa */}
                  <div className="flex items-start gap-4 group">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                       <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-medium uppercase tracking-widest text-deep-teal mb-2">Waterfall Spa</h4>
                      <div className="flex flex-col gap-1">
                        <a href="tel:+68258645" className="text-lg text-muted-foreground hover:text-primary transition-colors font-light">
                          +682 58645
                        </a>
                        <a href="mailto:spa@reflectionsonrarotonga.com" className="text-base text-muted-foreground hover:text-primary transition-colors font-light mt-1">
                          spa@reflectionsonrarotonga.com
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-start gap-4 group">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-medium uppercase tracking-widest text-deep-teal mb-2">Location</h4>
                      <p className="text-muted-foreground font-light leading-relaxed">
                        Main Road<br/>
                        Muri Rarotonga<br/>
                        Cook Islands
                      </p>
                      <a 
                        href="https://www.google.com/maps/search/?api=1&query=Rumours+Luxury+Villas+%26+Spa,+Rarotonga" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-xs uppercase tracking-widest text-primary hover:text-deep-teal mt-4 inline-block border-b border-primary/30 pb-1"
                      >
                        Get Directions
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Section */}
            <div className="col-span-12 md:col-span-8 h-full min-h-[400px] md:min-h-[600px] relative rounded-sm overflow-hidden bg-deep-teal/5 order-2 w-full max-w-full">
              {/* Subtle overlay to tint map to brand colors without ruining readability */}
              <div className="absolute inset-0 w-full h-full bg-deep-teal/20 z-10 mix-blend-multiply pointer-events-none" />
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3718.1325786787656!2d-159.73577699999998!3d-21.266219!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7157d476bb72409d%3A0x142346db214479ff!2sRumours%20Luxury%20Villas!5e0!3m2!1sen!2sid!4v1764331708852!5m2!1sen!2sid" 
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: 'grayscale(100%) contrast(1.1)' }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
                title="Map showing Rumours Luxury Villas location in Muri, Rarotonga"
              ></iframe>
            </div>
          </Grid>
        </Container>
      </Section>
    </>
  );
}
