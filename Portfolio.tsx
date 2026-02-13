
import React, { useState } from 'react';
import { PortfolioCategory } from '../types';
import { PORTFOLIO_ITEMS } from '../constants';

const Portfolio: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>(PortfolioCategory.ALL);

  const filteredItems = PORTFOLIO_ITEMS.filter(item => 
    activeCategory === PortfolioCategory.ALL || item.category === activeCategory
  );

  return (
    <section id="portfolio" className="py-24 bg-[#0f172a]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6">
          <h2 className="text-4xl font-bold">Featured <span className="text-cyan-400">Projects</span></h2>
          
          {/* Filter Bar */}
          <div className="flex flex-wrap justify-center gap-2 p-1 bg-slate-800/50 backdrop-blur-md rounded-full border border-white/10">
            {Object.values(PortfolioCategory).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat 
                    ? 'bg-purple-600 text-white shadow-lg' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry-style Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredItems.map((item) => (
            <div 
              key={item.id} 
              className={`relative break-inside-avoid rounded-2xl overflow-hidden group interactive`}
            >
              <img 
                src={item.imageUrl} 
                alt={item.title} 
                className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <span className="text-cyan-400 text-xs font-bold uppercase tracking-wider mb-2">{item.category}</span>
                <h3 className="text-xl font-bold text-white mb-4">{item.title}</h3>
                <button className="w-fit px-6 py-2 bg-white text-slate-900 rounded-full text-sm font-bold hover:bg-cyan-400 hover:text-white transition-colors">
                  View Project
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
