import { ReactNode, useEffect } from "react";
import ReactLenis from "lenis/react";
import { useLocation } from "wouter";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { SEO } from "@/components/seo/SEO";
import { PageTransition } from "@/components/common/page-transition";
import { Preloader } from "@/components/common/preloader";

interface LayoutProps {
  children: ReactNode;
  seoTitle?: string;
  seoDesc?: string;
}

export function Layout({ children, seoTitle, seoDesc }: LayoutProps) {
  const [location] = useLocation();

  // Setup Lenis
  useEffect(() => {
    // Any specific Lenis config or ScrollTrigger integration could go here
    // For now, ReactLenis handles the basics
  }, []);

  return (
    <ReactLenis root>
      <Preloader />
      <SEO title={seoTitle} description={seoDesc} />
      <div className="flex flex-col min-h-screen">
        <Navbar />

        <main className="flex-grow">
          {/* Key forces re-mount and animation on route change */}
          <PageTransition key={location}>
            {children}
          </PageTransition>
        </main>
        <Footer />
      </div>
    </ReactLenis>
  );
}
