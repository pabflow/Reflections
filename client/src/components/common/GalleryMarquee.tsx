import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue, useAnimationFrame, wrap } from "framer-motion";
import { cn } from "@/lib/utils";

const images = [
  "/attached_assets/Villa/reflections-image-1.webp",
  "/attached_assets/Spa/Spa Waiting Room.webp",
  "/attached_assets/Villa/reflections-image-2.webp",
  "/attached_assets/Villa/reflections-image-3.webp",
  "/attached_assets/Spa/Couples Massage Spa.webp",
  "/attached_assets/Villa/reflections-image-4.webp",
  "/attached_assets/Villa/reflections-image-5.webp",
  "/attached_assets/Spa/Spa Woman Laying Down.webp",
  "/attached_assets/Villa/reflections-image-6.webp",
  "/attached_assets/Villa/reflections-image-7.webp",
  "/attached_assets/Spa/Spa Woman Waterfall.webp",
  "/attached_assets/Villa/reflections-image-8.webp",
  "/attached_assets/Villa/reflections-image-9.webp",
  "/attached_assets/Spa/spa_woman-with-hrocks-on-her-back-1.webp",
  "/attached_assets/Villa/reflections-image-10.webp",
  "/attached_assets/Villa/reflections-image-11.webp"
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
