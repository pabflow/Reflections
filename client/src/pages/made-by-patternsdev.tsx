import { Check } from "lucide-react";

const deliverables = [
  "Custom web design focused on conversion",
  "Advanced GSAP ScrollTrigger animations for enhanced user engagement",
  "Mobile-first responsive layouts",
  "Performance optimization for lightning-fast page loads",
  "Technical SEO implementation"
];

export default function MadeByPatternsDev() {
  return (
    <div 
      className="min-h-screen flex items-center justify-center px-6 md:px-8"
      style={{
        background: 'linear-gradient(128deg, rgba(106, 0, 205, 0.00) 27.89%, #6A00CD 211.92%), #000'
      }}
    >
      <div className="w-full max-w-3xl mx-auto text-center pt-[180px] pb-16">
        {/* Heading */}
        <h1 className="text-[28px] md:text-4xl lg:text-5xl font-sans font-bold text-white mb-6 whitespace-nowrap">
          Made by Patterns Dev
        </h1>
        
        {/* Description */}
        <p className="text-white/70 leading-relaxed mb-8 text-base md:text-lg">
          Patterns Dev delivered a high-performance website for Rumours designed to convert visitors into customers. Working directly with the Rumours team, we built a modern web experience that prioritizes speed, user engagement, and seamless navigation.
        </p>

        {/* Deliverables */}
        <ul className="space-y-2 text-sm text-white/60 text-left max-w-sm md:max-w-md mx-auto mb-8">
          {deliverables.map((item, index) => (
            <li key={index} className="flex items-start gap-2">
              <Check className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <p className="text-white/70 mb-8 text-base md:text-lg">
          The result: a professional digital presence that reflects Rumours's brand quality while providing visitors with an intuitive, engaging browsing experience.
        </p>

        <p className="text-purple-300 font-sans font-medium mb-6">
          Ready for a website that performs?
        </p>
        
        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-4">
          <a 
            href="https://patternsdev.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3 bg-white text-black text-sm font-sans font-medium hover:bg-white/90 transition-colors rounded-sm"
          >
            Visit Patterns Dev
          </a>
        </div>
      </div>
    </div>
  );
}
