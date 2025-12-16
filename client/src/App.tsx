import { Switch, Route } from "wouter";
import { lazy, Suspense } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Layout } from "@/components/layout/Layout";
import { ScrollToTop } from "@/components/common/scroll-to-top";

import Home from "@/pages/home";

const Villas = lazy(() => import("@/pages/villas"));
const VillaDetail = lazy(() => import("@/pages/villa-detail"));
const AboutUs = lazy(() => import("@/pages/about-us"));
const Promotions = lazy(() => import("@/pages/promotions"));
const PromotionDetail = lazy(() => import("@/pages/promotion-detail"));
const Experience = lazy(() => import("@/pages/experience"));
const Dining = lazy(() => import("@/pages/dining"));
const Spa = lazy(() => import("@/pages/spa"));
const Gallery = lazy(() => import("@/pages/gallery"));
const Reviews = lazy(() => import("@/pages/reviews"));
const Contact = lazy(() => import("@/pages/contact"));
const TermsConditions = lazy(() => import("@/pages/terms-conditions"));
const MadeByPatternsDev = lazy(() => import("@/pages/made-by-patternsdev"));
const NotFound = lazy(() => import("@/pages/not-found"));

const SeoDashboard = lazy(() => import("@/pages/seo-dashboard"));
const RedirectsDashboard = lazy(() => import("@/pages/redirects-dashboard"));

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

function Router() {
  return (
    <Layout>
      <ScrollToTop />
      <Suspense fallback={<PageLoader />}>
        <Switch>
          <Route path="/" component={Home} />
          
          {/* Villas Routes */}
          <Route path="/rumours-villas">
            <Villas category="Rumours" />
          </Route>
          <Route path="/reflections-villas">
            <Villas category="Reflections" />
          </Route>
          <Route path="/villas/:slug" component={VillaDetail} />

          {/* Amenities mapped to existing pages */}
          <Route path="/spa" component={Spa} />
          <Route path="/dining" component={Dining} />
          <Route path="/experience" component={Experience} />
          
          <Route path="/about-us" component={AboutUs} />
          
          {/* Promotions */}
          <Route path="/promotions" component={Promotions} />
          <Route path="/promotions/:category/:slug" component={PromotionDetail} />
          
          <Route path="/gallery" component={Gallery} />
          <Route path="/reviews" component={Reviews} />
          <Route path="/contact" component={Contact} />
          <Route path="/terms-conditions" component={TermsConditions} />
          <Route path="/made-by-patternsdev" component={MadeByPatternsDev} />
          
          {/* Admin */}
          <Route path="/seo-dashboard" component={SeoDashboard} />
          <Route path="/redirects-dashboard" component={RedirectsDashboard} />
          
          <Route component={NotFound} />
        </Switch>
      </Suspense>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
