
import React, { useState, useRef, useEffect } from 'react';

const BeforeAfterSlider: React.FC = () => {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
      setSliderPos((x / rect.width) * 100);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => handleMove(e.clientX);
  const handleTouchMove = (e: React.TouchEvent) => handleMove(e.touches[0].clientX);

  return (
    <section className="py-24 bg-slate-900/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Precision Editing Showcase</h2>
          <p className="text-gray-400">Slide to see the magic of professional color grading and retouching.</p>
        </div>

        <div 
          ref={containerRef}
          className="relative w-full max-w-4xl mx-auto aspect-video rounded-3xl overflow-hidden cursor-ew-resize shadow-2xl group"
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
        >
          {/* After Image (Full width) */}
          <img 
            src="https://picsum.photos/1200/675?grayscale=0" 
            alt="After editing" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          
          {/* Before Image (Clipped) */}
          <div 
            className="absolute inset-0 overflow-hidden"
            style={{ width: `${sliderPos}%`, borderRight: '2px solid rgba(255,255,255,0.3)' }}
          >
            <img 
              src="https://picsum.photos/1200/675?grayscale=1" 
              alt="Before editing" 
              className="absolute inset-0 w-full h-full object-cover max-w-none"
              style={{ width: containerRef.current?.offsetWidth }}
            />
          </div>

          {/* Slider Handle */}
          <div 
            className="absolute top-0 bottom-0 w-1 bg-white z-20"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center">
              <div className="flex space-x-1">
                <div className="w-1 h-4 bg-slate-800 rounded-full"></div>
                <div className="w-1 h-4 bg-slate-800 rounded-full"></div>
              </div>
            </div>
          </div>

          {/* Labels */}
          <div className="absolute bottom-6 left-6 px-4 py-2 bg-black/50 backdrop-blur-md rounded-lg text-xs uppercase tracking-widest font-bold border border-white/10 z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
            Before
          </div>
          <div className="absolute bottom-6 right-6 px-4 py-2 bg-purple-600/50 backdrop-blur-md rounded-lg text-xs uppercase tracking-widest font-bold border border-white/10 z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
            After
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfterSlider;
