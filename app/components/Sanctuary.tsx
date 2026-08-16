"use client";
import { useEffect, useRef } from "react";

export default function Sanctuary() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.classList.add("animate-on-scroll-visible");
      },
      { threshold: 0.05 }
    );
    el.classList.add("animate-on-scroll-hidden");
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="sanctuary" className="relative py-[120px] overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/6739958/pexels-photo-6739958.jpeg?w=1920&h=1080&fit=crop"
          alt="The Sanctuary Interior"
          className="w-full h-full object-cover grayscale opacity-40"
        />
      </div>
      <div ref={ref} className="relative z-10 max-w-[1920px] mx-auto px-6 lg:px-10 text-center space-y-12">
        <div>
          <span className="text-xs uppercase tracking-[0.6em] text-white/60 mb-6 block font-light">The Environment</span>
          <h2 className="text-5xl md:text-7xl lg:text-9xl font-bold tracking-tighter">BEYOND<br />THE PHYSICAL.</h2>
        </div>
        <div className="pt-12">
          <a href="#" className="inline-flex items-center gap-4 group">
            <span className="text-xs uppercase tracking-[0.3em] font-bold border-b border-white/40 pb-2 group-hover:border-white transition-all">
              Tour the Sanctuary
            </span>
            <svg className="w-6 h-6 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
