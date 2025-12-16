import { Container } from "@/components/layout/system/Container";
import { Section } from "@/components/layout/system/Section";

const awards = [
  {
    img: "/attached_assets/awards/1_1765593385994.png",
    alt: "TripAdvisor Travelers' Choice 2022"
  },
  {
    img: "/attached_assets/awards/2_1765593385994.png",
    alt: "International Travel Awards Winner 2022"
  },
  {
    img: "/attached_assets/awards/3_1765593385994.png",
    alt: "International Travel Awards 2022 Winner"
  },
  {
    img: "/attached_assets/awards/4_1765593385993.png",
    alt: "World Luxury Spa Awards Winner 2019"
  },
  {
    img: "/attached_assets/awards/5_1765593385993.png",
    alt: "World Luxury Spa Awards Certificate 2019"
  },
  {
    img: "/attached_assets/awards/6_1765593385993.png",
    alt: "Boutique Hotel Awards Winner 2018"
  },
  {
    img: "/attached_assets/awards/7_1765593385993.png",
    alt: "Seven Stars Luxury Hospitality 2016"
  }
];

export function Awards() {
  return (
    <Section spacing="medium" className="section-awards bg-surface-alt border-t border-primary/10">
      <Container size="large">
        <div className="awards_header-wrapper text-center max-w-4xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-primary mb-4 block">
            Excellence
          </span>
          <h2 className="heading-style-h3 text-foreground mb-6">
            Awards & Recognition
          </h2>
          <p className="text-style-body text-foreground/70 font-light">
            Over the years, Rumours Luxury Villas has received numerous
            international accolades for its excellence in hospitality, spa, and
            luxury experiences. These awards reflect our unwavering commitment to
            quality, detail, and exceptional service.
          </p>
        </div>

        {/* Desktop: Grid layout */}
        <div className="hidden lg:grid awards_grid grid-cols-7 gap-6 items-center justify-items-center opacity-80 grayscale hover:grayscale-0 transition-all duration-500">
          {awards.map((award, index) => (
            <AwardItem key={index} award={award} />
          ))}
        </div>

        {/* Mobile/Tablet: Marquee banner */}
        <div className="lg:hidden overflow-hidden">
          <div 
            className="flex gap-6 items-center opacity-80"
            style={{
              animation: 'marquee 30s linear infinite',
              width: 'max-content'
            }}
          >
            {[...awards, ...awards].map((award, index) => (
              <AwardItem key={index} award={award} />
            ))}
          </div>
        </div>

        <style>{`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </Container>
    </Section>
  );
}

function AwardItem({ award }: { award: { img: string; alt: string } }) {
  return (
    <div className="award_item flex items-center justify-center p-4 flex-shrink-0">
      <img
        src={award.img}
        alt={award.alt}
        className="w-24 md:w-28 lg:w-32 h-auto object-contain" 
        loading="lazy"
        decoding="async"
        width={128}
        height={128}
      />
    </div>
  );
}
