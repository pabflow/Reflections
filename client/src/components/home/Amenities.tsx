import { Container } from "@/components/layout/system/Container";
import { Section } from "@/components/layout/system/Section";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { useWordsRotateIn, useMaskRollOut, useLinesFadeIn } from "@/hooks/use-gsap-animations";

const amenitiesImages = [
  {
    title: "Spa & Wellness",
    desc: "Relax, rejuvenate, and restore with world-class spa treatments.",
    img: "/attached_assets/spa_wellness_1764326227613.jpg",
    link: "/spa"
  },
  {
    title: "Dining",
    desc: "Experience exquisite flavors with our in-villa dining options and local culinary recommendations.",
    img: "/attached_assets/dining/dining.jpg",
    link: "/dining" 
  }
];

export function Amenities() {
  const headingRef = useWordsRotateIn();

  return (
    <Section spacing="large" className="section-amenities bg-surface-alt">
      <Container size="large">
        <div className="amenities_header-wrapper mb-16">
           <span className="text-xs uppercase tracking-widest text-primary mb-4 block font-medium">Amenities</span>
           <h2 ref={headingRef} className="heading-style-h2 text-foreground">Amenities Beyond <br/> Expectations</h2>
        </div>

        <div className="amenities_list space-y-6">
          {amenitiesImages.map((item, i) => (
            <AmenityCard key={i} item={item} />
          ))}
        </div>
      </Container>
    </Section>
  );
}

function AmenityCard({ item }: { item: any }) {
  const imageRef = useMaskRollOut();
  const titleRef = useWordsRotateIn();
  const descRef = useLinesFadeIn();
  
  return (
    <Link href={item.link} className="amenity_card group block bg-card p-4 md:p-6 rounded-[2rem] transition-all duration-500 hover:shadow-xl border border-transparent hover:border-primary/10">
       <div className="flex flex-col md:flex-row gap-8 items-center">
          <div ref={imageRef} className="w-full md:w-1/3 aspect-[4/3] md:aspect-[16/10] overflow-hidden rounded-2xl">
            <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105" loading="lazy" decoding="async" width={600} height={375} />
          </div>
          <div className="flex-grow py-2">
            <h3 ref={titleRef} className="heading-style-h4 text-foreground mb-3 text-2xl md:text-3xl font-serif">{item.title}</h3>
            <p ref={descRef} className="text-style-body text-muted-foreground font-light leading-relaxed text-lg max-w-xl">{item.desc}</p>
          </div>
          <div className="hidden md:block pr-6">
             <div className="w-16 h-16 rounded-full border border-primary/20 flex items-center justify-center text-foreground group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500">
               <ArrowRight className="w-6 h-6" />
             </div>
          </div>
       </div>
    </Link>
  );
}
