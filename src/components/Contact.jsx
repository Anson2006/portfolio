import React, { useState } from 'react';
import RevealOnScroll from './RevealOnScroll';

export default function Contact() {
  const [fields, setFields] = useState({ name: "", email: "", msg: "" });

  const executePipeline = (e) => {
    e.preventDefault();
    alert("Message pipeline initiated successfully!");
    setFields({ name: "", email: "", msg: "" });
  };

  return (
    <section id="contact" className="min-h-screen flex items-center justify-center py-20 px-4">
      <RevealOnScroll>
        <div className="w-[340px] md:w-[450px] mx-auto text-center space-y-6">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">Get In Touch</h2>
          
          <form onSubmit={executePipeline} className="space-y-4 text-left">
            <input type="text" placeholder="Name" required value={fields.name} onChange={(e) => setFields({...fields, name: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded px-4 py-2.5 text-white focus:outline-none focus:border-blue-500 transition-colors" />
            <input type="email" placeholder="Email Address" required value={fields.email} onChange={(e) => setFields({...fields, email: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded px-4 py-2.5 text-white focus:outline-none focus:border-blue-500 transition-colors" />
            <textarea placeholder="Write message..." rows="5" required value={fields.msg} onChange={(e) => setFields({...fields, msg: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded px-4 py-2.5 text-white focus:outline-none focus:border-blue-500 transition-colors"></textarea>
            <button type="submit" className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 rounded transition-all hover:-translate-y-0.5 shadow-lg shadow-blue-500/10 cursor-pointer">Send Message</button>
          </form>

          {/* Divider Line */}
          <div className="p-[1px] bg-gradient-to-r from-transparent via-slate-800 to-transparent w-full my-6"></div>

          {/* 🔗 Updated Links: GitHub, LinkedIn, and Email */}
          <div className="flex flex-wrap justify-center items-center gap-6 font-mono text-sm tracking-wider pt-2">
            <a 
              href="https://github.com/Anson2006" // ⚠️ Replace with your GitHub profile url
              target="_blank" 
              rel="noreferrer" 
              className="text-cyan-400 hover:text-white hover:underline transition-all"
            >
              GitHub
            </a>
            <span className="text-slate-700">/</span>
            <a 
              href="https://linkedin.com/in/anson-joice-1a132a350" // ⚠️ Replace with your LinkedIn profile url
              target="_blank" 
              rel="noreferrer" 
              className="text-cyan-400 hover:text-white hover:underline transition-all"
            >
              LinkedIn
            </a>
            <span className="text-slate-700">/</span>
            <a 
              href="anson18@gmail.com" // ⚠️ Replace with your actual email address
              className="text-cyan-400 hover:text-white hover:underline transition-all"
            >
              Email
            </a>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}