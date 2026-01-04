
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="min-h-[70vh] flex flex-col items-center justify-center text-center pt-32 pb-12 overflow-hidden">
      <div className="mb-4 inline-block animate-in fade-in slide-in-from-top-4 duration-1000">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-amber-500 border border-amber-500/30 px-3 py-1 rounded-full bg-amber-500/5">
          Web Developer.
        </span>
      </div>

      <div className="relative mb-6">
        {/* Animated background glow */}
        <div className="glow-behind"></div>

        {/* Floating container for the name */}
        <div className="animate-float">
          <h1 className="font-poppins font-bold text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tighter animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <span className="text-shimmer">Faizan zahoor</span>
          </h1>
        </div>
      </div>

      <p className="font-mono text-xs md:text-sm text-stone-400 max-w-md mx-auto leading-relaxed uppercase tracking-wide animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
        A student who loves building websites. I create easy-to-use, and visually appealing web applications using modern tools.
      </p>

      <div className="mt-8 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-300">
        {/* Correctly linked to #work to match Work.tsx component ID */}
        <a
          href="#work"
          className="glass px-8 py-4 rounded-xl font-poppins font-semibold text-sm hover:bg-amber-600/20 hover:border-amber-500/50 transition-all duration-500 group inline-block text-stone-200 shadow-xl shadow-black/20"
        >
          Explore Projects
          <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform duration-300">→</span>
        </a>
      </div>
    </section>
  );
};

export default Hero;
