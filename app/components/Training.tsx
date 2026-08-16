"use client";
import { useEffect, useRef } from "react";

const protocols = [
  {
    number: "Protocol I",
    title: "HYPER-STRENGTH",
    description: "Neurological adaptation and raw power development using minimalist compound movements.",
    image: "https://images.pexels.com/photos/11058382/pexels-photo-11058382.jpeg?w=600&h=800&fit=crop",
  },
  {
    number: "Protocol II",
    title: "KINETIC FLOW",
    description: "Unlocking athletic mobility through controlled spatial awareness and isometric tension.",
    image: "https://images.pexels.com/photos/18886515/pexels-photo-18886515.jpeg?w=600&h=800&fit=crop",
  },
  {
    number: "Protocol III",
    title: "METABOLIC NOIR",
    description: "High-intensity conditioning designed to burn through limits and forge cardiovascular resilience.",
    image: "https://images.pexels.com/photos/8745637/pexels-photo-8745637.jpeg?w=600&h=800&fit=crop",
  },
];

export default function Training() {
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
    <section id="training" className="py-[120px] px-6 lg:px-10 bg-black">
      <div className="max-w-[1920px] mx-auto">
        <div ref={ref} className="flex flex-col lg:flex-row justify-between items-end gap-8 mb-20">
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-[0.4em] text-white/40 font-bold">02 — Training</span>
            <h2 className="text-4xl md:text-5xl font-bold">THE REPERTOIRE.</h2>
          </div>
          <p className="text-white/40 font-light max-w-sm mb-2">
            A curated selection of performance protocols tailored for the elite.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-0.5 bg-white/5 border border-white/5">
          {protocols.map((protocol) => (
            <div key={protocol.number} className="group relative bg-black p-8 lg:p-12 space-y-8 overflow-hidden">
              <div className="relative z-10 space-y-6">
                <span className="text-[10px] uppercase tracking-[0.4em] text-white/30">{protocol.number}</span>
                <h3 className="text-3xl font-bold">{protocol.title}</h3>
                <p className="text-base md:text-lg text-white/50 font-light leading-relaxed">{protocol.description}</p>
                <a href="#" className="inline-block text-[10px] uppercase tracking-[0.3em] font-bold border-b border-white/20 pb-2 hover:border-white transition-all">
                  Explore Protocol
                </a>
              </div>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-700">
                <img src={protocol.image} alt={protocol.title} className="w-full h-full object-cover" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
