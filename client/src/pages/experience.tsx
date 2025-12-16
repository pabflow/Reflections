import { PageHeader } from "@/components/common/page-header";
import { Footer } from "@/components/layout/footer";
import { Section } from "@/components/layout/system/Section";
import { Container } from "@/components/layout/system/Container";
import { Grid } from "@/components/layout/system/Grid";

export default function Experience() {
  return (
    <div className="bg-background">
      <PageHeader 
        title="Experiences" 
        subtitle="Discover Rarotonga"
        backgroundImage="/attached_assets/stock_images/rarotonga_beach_lago_4eff0d6c.webp"
      />
      
      <Section spacing="large">
        <Container>
          <div className="max-w-4xl mx-auto text-center mb-20">
            <p className="text-xl md:text-2xl font-serif italic text-muted-foreground leading-relaxed">
              "Beyond the luxury of your villa lies an island of wonder. Let us curate unforgettable moments that will linger in your memory forever."
            </p>
          </div>

          <Grid cols={3} gap="lg">
             {[
               {
                 title: "Lagoon Cruises",
                 desc: "Explore the crystal clear waters of Muri Lagoon on a private glass-bottom boat charter.",
                 img: "/attached_assets/stock_images/rarotonga_beach_lago_54841aef.webp"
               },
               {
                 title: "Mountain Treks",
                 desc: "Guided hikes through the lush interior of the island, discovering waterfalls and ancient sites.",
                 img: "/attached_assets/image_1764238478072.webp"
               },
               {
                 title: "Cultural Nights",
                 desc: "Experience the vibrant culture of the Cook Islands with traditional drumming, dance, and feasting.",
                 img: "/attached_assets/stock_images/fine_dining_tropical_bfbba197.webp"
               }
             ].map((item, i) => (
               <div key={i} className="group relative overflow-hidden aspect-[3/4]">
                 <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                 <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                 <div className="absolute bottom-0 left-0 right-0 p-8 text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                   <h3 className="text-2xl font-serif mb-2">{item.title}</h3>
                   <p className="text-white/80 font-light text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                     {item.desc}
                   </p>
                 </div>
               </div>
             ))}
          </Grid>
        </Container>
      </Section>
    </div>
  );
}
