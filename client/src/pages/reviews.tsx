import { PageHeader } from "@/components/common/page-header";
import { Testimonials } from "@/components/home/Testimonials";

export default function Reviews() {
  return (
    <div className="bg-background">
      <PageHeader 
        title="Guest Reviews" 
        subtitle="What People Say"
        backgroundImage="/attached_assets/Villa/reflections-image-11.webp"
      />
      
      <Testimonials />
    </div>
  );
}
