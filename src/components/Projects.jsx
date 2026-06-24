import React from 'react';
import RevealOnScroll from './RevealOnScroll';

export default function Projects() {
  const dynamicWorks = [
    { 
      title: "Gym Fitness Management System", 
      stack: ["Java", "Java Swing", "JDBC", "MySQL"], 
      detail: "A comprehensive trainer and member management system developed for GTM Fitness, utilizing an organized database layout to manage secure profile dashboards." 
    },
    { 
      title: "WeatherWise Pro", 
      stack: ["HTML", "CSS", "JavaScript"], 
      detail: "A sleek, responsive weather platform featuring high-contrast interactive layout elements that map historical risks and regional updates cleanly." 
    },
    { 
      title: "Blood Donor Hub & Task Suite", 
      stack: ["MongoDB", "React.js", "Express", "Node.js"], 
      detail: "A combined full-stack ecosystem managing secure blood donor records through MongoDB alongside an integrated active To-Do List application built in React." 
    }
  ];

  return (
    <section id="projects" className="min-h-screen flex items-center justify-center py-20 px-4">
      <RevealOnScroll>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
            Featured Creations
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {dynamicWorks.map((item, idx) => (
              <div key={idx} className="p-6 bg-white/5 border border-white/10 rounded-xl hover:-translate-y-1 hover:border-blue-500/30 transition-all duration-300 flex flex-col justify-between backdrop-blur-md">
                <div>
                  <h3 className="text-xl font-bold mb-2 text-white">{item.title}</h3>
                  <p className="text-gray-400 text-sm mb-6 leading-relaxed">{item.detail}</p>
                </div>
                <div>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {item.stack.map((s, i) => (
                      <span key={i} className="bg-gray-800 text-gray-300 text-xs px-2.5 py-0.5 rounded font-mono">{s}</span>
                    ))}
                  </div>
                  <a href="#" className="text-blue-400 text-sm hover:text-blue-300 inline-flex items-center">
                    Inspect Source &rarr;
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}