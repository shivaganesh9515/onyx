"use client";
import { useState, useEffect, useRef } from "react";

const featureData: Record<string, {
  number: string;
  title: string;
  image: string;
  description: string;
  highlights: string[];
}> = {
  sanctuary: {
    number: "PROTOCOL 01",
    title: "The Sanctuary",
    image: "https://images.pexels.com/photos/3290613/pexels-photo-3290613.jpeg?w=1200&h=1800&fit=crop",
    description: "A soaring, double-height space designed for total atmospheric immersion. The Sanctuary uses architecture as medicine to lower cortisol levels instantly through spatial harmonics.",
    highlights: ["Circadian Light Engineering", "Acoustic Void Insulation", "Molecular Air Purification"],
  },
  recovery: {
    number: "PROTOCOL 02",
    title: "Recovery Suite",
    image: "https://images.pexels.com/photos/7153223/pexels-photo-7153223.jpeg?w=800&h=800&fit=crop",
    description: "Water in its most restorative forms. From saline float tanks to contrast therapy rooms, experience the ancient power of thermal cycling within a futuristic vessel.",
    highlights: ["Zero-Gravity Floatation", "Cryogenic Contrast Chambers", "Infrared Cellular Repair"],
  },
  performance: {
    number: "PROTOCOL 03",
    title: "Performance Lab",
    image: "https://images.pexels.com/photos/7772694/pexels-photo-7772694.jpeg?w=1200&h=800&fit=crop",
    description: "Where biology meets technology. Our lab uses real-time biometric feedback to adjust atmospheric oxygen levels and resistance protocols dynamically.",
    highlights: ["Hypoxic Training Zones", "Kinetic Force Mapping", "Neural Drive Optimization"],
  },
  aesthetic: {
    number: "PROTOCOL 04",
    title: "Aesthetic Engineering",
    image: "https://images.pexels.com/photos/4792353/pexels-photo-4792353.jpeg?w=800&h=800&fit=crop",
    description: "Focusing on the architectural integrity of the human form. High-tension protocols designed for hyper-specific muscle density and structural symmetry.",
    highlights: ["Time-Under-Tension Focus", "Isometric Calibration", "Hypertrophic Precision"],
  },
  order: {
    number: "PROTOCOL 05",
    title: "The Order",
    image: "https://images.pexels.com/photos/775687/pexels-photo-775687.jpeg?w=1000&h=1000&fit=crop",
    description: "The executive heart of Onyx. Here, our specialists design multi-month performance protocols tailored to your unique biological and neurological markers.",
    highlights: ["Genetic Expression Analysis", "Sleep Architecture Design", "Cognitive Load Management"],
  },
  nutrition: {
    number: "PROTOCOL 06",
    title: "Nutrition Lab",
    image: "https://images.pexels.com/photos/3735715/pexels-photo-3735715.jpeg?w=800&h=800&fit=crop",
    description: "Bio-available fuel for the elite. Our lab distills performance elixirs and prepares metabolic support tailored to your immediate physiological requirements.",
    highlights: ["Intracellular Hydration", "Adaptogenic Blending", "Metabolic Efficiency Scans"],
  },
};

const tiles = [
  { id: "sanctuary", number: "01", title: "The Sanctuary", span: "md:row-span-2" },
  { id: "empty1", empty: true },
  { id: "recovery", number: "02", title: "Recovery Suite" },
  { id: "performance", number: "03", title: "Performance Lab", span: "md:col-span-2" },
  { id: "empty2", empty: true },
  { id: "aesthetic", number: "04", title: "Aesthetic Eng." },
  { id: "order", number: "05", title: "The Order", subtitle: "Bespoke Curation", span: "md:col-span-2 md:row-span-2", large: true },
  { id: "nutrition", number: "06", title: "Nutrition Lab" },
  { id: "empty3", empty: true },
];

export default function Philosophy() {
  const [selectedFeature, setSelectedFeature] = useState<string | null>(null);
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

  useEffect(() => {
    if (selectedFeature) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [selectedFeature]);

  const data = selectedFeature ? featureData[selectedFeature] : null;

  return (
    <section id="philosophy" className="w-full bg-black border-y border-white/5 py-[120px] relative overflow-hidden">
      <div className="max-w-[1920px] mx-auto w-full px-6 lg:px-10">
        <div ref={ref} className="mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.5em] text-white/40 font-bold">01 — Philosophy</span>
          <h2 className="text-4xl md:text-5xl font-bold">ATMOSPHERIC PRECISION.</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 bg-white/10 gap-[1px] border border-white/10">
          {tiles.map((tile) => {
            if (tile.empty) {
              return (
                <div key={tile.id} className="hidden md:block bg-black aspect-square relative">
                  {tile.id === "empty2" && (
                    <div className="absolute inset-0 bg-white/5 flex items-center justify-center">
                      <div className="w-12 h-[1px] bg-white/10 rotate-45" />
                    </div>
                  )}
                </div>
              );
            }

            return (
              <div
                key={tile.id}
                onClick={() => setSelectedFeature(tile.id)}
                className={`feature-tile bg-black flex flex-col items-center justify-center p-8 cursor-pointer hover:bg-neutral-900 transition-colors group ${tile.span || ""} ${tile.large ? "aspect-auto min-h-[300px] md:min-h-0 p-12" : "aspect-square"}`}
              >
                <span className="font-[family-name:var(--font-inter-tight)] text-[10px] mb-4 text-white/30 tracking-widest">{tile.number}</span>
                <h3 className={`font-[family-name:var(--font-onest)] text-center group-hover:scale-105 transition-transform uppercase tracking-tighter ${tile.large ? "text-3xl lg:text-5xl" : "text-2xl lg:text-3xl"}`}>
                  {tile.title}
                </h3>
                {tile.subtitle && <p className="mt-4 font-[family-name:var(--font-inter-tight)] text-[10px] uppercase tracking-[0.4em] text-white/40">{tile.subtitle}</p>}
                <div className={`mt-6 ${tile.large ? "w-12 group-hover:w-16" : "w-8 group-hover:w-12"} h-[1px] bg-white/20 transition-all`} />
              </div>
            );
          })}
        </div>
      </div>

      {/* Detail Overlay */}
      {data && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={() => setSelectedFeature(null)} />
          <div className="relative bg-black border border-white/10 w-full max-w-5xl max-h-[90vh] overflow-y-auto shadow-2xl">
            <button onClick={() => setSelectedFeature(null)} className="absolute top-6 right-6 z-10 text-white/40 hover:text-white hover:rotate-90 transition-all duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="h-[400px] md:h-auto min-h-[500px] overflow-hidden">
                <img src={data.image} alt={data.title} className="w-full h-full object-cover grayscale brightness-75" />
              </div>
              <div className="p-8 md:p-16 flex flex-col justify-center space-y-8">
                <div>
                  <span className="font-[family-name:var(--font-inter-tight)] text-xs tracking-[0.5em] text-white/20 mb-4 block">{data.number}</span>
                  <h2 className="font-[family-name:var(--font-onest)] text-4xl lg:text-6xl uppercase tracking-tighter mb-6">{data.title}</h2>
                  <p className="text-white/50 text-lg font-light leading-relaxed">{data.description}</p>
                </div>
                <div className="space-y-6 border-t pt-8 border-white/10">
                  <h4 className="font-[family-name:var(--font-inter-tight)] font-bold text-[10px] uppercase tracking-[0.3em] text-white/30">Technical Specifications</h4>
                  <ul className="space-y-3 text-sm font-light text-white/60">
                    {data.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-3">
                        <span className="w-1 h-1 bg-white/40 rounded-full" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-4">
                  <button className="bg-white text-black px-10 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-opacity-90 transition-all">
                    Request Access
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
