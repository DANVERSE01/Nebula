import { useEffect, useState } from 'react';

/**
 * Hero Section Component
 * Design: Full-screen hero with animated column reveals and interactive text
 * - Column-based grid animation with staggered delays
 * - Interactive text hover effects (orange color swap)
 * - Radial gradient background
 * - Badge with pulse animation
 */
export default function HeroSection() {
  const [animateOnScroll, setAnimateOnScroll] = useState(false);

  useEffect(() => {
    // Initialize scroll animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -5% 0px' }
    );

    document.querySelectorAll('.animate-on-scroll').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="min-h-screen flex flex-col md:pt-20 overflow-hidden w-full pt-32 relative items-center justify-center" style={{
      maskImage: 'linear-gradient(180deg, transparent, black 0%, black 95%, transparent)',
      WebkitMaskImage: 'linear-gradient(180deg, transparent, black 0%, black 95%, transparent)',
    }}>
      {/* Background Effects */}
      <div className="absolute inset-0 -z-20">
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[120%] h-[80%] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/10 via-zinc-900/20 to-black"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
      </div>

      {/* Grid/Curtain Structure with Column-by-Column Clip Animation */}
      <div className="absolute inset-0 w-full h-full grid grid-cols-1 md:grid-cols-7 gap-0 -z-10 pointer-events-none">
        <div className="relative h-full hidden md:block border-r border-white/5 col-anim delay-1">
          <div className="absolute bottom-0 left-0 right-0 bg-black h-[75%] border-t border-white/10 shadow-[0_-20px_60px_-10px_rgba(0,0,0,0.8)]"></div>
        </div>
        <div className="relative h-full hidden md:block border-r border-white/5 col-anim delay-2">
          <div className="absolute bottom-0 left-0 right-0 bg-black h-[65%] border-t border-white/10 shadow-[0_-20px_60px_-10px_rgba(0,0,0,0.8)]"></div>
        </div>
        <div className="relative h-full hidden md:block border-r border-white/5 col-anim delay-3">
          <div className="absolute bottom-0 left-0 right-0 bg-black h-[55%] border-t border-white/10 shadow-[0_-20px_60px_-10px_rgba(0,0,0,0.8)]"></div>
        </div>
        <div className="relative h-full border-r border-white/5 md:border-none col-anim delay-4">
          <div className="absolute bottom-0 left-0 right-0 bg-black h-[45%] border-t border-white/10 shadow-[0_-20px_60px_-10px_rgba(0,0,0,0.8)]"></div>
          <div className="absolute top-[20%] left-0 right-0 h-[30%] bg-gradient-to-b from-white/5 to-transparent pointer-events-none"></div>
        </div>
        <div className="relative h-full hidden md:block border-l border-white/5 col-anim delay-5">
          <div className="absolute bottom-0 left-0 right-0 bg-black h-[55%] border-t border-white/10 shadow-[0_-20px_60px_-10px_rgba(0,0,0,0.8)]"></div>
        </div>
        <div className="relative h-full hidden md:block border-l border-white/5 col-anim delay-6">
          <div className="absolute bottom-0 left-0 right-0 bg-black h-[65%] border-t border-white/10 shadow-[0_-20px_60px_-10px_rgba(0,0,0,0.8)]"></div>
        </div>
        <div className="relative h-full hidden md:block border-l border-white/5 col-anim delay-7">
          <div className="absolute bottom-0 left-0 right-0 bg-black h-[75%] border-t border-white/10 shadow-[0_-20px_60px_-10px_rgba(0,0,0,0.8)]"></div>
        </div>
      </div>

      {/* Content Container */}
      <div className="text-center max-w-5xl z-10 mt-24 mr-auto mb-24 ml-auto pr-6 pl-6 relative">
        {/* Badge */}
        <div className="[animation:fadeSlideIn_1s_ease-out_0.8s_both] animate-on-scroll inline-flex transition-transform hover:scale-105 cursor-pointer group bg-gradient-to-br from-white/10 to-white/0 rounded-full mb-10 pt-1.5 pr-3 pb-1.5 pl-3 backdrop-blur-sm gap-x-2 gap-y-2 items-center border border-white/10">
          <span className="flex h-1.5 w-1.5 rounded-full bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.5)] group-hover:animate-pulse"></span>
          <span className="text-xs font-medium text-orange-100/80 tracking-wide group-hover:text-white transition-colors">
            New release: Nebula Protocol v2.0
          </span>
        </div>

        {/* Heading with Interactive Text */}
        <h1 className="[animation:fadeSlideIn_1s_ease-out_1s_both] animate-on-scroll flex flex-wrap justify-center gap-x-[0.25em] gap-y-2 leading-[1.1] md:text-8xl text-6xl font-medium tracking-tighter font-manrope mb-8">
          <span className="inline-flex bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/50 opacity-60">
            Scale
          </span>

          <span className="group inline-flex flex-wrap justify-center gap-x-[0.25em] cursor-pointer select-none">
            {/* Interactive word: your protocol */}
            <InteractiveWord word="your" />
            <InteractiveWord word="protocol" />
          </span>
        </h1>

        {/* Subheading */}
        <p className="[animation:fadeSlideIn_1s_ease-out_1.2s_both] animate-on-scroll text-lg md:text-xl text-zinc-400 font-sans leading-relaxed max-w-2xl mx-auto mb-12">
          Nebula is a Web3 infrastructure platform that enables protocols to scale securely and efficiently. Deploy your blockchain with confidence.
        </p>

        {/* CTA Button */}
        <div className="[animation:fadeSlideIn_1s_ease-out_1.4s_both] animate-on-scroll">
          <button className="shiny-cta">
            <span>Get Started</span>
          </button>
        </div>
      </div>

      {/* Bottom Stats Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 px-4 mt-auto pb-12">
        <div className="flex items-center gap-4">
          <div className="flex -space-x-3">
            <img className="w-8 h-8 rounded-full border-2 border-zinc-950" src="https://i.pravatar.cc/100?img=1" alt="User" />
            <img className="w-8 h-8 rounded-full border-2 border-zinc-950" src="https://i.pravatar.cc/100?img=2" alt="User" />
            <img className="w-8 h-8 rounded-full border-2 border-zinc-950" src="https://i.pravatar.cc/100?img=3" alt="User" />
            <div className="w-8 h-8 rounded-full border-2 border-zinc-950 bg-zinc-800 flex items-center justify-center text-[10px] font-bold text-orange-500">
              +
            </div>
          </div>
          <p className="text-xs font-medium text-zinc-500">from 2,000+ protocols</p>
        </div>

        <button className="group flex items-center gap-2 pl-6 pr-2 py-2 rounded-full bg-zinc-900 border border-white/10 hover:border-white/20 hover:bg-zinc-800 transition-all duration-300">
          <span className="text-sm font-medium text-zinc-300 group-hover:text-white">Read all success stories</span>
          <div className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center transition-transform group-hover:rotate-45">
            <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 18L18 6m0 0H9m9 0v9"></path>
            </svg>
          </div>
        </button>
      </div>
    </section>
  );
}

/**
 * Interactive Word Component
 * Animates text color on hover with staggered character delays
 */
function InteractiveWord({ word }: { word: string }) {
  return (
    <span className="inline-flex">
      {word.split('').map((char, idx) => (
        <span key={idx} className="relative inline-block overflow-hidden h-[1.1em]">
          <span
            className="block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/50"
            style={{ transitionDelay: `${idx * 25}ms` }}
          >
            {char}
          </span>
          <span
            className="absolute top-0 left-0 block translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 text-orange-400"
            style={{ transitionDelay: `${idx * 25}ms` }}
          >
            {char}
          </span>
        </span>
      ))}
    </span>
  );
}
