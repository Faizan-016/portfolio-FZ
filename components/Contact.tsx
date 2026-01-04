import React from 'react';

const Contact: React.FC = () => {
  const email = "faizanzcloud@gmail.com";
  // Direct link to Gmail's compose window
  const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`;

  return (
    <section id="contact" className="py-12 px-6 flex justify-center scroll-mt-24">
      <div className="glass max-w-4xl w-full rounded-3xl p-8 md:p-12 text-center">
        <h2 className="font-poppins font-bold text-3xl text-white mb-4">Get In Touch</h2>
        <p className="font-mono text-sm text-stone-400 max-w-md mx-auto mb-8 leading-relaxed">
          I'm currently looking for new opportunities. Whether you have a question or just want to say hi, my inbox is always open.
        </p>
        
        <div className="flex flex-col items-center space-y-4">
          <a 
            href={gmailLink}
            target="_blank"
            rel="noopener noreferrer"
            className="font-poppins font-bold text-2xl md:text-4xl text-stone-100 hover:text-amber-500 transition-colors tracking-tight underline decoration-amber-600/30 underline-offset-8"
          >
            {email}
          </a>
          <p className="font-mono text-[10px] text-stone-500 uppercase tracking-[0.3em] mt-4">
            From Pakistan • Crafting modern web experiences
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;