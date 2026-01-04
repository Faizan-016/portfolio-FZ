
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const navItems = ['About', 'Projects', 'Contact'];

  useEffect(() => {
    const handleScroll = () => {
      // Threshold of 50px to trigger the shrink effect
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ease-in-out ${
        isScrolled ? 'top-4 w-[85%] md:w-[75%]' : 'top-6 w-[90%] max-w-4xl'
      }`}
    >
      <nav 
        className={`glass rounded-full flex items-center justify-between transition-all duration-500 ease-in-out ${
          isScrolled 
            ? 'px-6 md:px-8 py-2.5 bg-stone-900/60 shadow-lg' 
            : 'px-6 md:px-8 py-4 bg-stone-900/40'
        }`}
      >
        <div className={`font-poppins font-bold tracking-tighter text-amber-500 transition-all duration-500 ${
          isScrolled ? 'text-lg' : 'text-xl'
        }`}>
          FZ.
        </div>
        
        <ul className="flex space-x-4 md:space-x-8">
          {navItems.map((item) => (
            <li key={item}>
              <a 
                href={`#${item.toLowerCase() === 'projects' ? 'work' : item.toLowerCase()}`} 
                className={`font-mono uppercase tracking-widest text-stone-400 hover:text-amber-200 transition-all duration-300 ${
                  isScrolled ? 'text-[8px] md:text-[10px]' : 'text-[9px] md:text-xs'
                }`}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
