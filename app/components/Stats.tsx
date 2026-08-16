"use client";
import { useEffect, useRef } from "react";

const stats = [
  { value: "01", label: "Patented Methods" },
  { value: "1:1", label: "Precision Coaching" },
  { value: "24k", label: "Square Feet Sanctuary" },
  { value: "94%", label: "Retention Rate" },
];

export default function Stats() {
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
    <section className="py-24 bg-black border-y border-white/5">
      <div className="max-w-[1920px] mx-auto px-6 lg:px-10">
        <div ref={ref} className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-24">
          {stats.map((stat) => (
            <div key={stat.label} className="space-y-2">
              <span className="block text-4xl lg:text-6xl font-bold">{stat.value}</span>
              <span className="block text-[10px] uppercase tracking-[0.3em] text-white/40">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
