import React from 'react';

export default function MobileMenu({ menuOpen, setMenuOpen }) {
  return (
    <div className={`fixed top-0 left-0 w-full bg-[rgba(10,10,10,0.95)] transition-all duration-300 flex flex-col items-center justify-center z-30 ${menuOpen ? 'h-screen opacity-100 pointer-events-auto' : 'h-0 opacity-0 pointer-events-none'}`}>
      <button className="absolute top-6 right-6 text-3xl text-white font-light cursor-pointer" onClick={() => setMenuOpen(false)}>&times;</button>
      <div className="flex flex-col space-y-8 text-center text-2xl font-semibold text-white font-mono">
        <a href="#home" onClick={() => setMenuOpen(false)} className="hover:text-cyan-400 transition-colors">Home</a>
        <a href="#about" onClick={() => setMenuOpen(false)} className="hover:text-cyan-400 transition-colors">About</a>
        <a href="#projects" onClick={() => setMenuOpen(false)} className="hover:text-cyan-400 transition-colors">Projects</a>
        <a href="#contact" onClick={() => setMenuOpen(false)} className="hover:text-cyan-400 transition-colors">Contact</a>
      </div>
    </div>
  );
}