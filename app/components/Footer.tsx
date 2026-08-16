export default function Footer() {
  return (
    <footer className="bg-black py-24 px-6 lg:px-10 border-t border-white/5">
      <div className="max-w-[1920px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
          <div className="md:col-span-1">
            <a href="#" className="text-2xl font-bold tracking-[0.4em] uppercase mb-8 block">Onyx</a>
            <p className="text-white/40 font-light leading-relaxed max-w-xs">
              The premier destination for high-performance human engineering. Pure aesthetics, unmatched discipline.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold mb-6 text-white/20">The Sanctuary</h4>
            <ul className="space-y-3 text-sm font-light text-white/60">
              <li><a href="#" className="hover:text-white transition-colors">Private Training</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Recovery Suite</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Aesthetic Engineering</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Nutrition Lab</a></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold mb-6 text-white/20">Location</h4>
            <p className="text-sm font-light text-white/60 leading-relaxed">
              888 Obsidian Drive<br />
              Arts District, NY 10013<br />
              By Appointment Only
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold mb-6 text-white/20">Connect</h4>
            <div className="flex gap-6">
              <a href="#" className="text-white/40 hover:text-white transition-colors underline underline-offset-8">Instagram</a>
              <a href="#" className="text-white/40 hover:text-white transition-colors underline underline-offset-8">Journal</a>
            </div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 text-[10px] uppercase tracking-[0.3em] text-white/20">
          <p>© 2024 Onyx Performance Sanctuary. All Rights Reserved.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
