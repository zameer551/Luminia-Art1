
import React from 'react';

const Services: React.FC = () => {
  const services = [
    {
      title: 'Professional Video Editing',
      desc: 'High-end post-production for commercials, music videos, and short films with cinematic color grading.',
      icon: (
        <svg className="w-8 h-8 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      title: 'Brand Identity',
      desc: 'Crafting unique visual languages that help brands stand out in a crowded digital landscape.',
      icon: (
        <svg className="w-8 h-8 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A10.003 10.003 0 0012 3c1.268 0 2.39.234 3.41.659m-4.74 12.892A10.004 10.004 0 013 10c0-.69.07-1.363.202-2.012M12 11c.73-.347 1.554-.547 2.427-.547 1.157 0 2.23.364 3.111.984m-4.735 4.383a10.012 10.012 0 01-4.214 1.353m3.44-2.04a4.89 4.89 0 016.536-1.54M15 7a2 2 0 114 0 2 2 0 01-4 0zm-8 5a2 2 0 114 0 2 2 0 01-4 0z" />
        </svg>
      )
    },
    {
      title: 'Digital Art',
      desc: 'Bespoke illustrations and 3D assets designed for game development, web, and luxury marketing.',
      icon: (
        <svg className="w-8 h-8 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      )
    }
  ];

  return (
    <section id="services" className="py-24 bg-slate-900/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Our <span className="text-purple-500">Services</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">We combine technical mastery with artistic intuition to deliver visuals that matter.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s, idx) => (
            <div key={idx} className="p-8 bg-slate-800/30 rounded-3xl border border-white/5 hover:border-cyan-400/30 transition-all group interactive">
              <div className="mb-6 p-4 w-fit bg-slate-700/30 rounded-2xl group-hover:scale-110 transition-transform">
                {s.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{s.title}</h3>
              <p className="text-gray-400 leading-relaxed mb-6">{s.desc}</p>
              <a href="#" className="inline-flex items-center text-cyan-400 font-medium hover:underline">
                Learn More
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
