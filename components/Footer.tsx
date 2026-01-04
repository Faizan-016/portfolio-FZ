
import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  const socials = [
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
      )
    },
    {
      name: 'GitHub',
      url: 'https://github.com',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
      )
    },
    {
      name: 'Email',
      url: 'mailto:faizanzcloud@gmail.com',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
      )
    }
  ];

  return (
    <footer className="w-full px-6 flex justify-center mt-12 mb-8">
      <div className="glass w-full max-w-4xl rounded-full px-8 md:px-10 py-4 md:py-5 flex flex-col md:flex-row items-center justify-between space-y-3 md:space-y-0 transition-all duration-300">
        <div className="flex items-center space-x-3">
          <span className="font-poppins font-bold text-amber-500 text-sm tracking-tighter">FZ.</span>
          <p className="font-mono text-[9px] text-stone-600 uppercase tracking-widest border-l border-stone-800 pl-3 py-1">
            © {currentYear} • Faizan Zahoor
          </p>
        </div>
        
        <div className="flex items-center space-x-5">
          {socials.map((social) => (
            <a 
              key={social.name}
              href={social.url} 
              aria-label={social.name}
              target={social.url.startsWith('http') ? "_blank" : "_self"}
              rel={social.url.startsWith('http') ? "noopener noreferrer" : ""}
              className="text-stone-500 hover:text-amber-500 transition-all duration-300 hover:scale-110 active:scale-95 flex items-center justify-center"
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
