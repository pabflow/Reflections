import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Experience() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="absolute -top-10 -left-10 w-32 h-32 bg-secondary/20 -z-10 rounded-full blur-3xl" />
            <div className="relative aspect-[4/3] overflow-hidden">
              <img 
                src="/attached_assets/image_1764238448411.webp" 
                alt="Spa Experience" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-primary/10 -z-10 rounded-full blur-3xl" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-primary uppercase tracking-widest text-sm font-semibold mb-4 block">
              Relax & Rejuvenate
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-6 leading-tight">
              Waterfall Spa Experience
            </h2>
            <p className="text-muted-foreground text-lg font-light leading-relaxed mb-8">
              Indulge your senses in our award-winning Waterfall Spa. From rejuvenating facials to therapeutic massages, our expert therapists use only the finest organic products to restore your body and mind.
            </p>
            
            <ul className="space-y-4 mb-10">
              <li className="flex items-center gap-4">
                <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                <span className="text-foreground/80 font-light">Vichy Shower Treatments</span>
              </li>
              <li className="flex items-center gap-4">
                <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                <span className="text-foreground/80 font-light">Couples Massage Packages</span>
              </li>
              <li className="flex items-center gap-4">
                <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                <span className="text-foreground/80 font-light">Organic Facial Therapies</span>
              </li>
            </ul>

            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none px-8 py-6 uppercase tracking-widest">
              View Spa Menu
            </Button>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
