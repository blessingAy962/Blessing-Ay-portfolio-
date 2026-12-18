import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowDown, Facebook, Instagram, Mail } from 'lucide-react';
import { VideoStack } from './components/VideoStack';
import { HandDrawnDoodles } from './components/HandDrawnDoodles';
import { YouTubeAutoPlayer } from './components/YouTubeAutoPlayer';
import { TypewriterIntro } from './components/TypewriterIntro';
import { CommunitySection } from './components/CommunitySection';
import { HireSection } from './components/HireSection';

export default function App() {
  const portraitImg = "https://lh3.googleusercontent.com/d/1PCAefzKHwB1ULlcm7D1LvovpYNUlhYSS=w1000";
  const aboutImg = "https://lh3.googleusercontent.com/d/11smVodbiHYPB99tQJhmWzylG34S29IR2=w900";
  const [showScrollDown, setShowScrollDown] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setShowScrollDown(true);
  }, []);

  const scrollToAbout = () => {
    document.getElementById('about-me')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative w-full min-h-screen bg-[#B47309] text-black font-sans overflow-x-hidden select-none">
      {/* SECTION 1: HERO VIEWPORT */}
      <div className="w-full min-h-[100svh] sm:min-h-[min(100svh,880px)] flex flex-col justify-between p-4 sm:p-10 relative overflow-hidden">
        {/* Hand-Drawn Background Doodles and Webs scoped cleanly to the Hero front */}
        <HandDrawnDoodles />

        {/* Main Container Wrapper to keep desktop view looking as balanced and cohesive as the mobile view */}
        <div className="w-full max-w-5xl mx-auto flex-1 flex flex-col justify-between relative z-10">
          
          {/* 1. Header Area: Clean, space-separated with social media icons */}
          <header className="w-full flex items-start justify-between z-20">
            <div className="flex flex-col gap-1.5">
              <span className="font-sans font-black text-xl sm:text-2xl tracking-tighter uppercase leading-none">
                Blessing Ay
              </span>
              {/* Minimalist Black Social Media Icon Rows closely nested below */}
              <div className="flex items-center gap-3.5 sm:gap-4 text-black pt-0.5">
                <a href="https://www.facebook.com/share/1EbFGnwpvQ/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:opacity-75 transition-opacity duration-200">
                  <Facebook className="w-4 h-4 sm:w-[18px] sm:h-[18px] stroke-[2.2]" />
                </a>
                <a href="https://www.instagram.com/bless.ingay?jplx=OGxyMjh3NHh5azF0" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:opacity-75 transition-opacity duration-200">
                  <Instagram className="w-4 h-4 sm:w-[18px] sm:h-[18px] stroke-[2.2]" />
                </a>
                <a href="https://www.tiktok.com/@blessing_ay4?_r=1&_t=ZS-9CKjZsqRURU" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="hover:opacity-75 transition-opacity duration-200">
                  <svg className="w-4 h-4 sm:w-[18px] sm:h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                  </svg>
                </a>
                <a href="mailto:ayodeleolamiposi12@gmail.com" aria-label="Email" className="hover:opacity-75 transition-opacity duration-200">
                  <Mail className="w-4 h-4 sm:w-[18px] sm:h-[18px] stroke-[2.2]" />
                </a>
              </div>
            </div>
            <button 
              onClick={scrollToAbout}
              className="px-4 py-1.5 bg-black text-[#B47309] text-xs font-bold rounded-full uppercase tracking-widest hover:bg-neutral-900 transition-colors cursor-pointer"
            >
              ABOUT —
            </button>
          </header>

          {/* 2. Main Composition: Balanced 2-Column Editorial Layout (Zero Overlap, Clean Black Frame) */}
          <div className="relative flex-1 w-full grid grid-cols-12 items-center gap-3 sm:gap-10 py-4 sm:py-8 z-10">
            
            {/* Left Column: Intro Copy, 3-Photo Stack, and Scroll Down */}
            <div className="col-span-6 sm:col-span-7 flex flex-col justify-between h-full sm:h-auto sm:justify-center sm:gap-6 pt-2 sm:pt-0 z-20">
              <TypewriterIntro onComplete={handleIntroComplete} />

              <VideoStack />

              {/* Elegant Animated Scroll Down Button */}
              <div className="relative z-10 pt-2 sm:pt-0 min-h-[42px]">
                <AnimatePresence>
                  {showScrollDown && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <button 
                        onClick={scrollToAbout}
                        className="group flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 bg-black text-[#B47309] rounded-full text-[10px] sm:text-[11px] font-mono font-bold tracking-widest uppercase hover:bg-neutral-900 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer shadow-md shadow-black/10"
                      >
                        <span>SCROLL DOWN</span>
                        <motion.div
                          animate={{ y: [0, 3, 0] }}
                          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                        >
                          <ArrowDown className="w-3.5 h-3.5 text-[#B47309]" />
                        </motion.div>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Right Column: Crisp Black-Framed Editorial Portrait (Zero Cut-off Edges) */}
            <div className="col-span-6 sm:col-span-5 flex items-end sm:items-center justify-end h-full sm:h-auto pb-1 sm:pb-0 z-10">
              <div className="relative w-full h-[54svh] min-h-[300px] max-h-[460px] sm:h-auto sm:min-h-0 sm:max-h-none sm:max-w-[400px]">
                {/* Crisp Offset Black Architectural Accent Line/Plate */}
                <div className="absolute inset-0 bg-black translate-x-1.5 translate-y-1.5 sm:translate-x-2.5 sm:translate-y-2.5 rounded-xl sm:rounded-2xl" />
                
                {/* Bounded Portrait Card with crisp 2px black hairline */}
                <div className="relative w-full h-full sm:aspect-[3/4] rounded-xl sm:rounded-2xl overflow-hidden border-2 border-black bg-[#121212]">
                  <img
                    src={portraitImg}
                    alt="Blessing Ay Portrait"
                    decoding="async"
                    fetchPriority="high"
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>

          </div>

          {/* 4. Footer Area: Crisp hairline rule, quote & 2027 year */}
          <footer className="w-full flex items-end justify-between gap-4 z-20 font-mono pt-3 border-t border-black/15">
            <div className="flex flex-col gap-0.5 select-text">
              <span className="text-[9px] sm:text-[10px] tracking-widest font-bold uppercase text-black/65">
                Blessing’s Popular Quote
              </span>
              <span className="font-sans text-[11px] sm:text-xs font-bold tracking-tight text-black">
                “Use AI now before AI uses you.”
              </span>
            </div>
            <span className="text-[10px] sm:text-xs font-bold tracking-wider shrink-0">© 2027</span>
          </footer>

        </div>
      </div>

      {/* SECTION 2: COMPREHENSIVE ABOUT ME SECTION */}
      <section 
        id="about-me" 
        className="w-full py-20 sm:py-32 relative border-t border-black/15 bg-[#B47309] z-10 px-4 sm:px-12 [content-visibility:auto] [contain-intrinsic-size:900px]"
      >
        <div className="w-full max-w-5xl mx-auto">
          
          {/* Section Section Header */}
          <div className="mb-12 sm:mb-20">
            <span className="font-mono text-xs font-black tracking-widest uppercase bg-black text-[#B47309] px-3 py-1 rounded-full">
              ABOUT ME
            </span>
          </div>

          {/* Main 2-Column Responsive Layout */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-start">
            
            {/* Left Column: Premium Art-Directed Photo Frame */}
            <div className="md:col-span-5 relative w-full group">
              {/* Backing decorative offset black card for high-end look */}
              <div className="absolute inset-0 bg-black translate-x-3 translate-y-3 rounded-2xl transition-transform group-hover:translate-x-1.5 group-hover:translate-y-1.5 duration-300" />
              
              {/* Main Photo Card Container */}
              <div className="relative aspect-[3/4] w-full bg-[#121212] rounded-2xl overflow-hidden border-2 border-black shadow-lg">
                <img 
                  src={aboutImg} 
                  alt="Ayodele Blessing Olamiposi" 
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              {/* Little vector details under photo */}
              <div className="mt-6 flex items-center justify-between font-mono text-[10px] font-bold text-black/80">
                <span>AYODELE BLESSING OLAMIPOSI</span>
                <span>CREATIVE DIRECTOR / FOUNDER</span>
              </div>
            </div>

            {/* Right Column: Compelling, Handcrafted Editorial Personal Story */}
            <div className="md:col-span-7 flex flex-col space-y-8 select-text">
              
              {/* Massive requested quote opening statement */}
              <h2 className="font-serif italic text-2xl sm:text-3xl md:text-4xl text-black leading-tight tracking-tight font-extrabold">
                “As a Creative Director, I discovered that artificial intelligence isn’t just a suite of automated tools. It is an entirely new creative medium.”
              </h2>

              {/* Story Narrative */}
              <div className="space-y-6 font-sans text-sm sm:text-base text-black/90 font-medium leading-relaxed">
                
                <p>
                  For over two years, Ayodele Blessing Olamiposi (widely recognized as <strong>Blessing Ay</strong>) has explored the deep layers of the AI space, transforming raw technological power into vivid stories, visual art, digital products, and cinematic experiences.
                </p>

                <p>
                  What started innocently as writing experimental AI-driven stories quickly ignited a deeper, all-consuming passion for creative technology and cognitive systems. Today, Blessing operates as an independent force in emerging tech, building bridges between high-end aesthetic storytelling and advanced AI integration. Along the way, he has designed and produced hundreds of high-concept AI videos, collaborating with creative brands, international clients, and forward-thinking companies worldwide.
                </p>

                <p>
                  This insatiable urge to build and push the boundaries of what is possible eventually led Blessing to found <strong>Auratech</strong>, a technology company dedicated to creating cutting-edge tools, platforms, and workflows around machine learning. Under Auratech’s umbrella, he designed and engineered <strong>KRON SCRIPT AI</strong>—a premium AI-assisted platform custom-tailored to accelerate and elevate creative execution for modern digital artists, copywriters, and content creators.
                </p>

                <p>
                  As an independent Creative Director, Blessing’s professional work seamlessly bridges concept development, visual direction, advertising, product UI design, and emerging technology. He remains entirely self-taught, self-built, and continuously driven by intense experimentation.
                </p>

                <p className="font-semibold text-black pt-2">
                  His ultimate ambition is to help lead AI education and creative technology forward, providing a robust conceptual foundation for the next generation of creative minds, bold startup founders, and forward-thinking developers.
                </p>

                {/* Handcrafted signoff signature */}
                <div className="pt-8 flex flex-col space-y-1">
                  <span className="font-serif italic text-lg font-black tracking-tight text-black">
                    Blessing Ay.
                  </span>
                  <span className="font-mono text-[10px] font-bold text-black/60 uppercase tracking-widest">
                    Self-taught. Self-built. Still building.
                  </span>
                </div>

              </div>

              {/* Quick Metadata highlights in high-contrast capsule blocks */}
              <div className="pt-10 flex flex-wrap gap-2.5">
                <span className="px-3.5 py-1.5 bg-black text-[#B47309] rounded-full text-[10px] font-mono font-bold tracking-widest uppercase">
                  FOUNDER @ AURATECH
                </span>
                <a 
                  href="https://kronscriptai.online/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="px-3.5 py-1.5 bg-white text-black border border-black rounded-full text-[10px] font-mono font-bold tracking-widest uppercase shadow-sm hover:bg-neutral-100 transition-all cursor-pointer inline-flex items-center gap-1 hover:scale-[1.02]"
                >
                  PRODUCT: KRON SCRIPT AI
                </a>
                <span className="px-3.5 py-1.5 bg-black/10 text-black rounded-full text-[10px] font-mono font-bold tracking-widest uppercase">
                  2+ YEARS CREATIVE TECH
                </span>
              </div>

            </div>

          </div>

          {/* Section Footer */}
          <div className="mt-24 pt-8 border-t border-black/10 flex items-center justify-between font-mono text-[10px] font-bold text-black/50">
            <span>SCROLL TO TOP</span>
            <button 
              onClick={scrollToTop}
              className="px-4 py-2 bg-black text-[#B47309] rounded-full uppercase tracking-wider hover:bg-neutral-900 transition-all cursor-pointer"
            >
              UP ▲
            </button>
          </div>

        </div>
      </section>

      {/* SECTION 3: MY WORKS (CINEMATIC LUXURY DESIGN WITH AUTOPLAYING NO-UI VIDEO) */}
      <section 
        id="my-works" 
        className="w-full py-20 sm:py-32 bg-black text-white relative border-t border-white/10 z-10 px-4 sm:px-12 [content-visibility:auto] [contain-intrinsic-size:700px]"
      >
        <div className="w-full max-w-5xl mx-auto">
          
          {/* Section Header */}
          <div className="mb-12 sm:mb-20">
            <span className="font-mono text-xs font-black tracking-widest uppercase bg-white text-black px-3 py-1 rounded-full">
              MY WORKS
            </span>
          </div>

          {/* Main 2-Column Responsive Layout */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-center">
            
            {/* Left Column: Grammatically Enhanced Editorial Narrative & Call-to-action */}
            <div className="md:col-span-6 flex flex-col space-y-6 select-text">
              <h3 className="font-serif italic text-3xl sm:text-4xl text-amber-400 leading-tight tracking-tight font-extrabold">
                Cinematic Stories. Directed with Precision.
              </h3>
              
              <div className="space-y-4 font-sans text-sm sm:text-base text-neutral-300 leading-relaxed font-medium">
                <p>
                  I have crafted high-impact videos and cinematic advertisements for prominent brands, including promotional films, commercial campaigns, and creative digital media. Every video showcased here is fully owned and produced by me, serving as curated director’s cuts from my broader portfolio.
                </p>
                <p className="text-amber-400/90 font-semibold border-l-2 border-amber-400 pl-4">
                  Explore my social media channels to view more of my commercial work and full portfolio reels.
                </p>
              </div>

              {/* Quick social links row */}
              <div className="pt-4 flex items-center gap-4 text-xs font-mono tracking-widest uppercase font-bold text-neutral-400">
                <a href="https://www.instagram.com/bless.ingay?jplx=OGxyMjh3NHh5azF0" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors duration-200">
                  INSTAGRAM →
                </a>
                <span>•</span>
                <a href="https://www.tiktok.com/@blessing_ay4?_r=1&_t=ZS-9CKjZsqRURU" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors duration-200">
                  TIKTOK →
                </a>
              </div>
            </div>

            {/* Right Column: Autoplay, No-UI 16:9 Cinematic Video Display */}
            <div className="md:col-span-6 flex flex-col items-center justify-center space-y-3">
              
              {/* Text Label above video */}
              <div className="w-full flex items-center justify-start font-mono text-[10px] font-bold tracking-widest text-neutral-400 uppercase">
                <span>VIDEO</span>
              </div>

              {/* Bounded elegant cinematic 16:9 frame with UI edges cropped cleanly */}
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-neutral-950">
                <YouTubeAutoPlayer videoId="EW6pONDdWWE" />
              </div>
            </div>

          </div>

          {/* Section Footer */}
          <div className="mt-24 pt-8 border-t border-white/10 flex items-center justify-between font-mono text-[10px] font-bold text-neutral-500">
            <span>SCROLL TO TOP</span>
            <button 
              onClick={scrollToTop}
              className="px-4 py-2 bg-white text-black rounded-full uppercase tracking-wider hover:bg-neutral-200 transition-all cursor-pointer"
            >
              UP ▲
            </button>
          </div>

        </div>
      </section>

      {/* SECTION 4: PRIVATE PAID COMMUNITY */}
      <CommunitySection onScrollToTop={scrollToTop} />

      {/* SECTION 5: HIRE ME NOW */}
      <HireSection onScrollToTop={scrollToTop} />

    </div>
  );
}
