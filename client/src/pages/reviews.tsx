import { PageHeader } from "@/components/common/page-header";
import { Testimonials } from "@/components/home/Testimonials";

export default function Reviews() {
  return (
    <div className="bg-background">
      <PageHeader 
        title="Guest Reviews" 
        subtitle="What People Say"
        backgroundImage="/attached_assets/stock_images/fine_dining_tropical_bfbba197.jpg"
      />
      
      <Testimonials />
    </div>
  );
}
