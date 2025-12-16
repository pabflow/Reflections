import { Container } from "@/components/layout/system/Container";
import { Section } from "@/components/layout/system/Section";
import { useLinesFadeIn } from "@/hooks/use-gsap-animations";
import useEmblaCarousel from 'embla-carousel-react';
import { Star } from "lucide-react";
import { useEffect, useState } from "react";

// Mock Tripadvisor Data since we can't fetch live without backend proxy for CORS/Keys
const reviews = [
    {
        id: 1,
        title: "Paradise found!",
        text: "We stayed in the Platinum Villa and it was absolutely stunning. The attention to detail, the privacy, and the service were all world-class. Worth every penny.",
        user: "Sarah J.",
        date: "October 2023",
        rating: 5
    },
    {
        id: 2,
        title: "Best honeymoon destination",
        text: "Rumours is the perfect place for a romantic getaway. The private pool and beach access made our honeymoon unforgettable. Highly recommend!",
        user: "Michael T.",
        date: "September 2023",
        rating: 5
    },
    {
        id: 3,
        title: "Luxury at its finest",
        text: "From the moment we arrived, we were treated like royalty. The villa was immaculate and the staff went above and beyond. We will be back.",
        user: "Emma W.",
        date: "August 2023",
        rating: 5
    },
     {
        id: 4,
        title: "Exceptional Service",
        text: "Every detail is thought of here. The breakfast platters are delicious and the location is unbeatable. A truly magical experience.",
        user: "David R.",
        date: "July 2023",
        rating: 5
    }
];

export function Testimonials() {
  const quoteRef = useLinesFadeIn();
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on('select', () => setSelectedIndex(emblaApi.selectedScrollSnap()));
  }, [emblaApi]);

  return (
    <Section spacing="large" className="section-testimonials bg-surface-alt border-t border-primary/10">
      <Container size="medium">
        <div className="text-center mb-12">
             <div className="flex justify-center items-center gap-2 mb-4">
                 <img src="/attached_assets/awards/tripadvisor-2022.gif" alt="Tripadvisor" className="h-8 w-auto mix-blend-multiply" loading="lazy" decoding="async" width={60} height={32} />
                 <span className="text-sm font-medium text-primary tracking-widest uppercase">Traveller Reviews</span>
             </div>
             <h2 className="heading-style-h3 text-foreground">Guest Experiences</h2>
        </div>

        {/* Embla Carousel */}
        <div className="overflow-hidden cursor-grab active:cursor-grabbing" ref={emblaRef}>
            <div className="flex">
                {reviews.map((review) => (
                    <div key={review.id} className="flex-[0_0_100%] min-w-0 pl-4 relative">
                         <div className="flex flex-col items-center text-center max-w-3xl mx-auto px-4">
                            <div className="flex gap-1 text-[#00aa6c] mb-6">
                                {[...Array(review.rating)].map((_, i) => (
                                    <div key={i} className="w-4 h-4 bg-[#00aa6c] rounded-full flex items-center justify-center">
                                         <div className="w-2 h-2 bg-white rounded-full" />
                                    </div>
                                ))}
                            </div>
                            <h3 className="text-xl font-bold text-foreground mb-4">"{review.title}"</h3>
                            <p ref={quoteRef} className="text-lg md:text-xl font-serif text-muted-foreground font-light leading-normal mb-8 italic">
                                "{review.text}"
                            </p>
                            <div>
                                <h4 className="font-bold text-foreground">{review.user}</h4>
                                <p className="text-sm text-foreground/70 uppercase tracking-widest">{review.date}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
        
        {/* Dots */}
        <div className="flex justify-center gap-1 mt-8">
            {reviews.map((_, index) => (
                <button
                    key={index}
                    className="min-h-[44px] min-w-[44px] flex items-center justify-center"
                    onClick={() => emblaApi?.scrollTo(index)}
                    aria-label={`Go to slide ${index + 1}`}
                >
                    <span className={`block w-2 h-2 rounded-full transition-all duration-300 ${index === selectedIndex ? 'bg-primary w-6' : 'bg-primary/30'}`} />
                </button>
            ))}
        </div>

      </Container>
    </Section>
  );
}
