import React, { useState, useEffect } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onRoute = () => setOpen(false);
    window.addEventListener('hashchange', onRoute);
    return () => window.removeEventListener('hashchange', onRoute);
  }, []);

  return (
    <header className="nav-ghost z-40">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-sepia font-bold">Y</div>
          <div className="text-sm font-semibold sepia">Your Name</div>
        </div>

        <nav className="hidden md:flex items-center space-x-6">
          <a href="#projects" className="text-sm text-white/85 hover:text-white glow-effect">Projects</a>
          <a href="#skills" className="text-sm text-white/85 hover:text-white glow-effect">Skills</a>
          <a href="#about" className="text-sm text-white/85 hover:text-white glow-effect">About</a>
          <a href="#resume" className="text-sm text-white/85 hover:text-white glow-effect">Resumé</a>
          <a href="#gallery" className="text-sm text-white/85 hover:text-white glow-effect">Gallery</a>
          <a href="#reels" className="text-sm text-white/85 hover:text-white glow-effect">Reels</a>
          <a href="#press" className="text-sm text-white/70 hover:text-white glow-effect">Press</a>
          <a href="#contact" className="text-sm text-white/70 hover:text-white glow-effect">Contact</a>
        </nav>

        <div className="md:hidden">
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen(v => !v)}
            className="p-2 rounded-md bg-white/10"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-gradient-to-b from-black/50 to-black/40 backdrop-blur-sm">
          <div className="px-6 py-6 flex flex-col gap-4">
            <a href="#projects" onClick={() => setOpen(false)} className="text-white text-lg">Projects</a>
            <a href="#skills" onClick={() => setOpen(false)} className="text-white text-lg">Skills</a>
            <a href="#about" onClick={() => setOpen(false)} className="text-white text-lg">About</a>
            <a href="#resume" onClick={() => setOpen(false)} className="text-white text-lg">Resumé</a>
            <a href="#gallery" onClick={() => setOpen(false)} className="text-white text-lg">Gallery</a>
            <a href="#reels" onClick={() => setOpen(false)} className="text-white text-lg">Reels</a>
            <a href="#press" onClick={() => setOpen(false)} className="text-white text-lg">Press</a>
            <a href="#contact" onClick={() => setOpen(false)} className="text-white text-lg">Contact</a>
          </div>
        </div>
      )}
    </header>
  );
}
