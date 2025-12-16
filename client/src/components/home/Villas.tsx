import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const villas = [
  {
    id: 1,
    title: "Beachfront Romance Villa",
    description: "Perfect for honeymooners, featuring a private courtyard pool and direct beach access.",
    image: "/attached_assets/image_1764238329234.png",
    features: ["Private Pool", "Beachfront", "150m²"]
  },
  {
    id: 2,
    title: "Platinum Beachfront Villa",
    description: "Our most exclusive accommodation with panoramic lagoon views and ultimate privacy.",
    image: "/attached_assets/image_1764238304946.png",
    features: ["Private Pool", "Spa Bath", "200m²"]
  },
  {
    id: 3,
    title: "Ultimate Pool Villa",
    description: "Spacious two-bedroom sanctuary designed for families or friends traveling together.",
    image: "/attached_assets/image_1764238508162.png",
    features: ["2 Bedrooms", "Large Pool", "Garden View"]
  }
];

export function VillasPreview() {
  return (
    <section className="section-padding bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-primary uppercase tracking-widest text-sm font-semibold mb-4 block"
            >
              Accommodations
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-serif text-foreground mb-6"
            >
              Villas of Distinction
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-muted-foreground text-lg font-light leading-relaxed"
            >
              Each of our villas is a masterpiece of design, offering a seamless blend of indoor and outdoor living. Experience the ultimate in privacy and comfort.
            </motion.p>
          </div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Button variant="outline" className="rounded-none border-primary text-primary hover:bg-primary hover:text-white uppercase tracking-widest px-8 py-6">
              View All Villas
            </Button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {villas.map((villa, index) => (
            <motion.div 
              key={villa.id}
              className="group cursor-pointer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <div className="relative overflow-hidden aspect-[4/5] mb-6">
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors z-10" />
                <img 
                  src={villa.image} 
                  alt={villa.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 z-20 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <Button variant="secondary" className="w-full uppercase tracking-widest text-xs rounded-none">
                    View Details
                  </Button>
                </div>
              </div>
              
              <h3 className="text-2xl font-serif mb-2 group-hover:text-primary transition-colors">{villa.title}</h3>
              <div className="flex gap-4 text-xs uppercase tracking-wider text-muted-foreground mb-3">
                {villa.features.map((feature, idx) => (
                  <span key={idx} className="border-r border-border last:border-0 pr-4 last:pr-0">{feature}</span>
                ))}
              </div>
              <p className="text-muted-foreground font-light line-clamp-2">{villa.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
