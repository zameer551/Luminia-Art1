
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background Video (Fallback to gradient if video unavailable) */}
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay 
          loop 
          muted 
          className="absolute inset-0 w-full h-full object-cover opacity-20"
          poster="https://picsum.photos/1920/1080?grayscale"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-abstract-shapes-4801-large.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f172a]/80 via-[#0f172a] to-[#0f172a]" />
      </div>

      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div className="text-left space-y-6">
          <h1 className="text-5xl md:text-7xl font-bold leading-tight animate-float">
            Where <span className="text-purple-500">Art</span> Meets <br />
            <span className="text-cyan-400">Editing</span>
          </h1>
          <p className="text-gray-400 text-lg md:max-w-md leading-relaxed">
            Elevate your visual storytelling with our premium editing and design studio. We turn concepts into cinematic reality.
          </p>
          <div className="flex space-x-4">
            <button className="px-8 py-3 bg-purple-600 hover:bg-purple-700 rounded-full font-semibold transition-all shadow-[0_0_20px_rgba(147,51,234,0.3)]">
              View Portfolio
            </button>
            <button className="px-8 py-3 border border-white/20 hover:border-cyan-400/50 rounded-full font-semibold transition-all">
              Our Services
            </button>
          </div>
        </div>

        <div className="hidden md:block relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-800 shadow-2xl">
             <img 
               src="https://picsum.photos/800/600?random=10" 
               alt="Creative editing showcase" 
               className="w-full h-full object-cover"
             />
             <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full border-2 border-white/50 flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                  <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[15px] border-l-white border-b-[10px] border-b-transparent ml-1"></div>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-50">
        <div className="w-1 h-12 rounded-full bg-gradient-to-b from-purple-500 to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;
