import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue, useAnimationFrame, wrap } from "framer-motion";
import { cn } from "@/lib/utils";

const images = [
  "/attached_assets/beachfront-villa/beachfront-villa-1.jpeg",
  "/attached_assets/beachside-villa-five/beachside-villa-five-1.jpg", 
  "/attached_assets/beachfront-platinum-villa/beachfront-villa-platinum1.jpg",
  "/attached_assets/Rumours-Fullscreen-Room-Overlooking-Sea_1764323736695.jpg",
  "/attached_assets/dining-hero.jpg",
  "/attached_assets/spa_wellness_1764326227613.jpg",
  "/attached_assets/beachfront-villa/beachfront-villa-4.jpg",
  "/attached_assets/beachside-villa-one/Beachside-Villa-one-5.jpg"
];

export function GalleryMarquee() {
  return (
    <div className="w-full bg-background py-0 overflow-hidden">
      <div className="flex whitespace-nowrap">
        <MarqueeTrack />
        <MarqueeTrack />
      </div>
    </div>
  );
}

function MarqueeTrack() {
  return (
    <motion.div 
      className="flex shrink-0"
      initial={{ x: 0 }}
      animate={{ x: "-100%" }}
      transition={{ 
        duration: 150, 
        ease: "linear", 
        repeat: Infinity 
      }}
    >
      {images.map((src, index) => (
        <div 
          key={index} 
          className="relative w-[300px] h-[400px] md:w-[400px] md:h-[500px] shrink-0 overflow-hidden border-r border-white/10"
        >
          <img 
            src={src} 
            alt={`Gallery image ${index + 1}`} 
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
            loading="lazy"
            decoding="async"
            width={400}
            height={500}
          />
          <div className="absolute inset-0 bg-black/10 hover:bg-black/0 transition-colors duration-500" />
        </div>
      ))}
    </motion.div>
  );
}
