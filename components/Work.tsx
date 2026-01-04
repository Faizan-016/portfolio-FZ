import React from 'react';

const projects = [
  {
    title: 'Nexus - Chat App',
    category: 'Full Stack Web App',
    description: 'A real-time chat app build with MERN Stack.',
    tags: ['React', 'Mongodb', 'Express', 'Node.js'],
    link: 'https://github.com'
  },
  {
    title: 'Fusion - E-commerce Web',
    category: 'Full Stack Website',
    description: 'A normal e-commerce website.',
    tags: ['Php', 'MySQL', 'HTML','CSS'],
    link: 'https://github.com'
  },
  {
    title: 'Fluffy Bird Game',
    category: 'Console Based',
    description: 'A simple and easy to play game.',
    tags: ['Python'],
    link: 'https://github.com'
  }
];

const Work: React.FC = () => {
  return (
    <section id="work" className="py-12 px-6 flex justify-center scroll-mt-24">
      <div className="max-w-4xl w-full">
        <div className="mb-8">
          <h2 className="font-poppins font-bold text-3xl text-white mb-2">Selected Work</h2>
          <p className="font-mono text-xs text-stone-500 uppercase tracking-widest">Showcasing technical proficiency and design sense.</p>
        </div>
        
        <div className="grid gap-6">
          {projects.map((project, idx) => (
            <div 
              key={idx} 
              className="glass rounded-2xl p-6 md:p-8 hover:bg-stone-900/40 hover:-translate-y-2 hover:scale-[1.01] hover:shadow-2xl hover:shadow-amber-900/20 transition-all duration-500 group cursor-pointer relative overflow-hidden"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
                <div className="flex-1">
                  <span className="font-mono text-[10px] text-amber-600 uppercase tracking-widest block mb-2">{project.category}</span>
                  <div className="flex items-center gap-3">
                    <h3 className="font-poppins font-bold text-2xl text-stone-100 group-hover:text-amber-500 transition-colors">{project.title}</h3>
                    {/* Inline link for small screens/convenience */}
                    <a 
                      href={project.link} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-stone-500 hover:text-amber-500 transition-colors md:hidden"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>
                    </a>
                  </div>
                  
                  {/* Typewriter Animation Wrapper */}
                  <div className="typing-container mt-2">
                    <p className="font-mono text-sm text-stone-400 max-w-lg typing-effect">
                      {project.description}
                    </p>
                  </div>
                </div>
                
                <div className="flex flex-col items-end gap-4">
                  <div className="flex flex-wrap gap-2 justify-end">
                    {project.tags.map(tag => (
                      <span key={tag} className="font-mono text-[9px] px-2 py-1 rounded bg-stone-900 border border-stone-800 text-stone-500 uppercase tracking-widest">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  {/* Desktop Link Button */}
                  <a 
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="hidden md:flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-stone-500 hover:text-amber-500 transition-all duration-300 group/btn"
                  >
                    <span>View Project</span>
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="14" 
                      height="14" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                      className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform"
                    >
                      <path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;