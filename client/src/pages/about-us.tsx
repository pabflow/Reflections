import { PageHeader } from "@/components/common/page-header";
import { Section } from "@/components/layout/system/Section";
import { Container } from "@/components/layout/system/Container";
import { Grid } from "@/components/layout/system/Grid";
import { Heart, Palmtree, Waves, Flower2, Sparkles, Crown, Trophy, BadgePercent, Wine, ArrowRight } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Link } from "wouter";
import villas from "@/cms/villas.json";
import { useWordsRotateIn, useLinesFadeIn, useMaskRollOut } from "@/hooks/use-gsap-animations";

export default function AboutUs() {
  const welcomeHeadingRef = useWordsRotateIn();
  const welcomeTextRef = useLinesFadeIn();
  const luxuryHeadingRef = useWordsRotateIn();
  const rarotongaHeadingRef = useWordsRotateIn();
  const danceHeadingRef = useWordsRotateIn();
  const danceTextRef = useLinesFadeIn();
  const danceImageRef = useMaskRollOut();
  const villasHeadingRef = useWordsRotateIn();

  return (
    <div className="bg-background">
      <PageHeader 
        title="About Us" 
        subtitle="World Class Luxury in the Cook Islands"
        backgroundImage="/attached_assets/about/hero-boat.webp"
        className="items-center justify-center text-center"
      />
      
      {/* Rumours Intro Section */}
      <Section className="pt-20 pb-12">
        <Container size="medium" className="text-center">
          <div className="space-y-6">
            <h2 ref={welcomeHeadingRef} className="text-3xl md:text-4xl font-serif text-deep-teal">Welcome to Reflections</h2>
            <p ref={welcomeTextRef} className="text-style-body text-muted-foreground leading-relaxed">
              Reflections has been specifically designed to create an atmosphere that one would expect when coming into a World Class standard of luxury beach resort accommodation on Muri Lagoon in Rarotonga, Cook Islands. One can enter their villa courtyard, close the door, enter their own private world, and enjoy an environment which is conducive to peace, relaxation, romance. You can retreat completely from the worries of the world you have come to have a break from in this idyllic South Pacific location.
            </p>
            <p ref={welcomeTextRef} className="text-style-body text-muted-foreground leading-relaxed">
              Boasting more privacy than any other luxury accomodation on the island, a second story bedroom with a view, and our award-winning Waterfall spa conviently on-site, you can be assured a holiday of relaxation and opulence.
            </p>
            <p ref={welcomeTextRef} className="text-style-body text-muted-foreground leading-relaxed">
              Our staff are warm, friendly and will do all they can to ensure your holiday is all that you want it to be – though not intrusive, fully realizing that our guests are here to relax and enjoy time to themselves to rejuvenate and maybe enjoy some of the on-site Waterfall Spa services to help them do this.
            </p>
            <p ref={welcomeTextRef} className="text-style-body text-muted-foreground leading-relaxed">
              Learn more about our villas and facilities by checking though our website, and see why we are often voted the best of the Cook Islands luxury resorts.
            </p>
          </div>
        </Container>
      </Section>

      {/* Key Features */}
      <Section className="py-24 bg-[#FAF9F6]">
        <Container>
          <div className="text-center mb-20">
            <span className="text-xs uppercase tracking-widest text-foreground/70 mb-4 block">Experience Excellence</span>
            <h2 ref={luxuryHeadingRef} className="text-4xl md:text-5xl font-serif text-deep-teal">World Class Luxury</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-20">
            {[
              { icon: Wine, text: "Adult-only" },
              { icon: Palmtree, text: "Absolute beachfront locations" },
              { icon: Waves, text: "Private pools all villas" },
              { icon: Flower2, text: "Waterfalls, courtyards, tropical gardens" },
              { icon: Sparkles, text: "Spa pools – in Rumours Beachfront and Platinum villas" },
              { icon: Crown, text: "VIP attention, service and inclusions" },
              { icon: Trophy, text: "Multi Award Winning WATERFALL SPA FACILITY" },
              { icon: BadgePercent, text: "Preferential Spa rates for guests" }
            ].map((item, i) => (
              <div key={i} className="text-center flex flex-col items-center">
                <item.icon className="w-8 h-8 text-deep-teal mb-6 stroke-[1.5px]" />
                <span className="text-deep-teal font-medium leading-relaxed text-sm md:text-base max-w-[180px]">{item.text}</span>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* About Rarotonga - Redesigned */}
      <Section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0">
           <img src="/attached_assets/about/beach-palm-boat.webp" alt="Rarotonga" className="w-full h-full object-cover" />
           <div className="absolute inset-0 bg-black/30" />
        </div>
        <Container className="relative z-10">
          <div className="max-w-3xl mx-auto text-center text-white space-y-6">
            <span className="text-xs uppercase tracking-widest text-white/80 font-medium block">The Destination</span>
            <h2 ref={rarotongaHeadingRef} className="text-4xl md:text-6xl font-serif text-white">About Rarotonga</h2>
            <div className="w-24 h-[1px] bg-white/30 mx-auto" />
            
            <div className="bg-deep-teal/90 backdrop-blur-sm p-8 md:p-10 rounded-sm mt-12 text-left">
              <h3 className="text-2xl font-serif text-white mb-4">Before You Book</h3>
              <p className="text-white/90 font-light leading-relaxed text-base">
                Before you book your beachfront accommodation in Rarotonga, there are a few things you should read about to make your visit more comfortable. The information below will help you find out how warm it may be, so you pack the appropriate clothing, work out how you want to carry your currency and take note of when the shops in Rarotonga open and close.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Practical Info Grid */}
      <Section className="py-24">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {/* Climate */}
            <div className="space-y-4">
              <h3 className="text-2xl font-serif text-deep-teal">Climate</h3>
              <p className="text-style-body text-muted-foreground">
                The Cook Islands are renowned for their pleasant, temperate climate, being sunny most of the year round. The cooler months are June to August, while November to March marks the warmer season, where occasional tropical showers can be expected.
              </p>
              <p className="text-style-body text-muted-foreground">
                The drier months from April to November have an average temperature of about 26°C, whilst the warmer, more humid and damp season runs from December to March. During this season the temperature ranges between 22°C and 28°C. Severe weather is rare and infrequent.
              </p>
            </div>

            {/* Population & Religion */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h3 className="text-2xl font-serif text-deep-teal">Population</h3>
                <p className="text-style-body text-muted-foreground">
                  Rarotonga (Capital Island): approx 10,337 ~ Cook Islands total: 17,611
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl font-serif text-deep-teal">Religion</h3>
                <p className="text-style-body text-muted-foreground">
                  Cook Islanders are devout Christian followers and Sundays are regarded island-wide as a day of rest. You will find few shops or tourist activities open on this day and no alcohol is sold at stores. You may still purchase alcohol at bars and restaurants.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Culture Section - Image Right */}
      <Section className="py-24 bg-[#F5F2ED]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
             <div ref={danceImageRef} className="aspect-[4/5] overflow-hidden rounded-sm lg:order-2">
              <img src="/attached_assets/about/dance.webp" alt="Cultural Dance" className="w-full h-full object-cover scale-110" />
            </div>
            <div className="space-y-6 lg:order-1">
              <h2 ref={danceHeadingRef} className="text-3xl md:text-4xl font-serif text-deep-teal">Song and Dance</h2>
              <div className="w-16 h-[1px] bg-deep-teal/20 mb-6" />
              <p ref={danceTextRef} className="text-style-body text-muted-foreground">
                An intrinsic part of the Cook Islanders lifestyle is their dance. Each island has its own historical dances, which are a form of story telling and these are practiced assiduously from early childhood. There are numerous competitions throughout the year on each island and these are hotly contested. Cook Islanders are regarded as amongst the finest Polynesian dancers anywhere and have won many international awards. While the rest of the world is well aware of the allure of the Hawaiian hula and the Tahitian Tamuré, the Cook Islands Hura is far more sensual and fierce. Every major hotel prides itself on the performance it puts on at least once a week on Island Night, when guests, selected by the dancers, are led onto the floor to show what they can do.
              </p>
              <div className="bg-white p-8 rounded-sm border border-black/5 mt-8">
                <h3 className="text-2xl font-serif text-deep-teal mb-4">Dress Code</h3>
                <p className="text-base text-foreground/70 font-light leading-relaxed">
                  While The Cook Islands are informal and the dress is casual, it is recommended that certain attire such as bikinis not be worn in shopping areas or public places outside of the beach and resorts, as it may cause offense in some places.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* What To Do & Currency */}
      <Section className="py-24">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* What To Do */}
            <div className="space-y-6">
              <h3 className="text-2xl font-serif text-deep-teal">What To Do</h3>
              <div className="aspect-video overflow-hidden rounded-sm mb-6">
                <img src="/attached_assets/about/lagoon.webp" alt="Lagoon Activities" className="w-full h-full object-cover" />
              </div>
              <div className="space-y-4">
                <p className="text-style-body text-muted-foreground">
                  There is as much or as little to do on the island as you would like. Relaxing, swimming, snorkeling, game fishing charters, Island Cultural experiences, Island Dinner & Show evenings, hiking, trekking, Markets, Night Markets, Glass bottom boats, kayaking, diving, island flights, kite surfing, great dining... the choice is yours.
                </p>
                <p className="font-medium text-primary text-lg">
                  The Staff at Rumours are happy to help with recommendations and bookings.
                </p>
              </div>
            </div>

            {/* Currency */}
            <div className="space-y-6">
              <h3 className="text-2xl font-serif text-deep-teal">Cook Islands Currency</h3>
               <div className="aspect-video overflow-hidden rounded-sm mb-6">
                <img src="/attached_assets/about/kia-orana.webp" alt="Currency and Hospitality" className="w-full h-full object-cover" />
              </div>
              <div className="space-y-4">
                <p className="text-style-body text-muted-foreground">
                  The currency used in the Cook Islands is the New Zealand Dollar (NZD). The two major banks are ANZ and BSP (Bank of South Pacific) both are open Monday to Friday 9:00am – 3:00pm.
                </p>
                <p className="text-style-body text-muted-foreground">
                  Banking facilities are also provided at the airport for currency exchange and cashing of travelers cheques. They are open for the arrival and departure of all International flights. Major credit cards are accepted throughout the island.
                </p>
              </div>
              <div className="bg-sand/10 p-6 rounded-sm border border-sand/20 mt-4">
                <p className="text-base text-deep-teal font-medium">
                  ATM & EFTPOS facilities are widespread throughout the island, however if you are drawing out cash it is recommended you use the GREEN BSP machines as they incur lower fees.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Villas Carousel */}
      <Section className="py-24 bg-background border-t border-black/5">
        <Container>
          <div className="text-center mb-16">
            <span className="text-xs uppercase tracking-widest text-primary mb-4 block">Our Accommodation</span>
            <h2 ref={villasHeadingRef} className="text-4xl font-serif text-deep-teal">Explore Our Villas</h2>
          </div>
          
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {villas.map((villa) => (
                <CarouselItem key={villa.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                  <Link href={`/villas/${villa.slug}`}>
                    <div className="group cursor-pointer">
                      <div className="aspect-[4/3] overflow-hidden rounded-sm mb-6 relative">
                        <img 
                          src={villa.thumbnail} 
                          alt={villa.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                        <div className="absolute bottom-4 right-4 w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-deep-teal translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>
                      <h3 className="text-xl font-serif text-deep-teal mb-2 group-hover:text-primary transition-colors">
                        {villa.name}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {villa.short_description}
                      </p>
                    </div>
                  </Link>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="hidden md:block">
              <CarouselPrevious className="-left-12" />
              <CarouselNext className="-right-12" />
            </div>
          </Carousel>
        </Container>
      </Section>
    </div>
  );
}
