import { useState, useMemo } from "react";
import { PageHeader } from "@/components/common/page-header";
import { Lightbox } from "@/components/common/lightbox";
import { Testimonials } from "@/components/home/Testimonials";
import { Section } from "@/components/layout/system/Section";
import { Container } from "@/components/layout/system/Container";
import { StaggerButton } from "@/components/ui/stagger-button";
import { cn } from "@/lib/utils";

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

const tabs = [
  { 
    id: "villas", 
    label: "Villas", 
    cta: "Explore All Villas",
    href: "/villas"
  },
  { 
    id: "spa", 
    label: "Spa", 
    cta: "Explore Spa",
    href: "/spa"
  },
  { 
    id: "dining", 
    label: "Dining", 
    cta: "Explore Dining",
    href: "/dining"
  },
  { 
    id: "rarotonga", 
    label: "About Rarotonga", 
    cta: "Explore Rarotonga",
    href: "/about-us"
  }
];

const villaImages = [
  "/attached_assets/beachfront-platinum/beachfront-villa-platinum1.jpg",
  "/attached_assets/beachfront-platinum/beachfront-villa-platinum2.jpg",
  "/attached_assets/beachfront-platinum/beachfront-villa-platinum3.jpg",
  "/attached_assets/beachfront-platinum/beachfront-villa-platinum4.jpg",
  "/attached_assets/beachfront-platinum/beachfront-villa-platinum5.jpg",
  "/attached_assets/beachfront-platinum/beachfront-villa-platinum6.jpg",
  "/attached_assets/beachfront-villa/beachfront-villa-4.jpg",
  "/attached_assets/beachfront-villa/beachfront-villa-5.jpg",
  "/attached_assets/beachfront-villa/beachfront-villa-6.jpg",
  "/attached_assets/beachfront-villa/beachfront-villa-7.jpg",
  "/attached_assets/beachfront-villa/beachfront-villa-9.jpg",
  "/attached_assets/beachside-villa-five/beachside-villa-five-1.jpg",
  "/attached_assets/beachside-villa-five/beachside-villa-five-2.jpg",
  "/attached_assets/beachside-villa-five/beachside-villa-five-3.jpg",
  "/attached_assets/beachside-villa-five/beachside-villa-five-4.jpg",
  "/attached_assets/beachside-villa-five/beachside-villa-five-5.jpg",
  "/attached_assets/beachside-villa-five/beachside-villa-five-6.jpg",
  "/attached_assets/beachside-villa-five/beachside-villa-five-7.jpg",
  "/attached_assets/beachside-villa-one/Beachside-Villa-one-2.jpg",
  "/attached_assets/beachside-villa-one/Beachside-Villa-one-3.jpg",
  "/attached_assets/beachside-villa-one/Beachside-Villa-one-4.jpg",
  "/attached_assets/beachside-villa-one/Beachside-Villa-one-5.jpg",
  "/attached_assets/beachside-villa-one/Beachside-Villa-one-7.jpg",
  "/attached_assets/beachside-villa-one/Beachside-Villa-one-8.jpg"
];

const spaImages = [
  "/attached_assets/spa/couples-massage-spa.jpg",
  "/attached_assets/spa/spa-treatment-woman-shower.jpg",
  "/attached_assets/spa/spa-waiting-room.jpg",
  "/attached_assets/spa/spa-woman-laying-down.jpg",
  "/attached_assets/spa/spa-woman-shower.jpg",
  "/attached_assets/spa/spa-woman-waterfall.jpg",
  "/attached_assets/spa/spa-woman-with-rocks.jpg"
];

const diningImages = [
  "/attached_assets/dining/dining.jpg",
  "/attached_assets/Dining_1764326227612.jpg",
  "/attached_assets/dining-breakfast.jpg",
  "/attached_assets/dining-hero.jpg",
  "/attached_assets/dining-platter.jpg",
  "/attached_assets/stock_images/fine_dining_tropical_bfbba197.jpg"
];

const rarotongaImages = [
  "/attached_assets/stock_images/rarotonga_beach_lago_4eff0d6c.jpg",
  "/attached_assets/stock_images/rarotonga_beach_lago_54841aef.jpg",
  "/attached_assets/Aerial-View-Island-Ocean_1764309249134.jpg"
];

const galleryData: Record<string, string[]> = {
  villas: villaImages,
  spa: spaImages,
  dining: diningImages,
  rarotonga: rarotongaImages
};

export default function Gallery() {
  const [activeTab, setActiveTab] = useState("villas");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const shuffledGallery = useMemo(() => ({
    villas: shuffleArray(villaImages),
    spa: shuffleArray(spaImages),
    dining: shuffleArray(diningImages),
    rarotonga: shuffleArray(rarotongaImages)
  }), []);

  const currentImages = shuffledGallery[activeTab as keyof typeof shuffledGallery] || [];
  const currentTab = tabs.find(t => t.id === activeTab);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="bg-background">
      <PageHeader 
        title="Gallery" 
        subtitle="Visual Journey"
        backgroundImage="/attached_assets/Aerial-View-Island-Ocean_1764309249134.jpg"
      />
      
      <Section spacing="large">
        <Container size="large">
          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-10 mb-12 border-b border-border">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                data-testid={`tab-${tab.id}`}
                className={cn(
                  "px-2 py-3 text-sm font-medium tracking-wide transition-all duration-300 relative",
                  activeTab === tab.id
                    ? "text-primary"
                    : "text-foreground/50 hover:text-foreground/80"
                )}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
                )}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {currentImages.map((src, i) => (
              <div 
                key={`${activeTab}-${i}`} 
                className="group relative aspect-square overflow-hidden cursor-pointer"
                onClick={() => openLightbox(i)}
                data-testid={`gallery-image-${activeTab}-${i}`}
              >
                <img 
                  src={src} 
                  alt={`${activeTab} image ${i + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                  <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm font-medium">
                    View
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          {currentTab && (
            <div className="flex justify-center mt-12">
              <StaggerButton
                text={currentTab.cta}
                href={currentTab.href}
                variant="dark"
                className="text-sm px-8 py-4"
                data-testid={`cta-${activeTab}`}
              />
            </div>
          )}
        </Container>
      </Section>

      {/* Testimonials Section */}
      <Testimonials />

      {/* Lightbox */}
      <Lightbox 
        images={currentImages}
        initialIndex={lightboxIndex}
        open={lightboxOpen}
        onOpenChange={setLightboxOpen}
      />
    </div>
  );
}
