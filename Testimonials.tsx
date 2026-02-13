
import React, { useState } from 'react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  const [active, setActive] = useState(0);

  return (
    <section className="py-24 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto relative">
          <div className="text-center mb-12">
             <h2 className="text-3xl font-bold">Client <span className="text-cyan-400">Feedback</span></h2>
          </div>

          <div className="relative h-64 md:h-48">
            {TESTIMONIALS.map((t, idx) => (
              <div 
                key={t.id}
                className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                  idx === active ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12 pointer-events-none'
                }`}
              >
                <div className="flex flex-col items-center text-center">
                  <p className="text-xl md:text-2xl italic text-gray-300 mb-8 max-w-3xl">
                    "{t.content}"
                  </p>
                  <div className="flex items-center space-x-4">
                    <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full border-2 border-purple-500" />
                    <div className="text-left">
                      <div className="font-bold text-white">{t.name}</div>
                      <div className="text-sm text-gray-500">{t.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-12 space-x-2">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActive(idx)}
                className={`w-3 h-3 rounded-full transition-all ${
                  active === idx ? 'bg-cyan-400 w-8' : 'bg-slate-700'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
