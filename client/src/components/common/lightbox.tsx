import React, { useState, useCallback, useEffect, useRef } from "react";
import { Dialog, DialogContent, DialogTrigger, DialogClose } from "@/components/ui/dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface LightboxProps {
  images: string[];
  initialIndex?: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function Lightbox({ images, initialIndex = 0, open, onOpenChange }: LightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  useEffect(() => {
    if (open) {
        setCurrentIndex(initialIndex);
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'unset';
    }
    return () => {
        document.body.style.overflow = 'unset';
    };
  }, [open, initialIndex]);

  const showNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const showPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === "ArrowRight") showNext();
    if (e.key === "ArrowLeft") showPrev();
    if (e.key === "Escape") onOpenChange(false);
  }, [showNext, showPrev, onOpenChange]);

  useEffect(() => {
    if (open) {
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }
  }, [open, handleKeyDown]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    
    const diff = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 50;

    if (Math.abs(diff) > minSwipeDistance) {
      if (diff > 0) {
        showNext();
      } else {
        showPrev();
      }
    }

    touchStartX.current = null;
    touchEndX.current = null;
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/95 backdrop-blur-sm">
        <div className="sr-only">Image gallery lightbox</div>
        <div className="relative w-full h-full flex items-center justify-center">
            
            {/* Close Button */}
            <button 
                onClick={() => onOpenChange(false)}
                className="absolute top-4 right-4 z-[10000] p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
            >
                <X className="w-6 h-6" />
            </button>

            {/* Prev Button */}
            <button 
                onClick={(e) => { e.stopPropagation(); showPrev(); }}
                className="absolute left-4 z-[10000] p-2 md:p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
            >
                <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
            </button>

            {/* Image */}
            <div 
              className="relative w-full h-full flex items-center justify-center p-4 md:p-10" 
              onClick={() => onOpenChange(false)}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
                <img 
                    src={images[currentIndex]} 
                    alt={`Gallery image ${currentIndex + 1}`} 
                    onClick={(e) => e.stopPropagation()}
                    className="max-w-[90vw] max-h-[80vh] md:max-h-[90vh] object-contain shadow-2xl rounded-sm animate-in fade-in zoom-in duration-300 select-none pointer-events-none"
                    draggable={false}
                />
            </div>

             {/* Next Button */}
             <button 
                onClick={(e) => { e.stopPropagation(); showNext(); }}
                className="absolute right-4 z-[10000] p-2 md:p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
            >
                <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
            </button>
            
            {/* Counter */}
             <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/80 bg-black/50 px-4 py-1 rounded-full text-sm font-medium z-[10000]">
                {currentIndex + 1} / {images.length}
            </div>
        </div>
    </div>
  );
}
