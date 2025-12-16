import { Container } from "@/components/layout/system/Container";
import { Link } from "wouter";
import { Phone, Mail, MapPin, Facebook, Instagram, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-hero text-hero-foreground pt-20 pb-10 border-t border-hero-foreground/10">
      <Container size="large" className="pl-[0px] pr-[0px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand & Social */}
          <div className="space-y-8">
            <Link href="/" className="block">
               <img 
                 src="/attached_assets/Ref-logo-trans-705x305_1765855260032.png" 
                 alt="Reflections on Rarotonga" 
                 className="h-24 w-auto brightness-0 invert opacity-90 hover:opacity-100 transition-opacity"
                 loading="lazy"
                 decoding="async"
                 width={200}
                 height={96}
               />
            </Link>
            
            <div className="flex gap-4 items-center">
              <SocialLink href="https://www.facebook.com/RumoursLuxuryVillaSpa/" icon={<Facebook className="w-4 h-4" />} label="Facebook" />
              <SocialLink href="https://www.instagram.com/rumourslvs/" icon={<Instagram className="w-4 h-4" />} label="Instagram" />
              <SocialLink href="https://twitter.com/RumoursVillaSpa" icon={<XIcon className="w-3 h-3" />} label="X (Twitter)" />
              <SocialLink href="https://www.youtube.com/user/RumoursLuxuryVillas/videos" icon={<Youtube className="w-4 h-4" />} label="YouTube" />
              <a href="https://www.tripadvisor.com/Hotel_Review-g1166723-d610008-Reviews-Rumours_Luxury_Villas_and_Spa-Muri_Rarotonga_Southern_Coo" target="_blank" rel="noopener noreferrer" className="w-11 h-11 flex items-center justify-center opacity-70 hover:opacity-100 transition-opacity" aria-label="TripAdvisor">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-auto text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                  <circle cx="6.5" cy="13.5" r="1.5" />
                  <circle cx="17.5" cy="13.5" r="1.5" />
                  <path d="M17.5 9a4.5 4.5 0 1 0 3.5 1.671l1 -1.671h-4.5z" />
                  <path d="M6.5 9a4.5 4.5 0 1 1 -3.5 1.671l-1 -1.671h4.5z" />
                  <path d="M10.5 15.5l1.5 2l1.5 -2" />
                  <path d="M9 6.75c2 -.667 4 -.667 6 0" />
                </svg>
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-6 lg:col-span-2">
            <span className="text-lg font-serif font-medium text-hero-foreground/90 tracking-wide border-b border-hero-foreground/10 pb-2 inline-block">Contact Us</span>
            
            <div className="grid md:grid-cols-2 gap-8">
                {/* Reception / Phone Column */}
                <div className="space-y-4">
                    <div className="flex items-start gap-3">
                        <Phone className="w-4 h-4 text-sand/80 mt-1 shrink-0" />
                        <div className="text-sm text-hero-foreground/70 space-y-1">
                            <p><span className="text-hero-foreground/70 text-xs uppercase tracking-wider block mb-1">Reception</span> <a href="tel:+68222551" className="hover:text-hero-foreground transition-colors">+682 22551</a></p>
                            <p><span className="text-hero-foreground/70 text-xs uppercase tracking-wider block mb-1 mt-3">Villa Reservations</span> <a href="tel:+61404253520" className="hover:text-hero-foreground transition-colors">+61 404 253 520</a></p>
                            <p><span className="text-hero-foreground/70 text-xs uppercase tracking-wider block mb-1 mt-3">Waterfall Spa</span> <a href="tel:+68258645" className="hover:text-hero-foreground transition-colors">+682 58645</a></p>
                        </div>
                    </div>
                </div>

                {/* Email & Location Column (Merged) */}
                <div className="space-y-8">
                    {/* Emails */}
                    <div className="flex items-start gap-3">
                        <Mail className="w-4 h-4 text-sand/80 mt-1 shrink-0" />
                        <div className="text-sm text-hero-foreground/70 space-y-4 w-full">
                             <div className="w-full flex flex-col">
                                <span className="text-hero-foreground/70 text-xs uppercase tracking-wider mb-1">Villa Reservations</span>
                                <a href="mailto:info@reflectionsonrarotonga.com" className="hover:text-hero-foreground transition-colors block truncate" title="info@reflectionsonrarotonga.com">info@reflectionsonrarotonga.com</a>
                             </div>
                             <div className="w-full flex flex-col">
                                <span className="text-hero-foreground/70 text-xs uppercase tracking-wider mb-1">Waterfall Spa</span>
                                <a href="mailto:spa@reflectionsonrarotonga.com" className="hover:text-hero-foreground transition-colors block truncate" title="spa@reflectionsonrarotonga.com">spa@reflectionsonrarotonga.com</a>
                             </div>
                        </div>
                    </div>

                    {/* Location */}
                    <div className="flex items-start gap-3">
                        <MapPin className="w-4 h-4 text-sand/80 mt-1 shrink-0" />
                        <div className="text-sm text-hero-foreground/70 flex flex-col">
                            <span className="text-hero-foreground/70 text-xs uppercase tracking-wider mb-1">Location</span>
                            <a href="https://goo.gl/maps/9kp3L3znE5aDBzVT9" target="_blank" rel="noopener noreferrer" className="hover:text-hero-foreground transition-colors leading-relaxed">
                                Main Road <br/> Muri Rarotonga <br/> Cook Islands
                            </a>
                        </div>
                    </div>
                </div>
            </div>
          </div>

          {/* Explore Links */}
          <div className="space-y-6 text-left md:text-right">
            <span className="text-lg font-serif font-medium text-hero-foreground/90 tracking-wide border-b border-hero-foreground/10 pb-2 inline-block">Explore</span>
            <ul className="space-y-3 text-sm text-hero-foreground/70">
              <li><Link href="/reflections-villas" className="hover:text-hero-foreground transition-colors">Our Villas</Link></li>
              <li><Link href="/promotions" className="hover:text-hero-foreground transition-colors">Promotions</Link></li>
              <li><Link href="/spa" className="hover:text-hero-foreground transition-colors">Spa & Wellness</Link></li>
              <li><Link href="/dining" className="hover:text-hero-foreground transition-colors">Dining</Link></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-hero-foreground/10 pt-8 flex flex-col md:flex-row md:justify-between items-center gap-4 text-xs text-hero-foreground/60 font-light text-center md:text-left">
          <p>&copy; {new Date().getFullYear()} Rumours Luxury Villas</p>

          <Link href="/made-by-patternsdev" className="hover:text-hero-foreground transition-colors">
            Made by Patterns Dev
          </Link>

          <div className="md:text-right">
            <Link href="/terms-conditions" className="hover:text-hero-foreground transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}

function SocialLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer" 
      className="w-10 h-10 rounded-full border border-hero-foreground/20 flex items-center justify-center text-hero-foreground hover:bg-hero-foreground/10 hover:border-hero-foreground/40 transition-all duration-300"
      aria-label={label}
    >
      {icon}
    </a>
  );
}

function XIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}
