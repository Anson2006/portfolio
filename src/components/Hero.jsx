import React from 'react';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-16">
      <div className="text-center max-w-2xl z-10">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
          Hi, I'm Anson Joice
        </h1>
        <p className="text-gray-400 text-lg md:text-xl mb-8 max-w-lg mx-auto leading-relaxed">
          I'm a full-stack engineer focused on creating elegant user experiences, building robust systems integration logic, and delivering clean, efficient solution structures.
        </p>
        <div className="flex justify-center space-x-4">
          <a href="#projects" className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded font-medium transition-all hover:-translate-y-0.5 shadow-lg shadow-blue-500/20">View Projects</a>
          <a href="#contact" className="border border-blue-500/50 hover:bg-blue-500/10 text-blue-400 px-6 py-3 rounded font-medium transition-all hover:-translate-y-0.5">Contact Me</a>
        </div>
      </div>
    </section>
  );
}