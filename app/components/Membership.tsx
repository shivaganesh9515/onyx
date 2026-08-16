"use client";
import { useEffect, useRef } from "react";

const tiers = [
  {
    name: "NOCTURNE",
    tier: "Tier I",
    price: "240",
    description: "Essential access to the training floor and recovery suite. Off-peak focus.",
    features: [
      { text: "Full Sanctuary Access", active: true },
      { text: "Biometric Profile", active: true },
      { text: "Priority Booking", active: false },
    ],
    featured: false,
  },
  {
    name: "OBSIDIAN",
    tier: "Tier II",
    price: "480",
    description: "Full access with personalized protocol engineering and metabolic tracking.",
    features: [
      { text: "4x Personal Engineering Sessions", active: true },
      { text: "Recovery Concierge", active: true },
      { text: "Priority Booking", active: true },
    ],
    featured: true,
    badge: "Elite",
  },
  {
    name: "THE ORDER",
    tier: "Tier III",
    price: "960",
    description: "Unlimited precision coaching and 24/7 priority access to all sanctuaries globally.",
    features: [
      { text: "Daily Precision Coaching", active: true },
      { text: "Global Access", active: true },
      { text: "Private Locker & Lounge", active: true },
    ],
    featured: false,
  },
];

export default function Membership() {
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
    <section id="membership" className="py-[120px] px-6 lg:px-10 bg-black">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="text-center space-y-6 mb-24">
          <span className="text-xs uppercase tracking-[0.4em] text-white/40 font-bold">03 — Membership</span>
          <h2 className="text-4xl md:text-5xl font-bold">THE INVESTMENT.</h2>
          <p className="text-white/40 font-light max-w-xl mx-auto">
            Admission is granted through referral or application only. Every member is vetted for commitment.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`p-10 space-y-10 flex flex-col justify-between relative ${tier.featured ? "border border-white" : "border-[0.8px] border-white/10"}`}
            >
              {tier.badge && (
                <div className="absolute top-0 right-10 -translate-y-1/2 bg-white text-black px-4 py-1 text-[8px] uppercase tracking-[0.4em] font-bold">
                  {tier.badge}
                </div>
              )}
              <div className="space-y-6">
                <span className="text-[10px] uppercase tracking-[0.3em] text-white/40">{tier.tier}</span>
                <h3 className="text-3xl font-bold">{tier.name}</h3>
                <p className="text-base md:text-lg text-white/50 font-light leading-relaxed">{tier.description}</p>
                <ul className="space-y-4 text-base font-light text-white/60">
                  {tier.features.map((f) => (
                    <li key={f.text} className="flex items-center gap-3">
                      <span className={`w-1 h-1 ${f.active ? "bg-white" : "bg-white/20"}`} />
                      {f.text}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-4">
                <span className="text-2xl font-bold">
                  ${tier.price}
                  <span className="text-xs text-white/40 font-light tracking-normal">/mo</span>
                </span>
                <button
                  className={`w-full py-4 rounded-full text-[11px] uppercase tracking-[0.3em] font-bold transition-all ${
                    tier.featured
                      ? "bg-white text-black hover:bg-opacity-90"
                      : "border-[0.8px] border-white/40 hover:bg-white hover:text-black"
                  }`}
                >
                  Apply Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
