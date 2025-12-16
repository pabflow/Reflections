import { Hero } from "@/components/home/Hero";
import { About } from "@/components/home/About";
import { Awards } from "@/components/home/Awards";
import { CuratedVillas } from "@/components/home/CuratedVillas";
import { PromotionsSlider } from "@/components/home/PromotionsSlider";
import { Amenities } from "@/components/home/Amenities";
import { Testimonials } from "@/components/home/Testimonials";
import { GalleryMarquee } from "@/components/common/GalleryMarquee";

export default function Home() {
  return (
    <>
      <Hero />
      
      {/* About Section with Stats */}
      <About />

      {/* Promotions Slider */}
      <PromotionsSlider />

      {/* Awards Section */}
      <Awards />

      {/* Curated Rooms / Villas Carousel Style */}
      <CuratedVillas />

      {/* Amenities Section */}
      <Amenities />

      {/* Testimonials */}
      <Testimonials />

      {/* Gallery Marquee */}
      <GalleryMarquee />
    </>
  );
}
