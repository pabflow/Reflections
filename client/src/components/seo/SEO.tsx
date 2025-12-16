import { useEffect } from "react";
import { useLocation } from "wouter";
import seoConfig from "@/seo/seoConfig.json";

interface SEOProps {
  slug?: string;
  title?: string;
  description?: string;
  noindex?: boolean;
}

export function SEO({ slug, title, description, noindex = false }: SEOProps) {
  const [location] = useLocation();
  const currentPath = slug || location;
  
  const config = seoConfig.find(item => item.slug === currentPath) || seoConfig[0];
  
  const finalTitle = title || config.title;
  const finalDesc = description || config.metaDescription;

  useEffect(() => {
    document.title = finalTitle;
    
    const updateMetaName = (name: string, content: string) => {
      let tag = document.querySelector(`meta[name="${name}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('name', name);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };
    
    // Handle robots meta tag for noindex pages
    if (noindex) {
      updateMetaName('robots', 'noindex, nofollow');
    } else {
      // Restore default robots directive for indexable pages
      updateMetaName('robots', 'index, follow');
    }

    const updateMetaProperty = (property: string, content: string) => {
      let tag = document.querySelector(`meta[property="${property}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('property', property);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    const updateCanonical = (href: string) => {
      let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
      }
      link.setAttribute('href', href);
    };

    updateMetaName('description', finalDesc);

    const baseUrl = window.location.origin;
    updateCanonical(`${baseUrl}${currentPath === '/' ? '' : currentPath}`);

    // Open Graph meta tags (Facebook, LinkedIn, WhatsApp)
    updateMetaProperty('og:title', config.openGraph?.ogTitle || finalTitle);
    updateMetaProperty('og:description', config.openGraph?.ogDescription || finalDesc);
    updateMetaProperty('og:url', `${baseUrl}${currentPath === '/' ? '' : currentPath}`);
    updateMetaProperty('og:type', config.openGraph?.ogType || 'website');
    updateMetaProperty('og:site_name', 'Reflections On Rarotonga');
    updateMetaProperty('og:locale', 'en_US');
    
    if (config.openGraph?.ogImage) {
      const imageUrl = config.openGraph.ogImage.startsWith('http') 
        ? config.openGraph.ogImage 
        : `${baseUrl}${config.openGraph.ogImage}`;
      updateMetaProperty('og:image', imageUrl);
      updateMetaProperty('og:image:width', '1200');
      updateMetaProperty('og:image:height', '630');
    }

    // Twitter Card meta tags
    updateMetaName('twitter:card', 'summary_large_image');
    updateMetaName('twitter:site', '@RumoursVillaSpa');
    updateMetaName('twitter:title', config.openGraph?.ogTitle || finalTitle);
    updateMetaName('twitter:description', config.openGraph?.ogDescription || finalDesc);
    if (config.openGraph?.ogImage) {
      const imageUrl = config.openGraph.ogImage.startsWith('http') 
        ? config.openGraph.ogImage 
        : `${baseUrl}${config.openGraph.ogImage}`;
      updateMetaName('twitter:image', imageUrl);
    }

    // Inject JSON-LD structured data schema
    if (config.schemaJSON) {
      let script = document.querySelector('script[type="application/ld+json"]');
      if (!script) {
        script = document.createElement('script');
        script.setAttribute('type', 'application/ld+json');
        document.head.appendChild(script);
      }
      // Add URL to schema if it's a Hotel or HotelRoom type
      const schemaWithUrl = { ...config.schemaJSON } as Record<string, unknown>;
      if (schemaWithUrl['@type'] === 'Hotel' || schemaWithUrl['@type'] === 'HotelRoom') {
        schemaWithUrl.url = `${baseUrl}${currentPath === '/' ? '' : currentPath}`;
      }
      script.textContent = JSON.stringify(schemaWithUrl);
    }

  }, [finalTitle, finalDesc, config, currentPath, noindex]);

  return null;
}
