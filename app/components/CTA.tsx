"use client";
import { useEffect, useRef } from "react";

export default function CTA() {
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
    <section id="join" className="py-[120px] px-6 lg:px-10 bg-black relative overflow-hidden">
      <div className="max-w-[1920px] mx-auto text-center space-y-12">
        <div ref={ref} className="max-w-4xl mx-auto space-y-8">
          <h2 className="text-5xl md:text-7xl font-bold leading-tight">
            YOUR EVOLUTION<br />BEGINS IN THE DARK.
          </h2>
          <p className="text-lg font-light text-white/40 max-w-xl mx-auto">
            Request your invitation to the most exclusive performance community in the world.
          </p>

          <form className="flex flex-col md:flex-row gap-4 mt-12" onSubmit={(e) => { e.preventDefault(); }}>
            <input
              type="email"
              placeholder="ENTER YOUR EMAIL"
              className="flex-grow bg-transparent border-b border-white/20 py-4 px-2 text-sm uppercase tracking-widest focus:outline-none focus:border-white transition-colors"
            />
            <button type="submit" className="bg-white text-black px-12 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-opacity-90 transition-all">
              Inquire
            </button>
          </form>
        </div>
      </div>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-32 bg-gradient-to-t from-white/20 to-transparent" />
    </section>
  );
}
