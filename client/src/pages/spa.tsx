import { motion, AnimatePresence, useInView } from "framer-motion";
import { Container } from "@/components/layout/system/Container";
import { Section } from "@/components/layout/system/Section";
import { StaggerButton } from "@/components/ui/stagger-button";
import { Mail, AlertCircle, X, Gift, MessageCircle, Play, Pause, Volume2, VolumeX, Maximize } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { useWordsRotateIn, useLinesFadeIn, useMaskRollOut } from "@/hooks/use-gsap-animations";

export default function Spa() {
  const [showMaintenance, setShowMaintenance] = useState(true);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [volume, setVolume] = useState(0);
  const [showControls, setShowControls] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.5 });
  
  const heroTitleRef = useWordsRotateIn();
  const introHeadingRef = useWordsRotateIn();
  const introTextRef = useLinesFadeIn();
  const giftImageRef = useMaskRollOut();
  const giftHeadingRef = useWordsRotateIn();
  const giftTextRef = useLinesFadeIn();
  const vichyHeadingRef = useWordsRotateIn();
  const vichyTextRef = useLinesFadeIn();
  const hydroHeadingRef = useWordsRotateIn();
  const hydroTextRef = useLinesFadeIn();
  const hydroImageRef = useMaskRollOut();
  const packagesHeadingRef = useWordsRotateIn();
  const ctaHeadingRef = useWordsRotateIn();
  
  // Auto-play when section comes into view
  useEffect(() => {
    if (videoRef.current) {
      if (isInView) {
        videoRef.current.play().catch(() => {});
        setIsVideoPlaying(true);
      } else {
        videoRef.current.pause();
        setIsVideoPlaying(false);
      }
    }
  }, [isInView]);
  
  const togglePlay = () => {
    if (videoRef.current) {
      if (isVideoPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsVideoPlaying(!isVideoPlaying);
    }
  };
  
  const toggleMute = () => {
    if (videoRef.current) {
      if (isMuted) {
        videoRef.current.muted = false;
        videoRef.current.volume = volume > 0 ? volume : 0.5;
        setVolume(volume > 0 ? volume : 0.5);
      } else {
        videoRef.current.muted = true;
      }
      setIsMuted(!isMuted);
    }
  };
  
  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (videoRef.current) {
      videoRef.current.volume = newVolume;
      videoRef.current.muted = newVolume === 0;
      setIsMuted(newVolume === 0);
    }
  };
  
  const toggleFullscreen = () => {
    if (videoContainerRef.current) {
      if (!document.fullscreenElement) {
        videoContainerRef.current.requestFullscreen();
        setIsFullscreen(true);
      } else {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };
  
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  return (
    <>
      {/* Hero Section */}
      <div className="relative h-[70vh] w-full overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/attached_assets/spa/spa-woman-waterfall.jpg')" }}
        >
          <div className="absolute inset-0 bg-black/30" />
        </div>
        
        <div className="relative h-full container-large padding-global flex flex-col justify-center items-center text-center z-10 pt-20">
          <div>
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-xs uppercase tracking-widest text-white/80 mb-4 block"
            >
              Relax & Rejuvenate
            </motion.span>
            <h1 ref={heroTitleRef} className="heading-style-h1 text-white mb-6">Waterfall Spa</h1>
            <motion.div 
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
              className="w-24 h-1 bg-white/30 mx-auto origin-left" 
            />
          </div>
        </div>
      </div>

      {/* Maintenance Alert */}
      {showMaintenance && (
        <div className="bg-deep-teal text-white py-4 px-6 relative">
          <Container>
            <div className="flex items-start md:items-center justify-between gap-4">
              <div className="flex gap-3">
                <AlertCircle className="w-5 h-5 flex-shrink-0 mt-1 md:mt-0 text-sand" />
                <div>
                  <p className="font-medium">Be advised:</p>
                  <p className="text-sm opacity-90">The Waterfall Spa will be closed for maintenance 1st – 6th December. And will Re-open on the 7th December.</p>
                </div>
              </div>
              <button 
                onClick={() => setShowMaintenance(false)}
                className="text-white/70 hover:text-white transition-colors"
                aria-label="Dismiss maintenance notice"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </Container>
        </div>
      )}

      {/* Intro & Contact */}
      <Section className="bg-background">
        <Container size="large" className="text-center">
          <div className="space-y-8">
            <h2 ref={introHeadingRef} className="heading-style-h2 text-deep-teal">
              We are always happy to pre-book any treatments you would like to have prior to your arrival.
            </h2>
            <p ref={introTextRef} className="text-style-body text-muted-foreground">
              Just email and let us know the day and time you would like.
            </p>
            
            <div className="flex flex-wrap justify-center gap-6 md:gap-12 pt-4">
              <a href="mailto:spa@reflectionsonrarotonga.com" className="flex items-center gap-3 text-lg hover:text-primary transition-colors">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <Mail className="w-5 h-5" />
                </div>
                Mail to us
              </a>
              <a href="https://wa.me/68258645" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-lg hover:text-primary transition-colors">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <MessageCircle className="w-5 h-5" />
                </div>
                WhatsApp
              </a>
            </div>
          </div>
        </Container>
      </Section>

      {/* Gift Vouchers */}
      <Section className="bg-[#F5F2ED]">
        <Container>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div ref={giftImageRef} className="aspect-[4/3] overflow-hidden relative rounded-sm">
              <img 
                src="/attached_assets/spa/spa-waiting-room.webp" 
                alt="Waterfall Spa Interior" 
                className="w-full h-full object-cover scale-110"
              />
            </div>
            
            <div className="space-y-6">
              <div className="mb-8">
                <div className="flex items-center gap-3 text-primary mb-2">
                  <Gift className="w-6 h-6" />
                  <span className="uppercase tracking-widest text-xs font-medium">Gift Vouchers</span>
                </div>
              </div>
              
              <h2 ref={giftHeadingRef} className="heading-style-h2 text-deep-teal">Give the Gift of Relaxation</h2>
              <p ref={giftTextRef} className="text-style-body text-sm text-muted-foreground">
                Looking for a special gift for a friend or relative? Why not spoil them with some pampering during their holiday in Rarotonga! Waterfall Spa offers Vouchers for Spa Credit, as well as for individual treatments. Email us now for assistance with your gift voucher purchase.
              </p>
              <div className="pt-4">
                <StaggerButton 
                  text="Purchase Voucher" 
                  href="mailto:spa@reflectionsonrarotonga.com?subject=Gift Voucher Inquiry"
                  variant="dark"
                  className="w-auto px-8 py-4"
                />
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Vichy Shower Video Feature - Stacked Layout */}
      <div ref={sectionRef}>
        <Section className="bg-background">
          {/* Header Content - Centered */}
          <Container size="medium" className="text-center mb-12">
            <div>
              <span className="text-primary uppercase tracking-[0.3em] text-xs font-medium mb-6 block">Signature Treatment</span>
              <h2 ref={vichyHeadingRef} className="heading-style-h2 text-foreground mb-6">
                Vichy Shower Massage
              </h2>
              <p ref={vichyTextRef} className="text-muted-foreground text-lg leading-relaxed max-w-3xl mx-auto">
                Our Vichy Shower has seven adjustable shower jets to caress your body under an invigorating waterfall. Experience the sensation of floating as 50 litres of water per minute flows over your body, increasing blood circulation and soothing the nervous system.
              </p>
            </div>
          </Container>
          
          {/* Video Section - Full Width */}
          <Container size="large">
            <motion.div 
              ref={videoContainerRef}
              className="relative aspect-video w-full cursor-pointer overflow-hidden rounded-lg"
              onMouseEnter={() => setShowControls(true)}
              onMouseLeave={() => setShowControls(false)}
            >
              {/* Video Element */}
              <video
                ref={videoRef}
                className="absolute inset-0 w-full h-full object-cover"
                src="/images/spa-waterfall-video.mp4"
                poster="/attached_assets/spa/spa-woman-waterfall.webp"
                muted
                loop
                playsInline
                controlsList="nodownload"
                onContextMenu={(e) => e.preventDefault()}
                data-testid="video-vichy-shower"
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              
              {/* Custom Video Controls */}
              <AnimatePresence>
                {showControls && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ duration: 0.3 }}
                    className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/70 to-transparent"
                  >
                    <div className="flex items-center gap-4">
                      {/* Play/Pause Button */}
                      <button
                        onClick={togglePlay}
                        className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors"
                        data-testid="button-toggle-play"
                      >
                        {isVideoPlaying ? (
                          <Pause className="w-5 h-5 text-white fill-white" />
                        ) : (
                          <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                        )}
                      </button>
                      
                      {/* Volume Controls */}
                      <div className="flex items-center gap-3 flex-1">
                        <button
                          onClick={toggleMute}
                          className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-colors"
                          data-testid="button-toggle-mute"
                        >
                          {isMuted ? (
                            <VolumeX className="w-4 h-4 text-white" />
                          ) : (
                            <Volume2 className="w-4 h-4 text-white" />
                          )}
                        </button>
                        
                        {/* Volume Slider */}
                        <div className="relative w-24 md:w-32 group">
                          <input
                            type="range"
                            min="0"
                            max="1"
                            step="0.05"
                            value={isMuted ? 0 : volume}
                            onChange={handleVolumeChange}
                            className="w-full h-1 bg-white/30 rounded-full appearance-none cursor-pointer
                              [&::-webkit-slider-thumb]:appearance-none
                              [&::-webkit-slider-thumb]:w-3
                              [&::-webkit-slider-thumb]:h-3
                              [&::-webkit-slider-thumb]:rounded-full
                              [&::-webkit-slider-thumb]:bg-white
                              [&::-webkit-slider-thumb]:shadow-lg
                              [&::-webkit-slider-thumb]:cursor-pointer
                              [&::-webkit-slider-thumb]:transition-transform
                              [&::-webkit-slider-thumb]:hover:scale-125
                              [&::-moz-range-thumb]:w-3
                              [&::-moz-range-thumb]:h-3
                              [&::-moz-range-thumb]:rounded-full
                              [&::-moz-range-thumb]:bg-white
                              [&::-moz-range-thumb]:border-0
                              [&::-moz-range-thumb]:cursor-pointer"
                            data-testid="slider-volume"
                          />
                        </div>
                      </div>
                      
                      {/* Fullscreen Button */}
                      <button
                        onClick={toggleFullscreen}
                        className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-colors"
                        data-testid="button-fullscreen"
                      >
                        <Maximize className="w-4 h-4 text-white" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              
              {/* Center Play Button (when paused) */}
              <AnimatePresence>
                {!isVideoPlaying && !showControls && (
                  <motion.button
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    onClick={togglePlay}
                    className="absolute inset-0 flex items-center justify-center"
                    aria-label="Play video"
                  >
                    <div className="relative">
                      <motion.div
                        className="absolute inset-0 rounded-full bg-white/20"
                        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                      />
                      <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-all duration-300 hover:scale-110">
                        <Play className="w-7 h-7 md:w-8 md:h-8 text-deep-teal ml-1 fill-deep-teal" />
                      </div>
                    </div>
                  </motion.button>
                )}
              </AnimatePresence>
              
            </motion.div>
          </Container>
        </Section>
      </div>

      {/* Vichy Shower Extended Details */}
      <Section className="bg-background">
        <Container>
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div className="space-y-8">
              <div className="bg-sand/10 p-8 md:p-10 rounded-2xl border border-sand/20">
                <h3 className="heading-style-h4 text-deep-teal mb-6">Health Benefits</h3>
                <ul className="space-y-4">
                  {[
                    "Increasing the benefits of products recently absorbed by your skin",
                    "Reducing toxins and waste, improving your elimination system",
                    "Stimulating the skin drawing blood to the surface",
                    "Boosting your immune system",
                    "Hydrating your body through your skin",
                    "Reducing your stress response through skin nerve stimulation"
                  ].map((benefit, i) => (
                    <li key={i} className="flex gap-4 text-sm md:text-base text-foreground/70">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div className="space-y-8">
              <div>
                <h3 ref={hydroHeadingRef} className="heading-style-h3 text-deep-teal mb-6">Benefits of Hydrotherapy</h3>
                <p ref={hydroTextRef} className="text-style-body text-foreground/70 mb-6 leading-relaxed">
                  Hydrotherapy treatments improve your life quality by producing a large increase in blood and lymph circulation, strengthening your immune system, improving your metabolism and detoxifying your body.
                </p>
                <p className="text-style-body text-foreground/70 leading-relaxed border-l-2 border-sand pl-6 italic">
                  To improve your life quality we recommend you have regular treatments every 2 to 8 weeks.
                </p>
              </div>
              
              <div ref={hydroImageRef} className="aspect-[4/3] overflow-hidden rounded-2xl">
                <img 
                  src="/attached_assets/spa/spa-woman-shower.webp" 
                  alt="Vichy Shower Treatment" 
                  className="w-full h-full object-cover scale-110"
                />
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Menu Sections */}
      <Section className="bg-[#F5F2ED]">
        <Container>
          <div className="space-y-20">
            
            {/* Body Scrubs */}
            <div className="grid md:grid-cols-12 gap-8 md:gap-12">
              <div className="md:col-span-4">
                <div className="sticky top-32 md:top-40">
                  <h3 className="heading-style-h2 text-deep-teal mb-6">Body Scrubs</h3>
                  <p className="text-foreground/70 mb-6">
                    Our body scrubs combine pure scents to soothe the mind, while removing the outermost layer of dead skin, revealing soft supple, younger looking skin. Each treatment concludes with a relaxing vichy shower and application of nourishing body cream.
                  </p>
                </div>
              </div>
              <div className="md:col-span-8 grid gap-6">
                <MenuCard 
                  title="Organic Ginger & Cinnamon Salt Scrub"
                  desc="Ginger is warming, stimulating and grounding, it helps relieve aches and pains and regulates moisture on the skin. Cinnamon has a soothing calming effect on the body & mind."
                />
                <MenuCard 
                  title="Brown Sugar & Organic Lemon Scrub"
                  desc="Lemon firms and strengthens skin cells and tightens blood vessels. Its citrus properties balances out dry skin and is known to help smooth out cellulite. The aroma helps to clear the mind allowing you to go into a deep relaxed state."
                />
                <MenuCard 
                  title="Sea Salt, Jasmine & Vanilla Scrub"
                  desc="Sea salt is beneficial to the skin, it is universally accepted that sea salts can have a wonderful effect on circulation and metabolism. Combined with jasmine, this helps to moisturize weather exposed skin, and with a hint of vanilla to sooth the mind."
                />
                <MenuCard 
                  title="Sugar, Salt & Crushed Almond Scrub"
                  desc="Sugar is alpha-hydroxy rich to give you glowing skin, it also stimulates and circulates lymphatic fluids and moisturizes and restores skin cells. Almonds are especially effective for treating dry and sensitive skin."
                />
              </div>
            </div>

            <div className="w-full h-[1px] bg-black/5" />

            {/* Body Masks */}
            <div className="grid md:grid-cols-12 gap-8 md:gap-12">
              <div className="md:col-span-4">
                <div className="sticky top-32 md:top-40">
                  <h3 className="heading-style-h2 text-deep-teal mb-6">Body Masks</h3>
                  <p className="text-foreground/70 mb-6">
                    Body masks are designed to improve the texture and appearance of the skin by helping to rid the body of excess fluids and toxins. Both masks are applied in our Vichy Shower Room.
                  </p>
                </div>
              </div>
              <div className="md:col-span-8 grid gap-6">
                <MenuCard 
                  title="Seaweed Body Mask"
                  desc="You can think of a seaweed mask as a total body cleanser. It cleanses both inside and out. It will make your skin look and feel supple and smooth. It also stimulates circulation and allows you to have more energy."
                />
                <MenuCard 
                  title="Dead Sea Mineral Mud Mask"
                  desc="Better blood circulation, metabolism and a more relaxed nervous system are all supported by Dead Sea minerals. Mud from the Dead Sea contains minerals that heal wounds, wake up hair roots and eradicate dermatitis and dandruff."
                />
              </div>
            </div>

            <div className="w-full h-[1px] bg-black/5" />

             {/* Beauty Facials */}
             <div className="grid md:grid-cols-12 gap-8 md:gap-12">
              <div className="md:col-span-4">
                <div className="sticky top-32 md:top-40">
                  <h3 className="heading-style-h2 text-deep-teal mb-6">Beauty Facials</h3>
                </div>
              </div>
              <div className="md:col-span-8 grid gap-6">
                <MenuCard 
                  title="Silver Facial"
                  desc="The cooling qualities of pure silver gently and safely calms and soothes inflamed skin, leaving the skin feeling refreshed and rejuvenated."
                />
                <MenuCard 
                  title="Gold Facial"
                  desc="A perfect toning and stimulating facial with 24 carat gold leaves is safely massaged into the skin. Followed by a nurturing and moisturizing herbal face pack."
                />
                <MenuCard 
                  title="Vata Balancing Facial"
                  desc="A hydrating, nurturing and soothing facial designed to help counter dry and rough skin. Also reducing the appearance of fine lines and wrinkles."
                />
                <MenuCard 
                  title="Pitta Balancing Facial"
                  desc="For sensitive, oily or acne prone skin, this unique combination of herbal creams allows the skin to heal, encouraging cell renewal and providing a clearer more vibrant complexion."
                />
                <MenuCard 
                  title="Kapha Balancing Facial"
                  desc="This facial nourishes and promotes circulation reviving your skins natural glow, ideal for those with pigmentation, redness or puffiness."
                />
              </div>
            </div>

            <div className="w-full h-[1px] bg-black/5" />

            {/* Massages */}
            <div className="grid md:grid-cols-12 gap-8 md:gap-12">
              <div className="md:col-span-4">
                <div className="sticky top-32 md:top-40">
                  <h3 className="heading-style-h2 text-deep-teal mb-6">Massages</h3>
                  <p className="text-muted-foreground mb-6">
                    The multi-award winning Spa Team at Waterfall Spa offer some of the best massages in Rarotonga.
                    <br/><br/>
                    <span className="font-medium text-primary">**Advanced bookings are highly advised due to high demand**</span>
                  </p>
                  <div className="mt-8 aspect-[4/3] rounded-sm overflow-hidden hidden md:block">
                    <img 
                      src="/attached_assets/spa/spa-woman-laying-down.webp" 
                      alt="Relaxing Massage" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
              <div className="md:col-span-8 grid gap-6">
                <MenuCard 
                  title="Relaxation Massage"
                  desc="A smooth flowing massage that induces deep relaxation, improves circulation and ultimately relieves muscular tension. The ultimate stress reliever!"
                />
                <MenuCard 
                  title="Warm Stone Massage"
                  desc="Heat therapy is applied using water heated basalt stones to accomplish complete relaxation and release of tired overworked muscles."
                />
                <MenuCard 
                  title="Aromatherapy Massage"
                  desc="A full body Swedish massage using a tailored blend of essential oils to provide a total relaxation experience through the sense of smell."
                />
                <MenuCard 
                  title="Deep Tissue Massage"
                  desc="A deep tissue massage mixed with Neuromuscular therapy and tripper point therapy. Specifically used for pain relief and postural alignment."
                />
                <MenuCard 
                  title="Natural Water Massage (Vichy Shower)"
                  desc="This is the ultimate relaxation experience. Enjoy a full or half body Swedish massage whilst having natural water cascading over the entire body."
                />
                 <MenuCard 
                  title="Pregnancy Massage"
                  desc="Gentle massage that helps calm the discomforts of pregnancy. Ease your aching muscles and give your baby and yourself a special experience. Available for 2nd/3rd trimester."
                />
                <MenuCard 
                  title="Couples Massage"
                  desc="Massage can be even more enjoyable when shared, so relax and enjoy time together in our candlelit therapy room for two. Finish off with a glass of bubbly or juice."
                />
                 <MenuCard 
                  title="Herbal Massage"
                  desc="Herbal compress massage aids emotional well being while soothing aching muscles and stiff joints. A muslin cloth is infused with herbs and spices."
                />
                <MenuCard 
                  title="Foot Reflexology"
                  desc="The application of appropriate pressure to specific points on the feet which correspond to different body organs and systems."
                />
              </div>
            </div>

          </div>
        </Container>
      </Section>

      {/* Packages Section */}
      <Section className="relative overflow-hidden py-24">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat fixed-background"
          style={{ backgroundImage: "url('/attached_assets/spa/spa-woman-with-rocks.jpg')" }}
        >
           <div className="absolute inset-0 bg-deep-teal/95 mix-blend-multiply" />
           <div className="absolute inset-0 bg-black/50" />
        </div>
        
        <Container className="relative z-10 text-white">
          <div className="text-center mb-16">
             <span className="text-xs uppercase tracking-widest text-white/80 mb-4 block">Indulge Together</span>
             <h2 ref={packagesHeadingRef} className="heading-style-h2 mb-6 text-white">Spa Packages</h2>
             <div className="w-16 h-[1px] bg-white/30 mx-auto" />
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <PackageCard 
              title="COUPLES MASSAGE"
              meta="60 mins / $300 (for 2)"
              desc="Massage can be even more enjoyable when shared, so relax & enjoy time together in our candlelit therapy room for two. Finish off with a glass of bubbly or juice. (Relaxation, Aromatherapy or Warm Stone)"
            />
            <PackageCard 
              title="ESCAPE TOGETHER"
              meta="2 1/2 hours / $550 (for 2)"
              desc="Enjoy a Balancing Facial for her & a Body Scrub for him, followed by a 60 min couples massage & a glass of bubbly or juice."
            />
            <PackageCard 
              title="ESCAPE FOR THE GIRLS"
              meta="2 1/4 hours / $520 (for 2)"
              desc="Relax and enjoy some 'time out' for mum and daughter or two friends. Includes a Balancing facial and 60 min relaxation massage each. A glass of bubbly or sparkling juice to finish."
            />
            <PackageCard 
              title="HALF~DAY ESCAPE"
              meta="2 1/2 hours / $300"
              desc="OPTION A: Polynesian Body Scrub + 90 min Warm Stone Massage. OPTION B: Polynesian Mask + 60 min Aromatherapy Massage. Finished with bubbly/juice."
            />
            <PackageCard 
              title="TEEN PAMPER PACKAGE"
              meta="1 1/4 hours / $150"
              desc="Designed for young girls in their early teens. Includes foot bath, 30 min gentle massage and mini facial then a glass of sparkling juice."
            />
            <PackageCard 
              title="ULTIMATE ESCAPE"
              meta="3 1/2 hours / $420"
              desc="Includes a Balancing Facial followed by a Body Scrub or Mask and then your choice of 60 min massage. Finish with a glass of bubbly or juice and your personal spa gift."
            />
          </div>

          <div className="mt-16 text-center">
            <StaggerButton 
              text="Download Full Spa Menu" 
              href="/attached_assets/Waterfall Spa Brochure.pdf"
              target="_blank"
              variant="light"
              className="w-auto px-8 py-4"
            />
          </div>
        </Container>
      </Section>

      {/* Final CTA */}
      <Section className="bg-background py-24">
        <Container className="text-center max-w-3xl mx-auto">
          <h2 ref={ctaHeadingRef} className="heading-style-h2 text-deep-teal mb-6">Ready to Relax?</h2>
          <p className="text-style-body text-foreground/70 mb-8">
            We are always happy to pre-book any treatments you would like to have prior to your arrival. Just email and let us know the day and time you would like.
          </p>
          <StaggerButton 
            text="Book Treatment" 
            href="mailto:spa@reflectionsonrarotonga.com"
            variant="dark"
            className="w-auto px-10 py-5"
          />
        </Container>
      </Section>
    </>
  );
}

function MenuCard({ title, desc }: { title: string, desc: string }) {
  return (
    <div className="bg-white p-6 md:p-8 rounded-sm border border-black/5 hover:border-primary/20 transition-colors">
      <p className="heading-style-h4 text-deep-teal mb-3">{title}</p>
      <p className="text-style-body text-foreground/70 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}

function PackageCard({ title, meta, desc }: { title: string, meta: string, desc: string }) {
  return (
    <div className="bg-white/5 border border-white/10 hover:bg-white/10 transition-colors overflow-hidden flex flex-col h-full">
      <div className="p-6 md:p-8 flex-1">
        <p className="text-lg md:text-xl font-serif font-medium text-white mb-3">{title}</p>
        <p className="text-white/90 font-light leading-relaxed text-sm">{desc}</p>
      </div>
      <div className="border-t border-white/10 px-6 md:px-8 py-3 bg-white/5">
        <span className="text-sand uppercase tracking-[0.15em] text-xs font-medium">{meta}</span>
      </div>
    </div>
  );
}
