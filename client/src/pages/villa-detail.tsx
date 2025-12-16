import { PageHeader } from "@/components/common/page-header";
import { Section } from "@/components/layout/system/Section";
import { Container } from "@/components/layout/system/Container";
import { useRoute, Link } from "wouter";
import villasData from "@/cms/villas.json";
import promotionsData from "@/cms/promotions.json";
import { Button } from "@/components/ui/button";
import { BookingForm } from "@/components/booking/booking-form";
import { Grid } from "@/components/layout/system/Grid";
import { 
  BedDouble, 
  Users, 
  Maximize, 
  Wifi, 
  Coffee, 
  Tv, 
  Utensils, 
  Waves, 
  Trees,
  ArrowRight,
  Star,
  Check,
  Play
} from "lucide-react";
import { Testimonials } from "@/components/home/Testimonials";
import { useState, useRef } from "react";
import { Lightbox } from "@/components/common/lightbox";
import { motion, AnimatePresence } from "framer-motion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { StaggerButton } from "@/components/ui/stagger-button";

export default function VillaDetail() {
  const [match, params] = useRoute("/villas/:slug");
  const slug = params?.slug;
  const villa = villasData.find(v => v.slug === slug);
  const otherVillas = villasData.filter(v => v.slug !== slug).slice(0, 3);
  
  // Lightbox State
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  
  // Video Section Ref
  const videoSectionRef = useRef<HTMLDivElement>(null);
  
  // YouTube video mapping for villas
  const villaVideos: Record<string, { youtubeId: string; description: string }> = {
    "beachfront-platinum-villa": {
      youtubeId: "InMkbXJv2BI",
      description: "Experience the unmatched luxury of our Beachfront Platinum Villa. Take a virtual tour and discover the exceptional spaces that await you."
    },
    "rumours-beachside-villa-five": {
      youtubeId: "Ki9nvOHQfUY",
      description: "Take an immersive tour of our Beachside Villa Five. Experience the stunning interiors, private pool, and breathtaking ocean views that await you."
    },
    "rumours-beachside-villa-one": {
      youtubeId: "m_zD70Y6v9o",
      description: "Discover the charm of our Beachside Villa One. Experience the perfect blend of comfort and tropical elegance in this virtual tour."
    },
    "rumours-beachfront-villa": {
      youtubeId: "mG5TkiufL8M",
      description: "Explore our stunning Beachfront Villa. Take a virtual tour and experience the breathtaking oceanfront views and luxurious amenities."
    }
  };
  
  const currentVillaVideo = slug ? villaVideos[slug] : null;
  const hasVideo = !!currentVillaVideo;
  
  // YouTube video state
  const [youtubePlaying, setYoutubePlaying] = useState(false);

  if (!villa) return <div>Villa not found</div>;
  
  // Ensure we have a gallery array
  const galleryImages = villa.gallery && villa.gallery.length > 0 
      ? villa.gallery 
      : [villa.thumbnail];

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  // Helper to map string features to icons (simplified mapping)
  const getIcon = (text: string) => {
    const lower = text.toLowerCase();
    if (lower.includes("bed")) return <BedDouble className="w-4 h-4" />;
    if (lower.includes("wifi")) return <Wifi className="w-4 h-4" />;
    if (lower.includes("coffee")) return <Coffee className="w-4 h-4" />;
    if (lower.includes("tv") || lower.includes("theatre")) return <Tv className="w-4 h-4" />;
    if (lower.includes("kitchen")) return <Utensils className="w-4 h-4" />;
    if (lower.includes("pool") || lower.includes("spa")) return <Waves className="w-4 h-4" />;
    if (lower.includes("garden")) return <Trees className="w-4 h-4" />;
    return <Check className="w-4 h-4" />;
  };

  return (
    <div className="page-wrapper bg-background !overflow-visible">
      {/* Lightbox Component */}
      <Lightbox 
        open={lightboxOpen} 
        onOpenChange={setLightboxOpen} 
        images={galleryImages} 
        initialIndex={lightboxIndex} 
      />
      {/* Header / Gallery Section (Airbnb Style) - Full height hero */}
      <div className="hidden md:grid grid-cols-4 grid-rows-2 gap-2 h-[70vh] min-h-[500px]">
         <div 
            className="col-span-2 row-span-2 relative overflow-hidden rounded-l-xl group cursor-pointer"
            onClick={() => openLightbox(0)}
         >
            <img src={galleryImages[0]} alt={villa.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
         </div>
         <div 
            className="relative overflow-hidden group cursor-pointer"
            onClick={() => openLightbox(1)}
         >
            <img src={galleryImages[1] || galleryImages[0]} alt="Detail 1" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
         </div>
         <div 
            className="relative overflow-hidden rounded-tr-xl group cursor-pointer"
            onClick={() => openLightbox(2)}
         >
            <img src={galleryImages[2] || galleryImages[0]} alt="Detail 2" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
         </div>
         <div 
            className="relative overflow-hidden group cursor-pointer"
            onClick={() => openLightbox(3)}
         >
            <img src={galleryImages[3] || galleryImages[0]} alt="Detail 3" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
         </div>
         <div 
            className="relative overflow-hidden rounded-br-xl group cursor-pointer"
            onClick={() => openLightbox(4)}
         >
            <img src={galleryImages[4] || galleryImages[0]} alt="Detail 4" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <Button variant="outline" className="absolute bottom-4 right-4 text-xs z-10 pointer-events-none bg-white hover:bg-white">View All Photos</Button>
         </div>
      </div>
      {/* Mobile Hero */}
      <div 
        className="md:hidden h-[50vh] relative w-full overflow-hidden"
        onClick={() => openLightbox(0)}
      >
         <img src={villa.thumbnail} alt={villa.name} className="w-full h-full object-cover" />
         <div className="absolute bottom-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-xs">
            {galleryImages.length} Photos
         </div>
      </div>
      <Section spacing="large" className="pt-[75px] pb-[75px] lg:pt-32 lg:pb-32">
        <Container size="large">
           <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
             {/* Main Content */}
             <div className="lg:col-span-8 space-y-16">
                
                {/* Title & Quick Stats */}
                <div className="border-b border-border pb-8">
                  <h1 className="heading-style-h2 mb-6">{villa.name}</h1>
                  
                  <div className="flex flex-wrap gap-6 text-muted-foreground">
                    <div className="flex items-center gap-2">
                        <BedDouble className="w-5 h-5 text-primary" />
                        <span>King Suites</span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h3 className="heading-style-h3 mb-6">About this Villa</h3>
                  <p className="text-style-body text-muted-foreground font-light leading-relaxed whitespace-pre-line">
                    {villa.description}
                  </p>
                </div>

                {/* Features Lists with Premium Icons */}
                <div className="grid md:grid-cols-2 gap-12">
                    {/* Interior */}
                    <div>
                        {/* Smaller single line heading */}
                        <h3 className="text-lg font-serif font-medium mb-6 flex items-center gap-3 border-b border-primary/10 pb-2">
                            <Star className="w-4 h-4 text-primary" />
                            Interior Features
                        </h3>
                        <ul className="space-y-3">
                            {villa.features?.interior?.map((item: string, i: number) => (
                                <li key={i} className="flex items-start gap-3 text-muted-foreground font-light text-sm">
                                    <span className="mt-1 text-primary/60 shrink-0">{getIcon(item)}</span>
                                    <span className="flex-1">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Exterior */}
                    <div>
                        {/* Smaller single line heading */}
                        <h3 className="text-lg font-serif font-medium mb-6 flex items-center gap-3 border-b border-primary/10 pb-2">
                            <Waves className="w-4 h-4 text-primary" />
                            Exterior Features
                        </h3>
                        <ul className="space-y-3">
                            {villa.features?.exterior?.map((item: string, i: number) => (
                                <li key={i} className="flex items-start gap-3 text-muted-foreground font-light text-sm">
                                    <span className="mt-1 text-primary/60 shrink-0">{getIcon(item)}</span>
                                    <span className="flex-1">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Inclusions Box - Tidy Layout */}
                <div className="bg-[#F5F2ED] p-8 rounded-sm border-l-4 border-primary">
                    <h3 className="text-lg font-serif font-medium mb-6">Complimentary Inclusions</h3>
                    <div className="grid md:grid-cols-2 gap-x-8 gap-y-3">
                        {villa.features?.inclusions?.map((item: string, i: number) => (
                             <div key={i} className="flex items-center gap-3">
                                <div className="w-1.5 h-1.5 bg-primary rounded-full shrink-0" />
                                <span className="text-muted-foreground font-light text-sm">{item}</span>
                             </div>
                        ))}
                    </div>
                </div>

             </div>

             {/* Sidebar */}
             <div className="lg:col-span-4">
               <div className="bg-white p-8 border border-primary/20 shadow-lg sticky top-[20vh] rounded-sm">
                  <div className="mb-8 pb-8 border-b border-primary/10">
                    <p className="text-xs text-muted-foreground uppercase tracking-[0.2em] mb-3 font-medium">Starting from</p>
                    <div className="flex items-baseline gap-1 mb-4">
                        <span className="text-2xl font-serif text-deep-teal font-medium">${villa.price}</span>
                        <span className="text-xs text-muted-foreground/80 font-light">/ night</span>
                    </div>
                    <div className="flex flex-col gap-2 pl-4 border-l-2 border-primary/30">
                        <p className="text-xs text-muted-foreground italic">
                            NZ Dollar /night for two people
                        </p>
                        <p className="text-xs text-muted-foreground italic">
                            $150/night per extra guest
                        </p>
                    </div>
                  </div>
                  
                  {/* Cleaned up Booking Area */}
                  <div className="space-y-6">
                      <div className="flex items-center justify-center gap-2 text-[10px] text-primary uppercase tracking-[0.2em] font-semibold">
                          <Check className="w-3 h-3" /> Best Rate Guarantee
                      </div>
                      <StaggerButton 
                        text="Check Availability" 
                        href="https://bookings.asiatravel.com/booking?hotelId=8168"
                        variant="dark"
                        className="w-full justify-center"
                        target="_blank"
                      />
                  </div>
               </div>
             </div>
           </div>
        </Container>
      </Section>
      {/* Discover This Room - Video Section */}
      {hasVideo && currentVillaVideo && (
        <div ref={videoSectionRef}>
          <Section className="bg-background pt-[65px] pb-[65px] lg:pt-32 lg:pb-32">
            {/* Header Content - Centered */}
            <Container size="medium" className="text-center mb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="text-primary uppercase tracking-[0.3em] text-xs font-medium mb-6 block">Virtual Tour</span>
                <h2 className="heading-style-h2 text-foreground mb-6 text-[32px]">
                  Discover This Room
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl mx-auto">
                  {currentVillaVideo.description}
                </p>
              </motion.div>
            </Container>
            
            {/* Video Section - Full Width */}
            <Container size="large">
              <motion.div 
                className="relative aspect-video w-full overflow-hidden rounded-lg"
              >
                {/* YouTube Embed or Poster with Play Button */}
                {!youtubePlaying ? (
                  <>
                    {/* Poster Image */}
                    <img 
                      src={villa.thumbnail}
                      alt={`${villa.name} Video`}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-black/30" />
                    
                    {/* Center Play Button */}
                    <motion.button
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      onClick={() => setYoutubePlaying(true)}
                      className="absolute inset-0 flex items-center justify-center cursor-pointer"
                      data-testid="button-play-youtube"
                    >
                      <div className="relative">
                        <motion.div
                          className="absolute inset-0 rounded-full bg-white/20"
                          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        />
                        <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-all duration-300 hover:scale-110">
                          <Play className="w-7 h-7 md:w-8 md:h-8 text-deep-teal ml-1 fill-deep-teal" />
                        </div>
                      </div>
                    </motion.button>
                    
                    {/* Label */}
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center pointer-events-none">
                      <span className="text-white/80 uppercase tracking-[0.3em] text-xs font-medium">
                        Watch the Tour
                      </span>
                    </div>
                  </>
                ) : (
                  /* YouTube iFrame */
                  (<iframe
                    className="absolute inset-0 w-full h-full"
                    src={`https://www.youtube.com/embed/${currentVillaVideo.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                    title={`${villa.name} Tour`}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />)
                )}
              </motion.div>
              
              {/* Check Availability Button */}
              <div className="flex justify-center mt-12">
                <StaggerButton 
                  text="Check Availability" 
                  href="https://bookings.asiatravel.com/booking?hotelId=8168"
                  variant="dark"
                  target="_blank"
                />
              </div>
            </Container>
          </Section>
        </div>
      )}
      {/* Testimonials Section */}
      <Testimonials />
      {/* Other Villas Slider */}
      <Section spacing="large" className="bg-background border-t border-border">
        <Container size="large">
            <div className="mb-12">
                <h2 className="text-2xl md:text-3xl font-serif font-medium">You May Also Like</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {otherVillas.map(other => (
                    <Link key={other.id} href={`/villas/${other.slug}`} className="group block">
                        <div className="aspect-[4/3] overflow-hidden mb-4 rounded-sm relative">
                            <img src={other.thumbnail} alt={other.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        </div>
                        <h3 className="text-xl font-serif font-medium mb-2 group-hover:text-primary transition-colors truncate w-full">{other.name}</h3>
                    </Link>
                ))}
            </div>
            <div className="flex justify-center mt-12">
                <StaggerButton 
                  text="View All Villas" 
                  href="/rumours-villas"
                  variant="dark"
                />
            </div>
        </Container>
      </Section>
      {/* Special Promotions Carousel */}
      <Section spacing="large" className="bg-surface-alt">
         <Container size="large">
            <div className="text-center mb-12">
              <span className="text-xs uppercase tracking-widest text-primary mb-4 block font-medium">Exclusive Offers</span>
              <h2 className="heading-style-h2 text-foreground mb-4">Special Promotions</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                  Discover our exclusive packages designed for romance, celebration, and relaxation.
              </p>
            </div>
            
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent className="-ml-4">
                {promotionsData.map((promo) => (
                  <CarouselItem key={promo.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                    <Link href={`/promotions/${promo.category}/${promo.slug}`}>
                      <div className="flex flex-col group h-full cursor-pointer">
                        <div className="relative aspect-video overflow-hidden rounded-lg">
                          <img 
                            src={promo.image} 
                            alt={promo.title} 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                          />
                          <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                            <span className="text-white font-serif text-lg tracking-wider">View Details</span>
                          </div>
                        </div>
                        <div className="pt-5 flex flex-col flex-grow text-left">
                          <h3 className="text-xl font-serif mb-2 text-foreground group-hover:text-primary transition-colors">
                            {promo.title}
                          </h3>
                          <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">
                            {promo.short_description}
                          </p>
                        </div>
                      </div>
                    </Link>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="flex justify-center gap-2 mt-8">
                <CarouselPrevious className="static translate-y-0" />
                <CarouselNext className="static translate-y-0" />
              </div>
            </Carousel>
            
            {/* View All Offers Button */}
            <div className="flex justify-center mt-12">
              <StaggerButton 
                text="View All Offers" 
                href="/promotions" 
                variant="dark"
              />
            </div>
         </Container>
      </Section>
    </div>
  );
}
