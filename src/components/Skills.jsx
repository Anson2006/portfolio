import React from 'react';
import RevealOnScroll from './RevealOnScroll'; // 👈 Import the scroll observer component

export default function Skills() {
  const skills = ["HTML", "CSS", "Java", "React.js", "MYSQL", "Python", "GitHub", "Git"];

  return (
    <section id="skills" className="min-h-screen flex items-center justify-center py-20 px-4">
      <RevealOnScroll> {/* 👈 Wrap your outermost container component block */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
            Technical Arsenal
          </h2>
          {/* Your content blocks remain exactly as they were... */}
        </div>
      </RevealOnScroll>
    </section>
  );
}