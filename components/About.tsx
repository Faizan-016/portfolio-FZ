import React from 'react';

const About: React.FC = () => {
  // NOTE: Local paths like 'images/fazzy.jpeg' won't work in this environment.
  // Using a professional developer portrait from Unsplash that fits the 'Faizan' profile.
  const profileImg = "images/fazzy.png";

  return (
    <section id="about" className="py-20 px-6 flex justify-center scroll-mt-32">
      <div className="max-w-4xl w-full h-[600px] md:h-[450px] flip-card">
        <div className="flip-card-inner w-full h-full">

          {/* Front Side - Core Identity */}
          <div className="flip-card-front glass p-8 md:p-12 flex flex-col justify-center">
            <div className="grid md:grid-cols-3 gap-8 items-center h-full">
              <div className="md:col-span-1">
                <h2 className="font-poppins font-bold text-3xl text-white mb-4">About Me</h2>

                {/* Refined Underline with Shimmer Animation */}
                <div className="relative h-[2px] w-16 overflow-hidden rounded-full animate-line-glow">
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-600 via-amber-400 to-transparent"></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-[shimmer_2s_infinite]"></div>
                </div>

                <p className="font-mono text-[10px] text-stone-500 uppercase tracking-widest mt-6">
                  Hover - to see the story
                </p>
              </div>

              <div className="md:col-span-2 space-y-6">
                <p className="font-mono text-sm text-stone-300 leading-relaxed">
                  I am an undergraduate Information Engineering Technology student from Pakistan. I enjoy creating websites that are both easy to use and look great, connecting simple backend code with friendly user interfaces.                </p>
                <div className="pt-4 grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-poppins font-semibold text-amber-500 text-xs uppercase tracking-widest mb-3">Core Tech</h4>
                    <ul className="font-mono text-[10px] text-stone-400 space-y-2 uppercase tracking-wider">
                      <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-amber-600 rounded-full"></span> React / Next.js</li>
                      <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-amber-600 rounded-full"></span> TypeScript</li>
                      <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-amber-600 rounded-full"></span> Python / PHP</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-poppins font-semibold text-amber-500 text-xs uppercase tracking-widest mb-3">Expertise</h4>
                    <ul className="font-mono text-[10px] text-stone-400 space-y-2 uppercase tracking-wider">
                      <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-amber-600 rounded-full"></span> UI </li>
                      <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-amber-600 rounded-full"></span> Full Stack </li>
                     
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Back Side - Visual Profile */}
          <div className="flip-card-back glass p-8 md:p-12 flex flex-col justify-center overflow-hidden">
            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 h-full">
              {/* Profile Image with Modern Frame & Glow */}
              <div className="relative group/img flex-shrink-0">
                <div className="absolute -inset-2 bg-gradient-to-tr from-amber-600 to-amber-400 rounded-2xl blur-lg opacity-20 group-hover/img:opacity-50 transition duration-1000"></div>
                <div className="w-44 h-44 md:w-60 md:h-60 rounded-2xl overflow-hidden border border-white/10 relative z-10 glass shadow-2xl">
                  <img
                    src={profileImg}
                    alt="Faizan Zahoor"
                    className="w-full h-full object-cover transition-all duration-700 scale-110 group-hover/img:scale-100"
                  />
                  {/* Subtle glass overlay on top of image */}
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/40 to-transparent pointer-events-none"></div>
                </div>
              </div>

              {/* Personal Information */}
              <div className="flex-1 space-y-4 text-center md:text-left">
                <div className="inline-block px-3 py-1 rounded-full border border-amber-500/20 bg-amber-500/5 mb-2">
                <span className="font-mono text-[9px] text-amber-500 uppercase tracking-widest">Open to Opportunities</span>

                </div>
                <h3 className="font-poppins font-bold text-3xl text-white tracking-tighter">
                  Faizan Zahoor
                </h3>

                <div className="h-[1px] w-24 bg-gradient-to-r from-amber-600 to-transparent mb-4 mx-auto md:mx-0"></div>

                <div className="typing-container">
                  <p className="font-mono text-sm text-stone-300 leading-relaxed typing-effect">
                    "I like and trying to creating digital projects that help solve real problems. I focus on writing clear code, building strong apps, and making designs that are easy and fun to use.
                  </p>
                </div>

                <div className="flex gap-4 justify-center md:justify-start pt-4">
                  <div className="flex items-center gap-2 font-mono text-[10px] text-amber-500/80 uppercase tracking-widest">
                    <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
                   Web Developer.
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;