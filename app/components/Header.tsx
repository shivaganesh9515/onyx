"use client";
import { useState } from "react";

const navLinks = [
  { label: "Philosophy", href: "#philosophy" },
  { label: "Training", href: "#training" },
  { label: "Membership", href: "#membership" },
  { label: "Sanctuary", href: "#sanctuary" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 h-20 lg:h-[105px] backdrop-blur-sm bg-black/10">
        <div className="max-w-[1920px] mx-auto px-6 lg:px-10 h-full flex items-center justify-between">
          <div className="flex-shrink-0">
            <a href="#" className="text-xl lg:text-2xl font-bold tracking-[0.4em] uppercase hover:opacity-80 transition-opacity">
              Onyx
            </a>
          </div>

          <nav className="hidden lg:flex items-center gap-12">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-[13px] uppercase tracking-widest font-light hover:opacity-70 transition-opacity">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 lg:gap-8">
            <button className="hidden lg:flex items-center gap-2 text-[13px] uppercase tracking-widest font-light hover:opacity-70 transition-opacity">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              Member Access
            </button>

            <a href="#join" className="hidden md:inline-block border-[0.8px] border-white/40 px-8 py-3 rounded-full text-[13px] uppercase tracking-widest font-light hover:bg-white hover:text-black transition-all">
              Join the Order
            </a>

            <button onClick={() => setMobileOpen(true)} className="lg:hidden text-white focus:outline-none">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M4 8h16M4 16h16" />
              </svg>
            </button>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-[0.5px] bg-white opacity-10" />
      </header>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-black z-[100] flex flex-col p-10 transition-transform duration-500 ease-in-out ${mobileOpen ? "translate-x-0" : "translate-x-full"} lg:hidden`}>
        <div className="flex justify-between items-center w-full mb-20">
          <span className="text-xl font-bold tracking-[0.4em] uppercase">Onyx</span>
          <button onClick={() => setMobileOpen(false)} className="text-white focus:outline-none">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav className="flex flex-col space-y-8 text-3xl font-light tracking-[0.2em] uppercase">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className="hover:opacity-50 transition-opacity border-b border-white/10 pb-4">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="mt-auto space-y-6">
          <a href="#join" onClick={() => setMobileOpen(false)} className="block w-full text-center bg-white text-black py-5 rounded-full text-sm font-bold uppercase tracking-widest">
            Join the Order
          </a>
          <button className="flex items-center justify-center gap-3 w-full text-[11px] uppercase tracking-widest font-light text-white/60">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            Member Portal
          </button>
        </div>
      </div>
    </>
  );
}
