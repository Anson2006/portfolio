import React from 'react';
import RevealOnScroll from './RevealOnScroll';

export default function About() {
  const tools = ["HTML", "CSS", "Javascript", "React.js", "SQL", "C programming", "Git","Git Workflow"];

  return (
    <section id="about" className="min-h-screen flex items-center justify-center py-20 px-4">
      <RevealOnScroll>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">About Me</h2>
          <div className="p-6 bg-white/5 rounded-xl border border-white/10 mb-8 backdrop-blur-md">
            <p className="text-gray-300 leading-relaxed text-center">
             "As a B.Tech Computer Science student at SJCET Palai, I bridge the gap between interactive web application development and low-level system logic, constantly exploring new frameworks to build high-performance digital solutions.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-white/5 rounded-xl border border-white/10">
              <h3 className="text-xl font-bold mb-4 text-white">Technical Arsenal</h3>
              <div className="flex flex-wrap gap-2">
                {tools.map((tech, i) => (
                  <span key={i} className="bg-blue-500/10 text-blue-400 text-sm px-3 py-1 rounded-full border border-blue-500/20">{tech}</span>
                ))}
              </div>
            </div>
            <div className="p-6 bg-white/5 rounded-xl border border-white/10">
              <h3 className="text-xl font-bold mb-4 text-white">Qualifications</h3>
              <p className="text-white font-medium">B.Tech Computer Science & Engineering</p>
              <p className="text-gray-400 text-sm mt-2"> 2024-2028
                St. Joseph's College of Engineering and Technology Palai  

              </p>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}