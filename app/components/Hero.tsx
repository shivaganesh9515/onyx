"use client";
import { useEffect, useRef } from "react";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("animate-on-scroll-visible");
        }
      },
      { threshold: 0.1 }
    );
    el.classList.add("animate-on-scroll-hidden");
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="hero-component" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="https://images.pexels.com/photos/29825235/pexels-photo-29825235.jpeg?w=1920&h=1080&fit=crop"
          alt="Dark moody fitness sanctuary"
          className="w-full h-full object-cover animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1920px] mx-auto px-6 lg:px-10 pt-20">
        <div ref={ref} className="space-y-8">
          <div className="inline-flex items-center gap-3">
            <span className="w-12 h-[1px] bg-white/40" />
            <span className="text-xs uppercase tracking-[0.5em] text-white/60 font-light">Performance Sanctuary</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-[110px] font-bold leading-[0.9] max-w-[1000px] tracking-tighter">
            ENGINEERING<br />
            <span className="text-white/20 text-outline">HUMAN PEAK.</span>
          </h1>

          <p className="text-xl md:text-2xl font-light text-white/60 max-w-xl leading-relaxed">
            Beyond fitness. We provide the atmospheric precision and elite discipline required for true physical evolution. Join the order of the disciplined.
          </p>

          <div className="pt-8 flex flex-wrap gap-6">
            <a href="#membership" className="inline-flex items-center justify-center bg-white text-black px-12 py-4 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-opacity-90 transition-all duration-300">
              Request Invitation
            </a>
            <a href="#training" className="inline-flex items-center justify-center border-[0.8px] border-white/40 px-12 py-4 rounded-full text-sm font-light uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300">
              The Experience
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
