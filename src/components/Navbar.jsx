import React from 'react';

export default function Navbar({ menuOpen, setMenuOpen }) {
  return (
    <nav className="fixed top-0 left-0 w-full z-40 bg-[rgba(10,10,10,0.8)] backdrop-blur-lg border-b border-white/10 shadow-lg">
      <div className="max-w-5xl mx-auto px-4 h-16 flex justify-between items-center">
        <a href="#home" className="font-mono font-bold text-xl text-white">Anson<span className="text-blue-500">.portfolio</span></a>
        <div className="cursor-pointer md:hidden z-40 text-2xl text-white" onClick={() => setMenuOpen(!menuOpen)}>
          &#9776;
        </div>
        <div className="hidden md:flex items-center space-x-8 text-gray-300 font-mono text-sm">
          <a href="#home" className="hover:text-cyan-400 transition-colors">Home</a>
          <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
          <a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a>
          <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
        </div>
      </div>
    </nav>
  );
}