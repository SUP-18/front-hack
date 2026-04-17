import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const sections = [
  { id: 'hero', name: 'Home', icon: '🏠' },
  { id: 'features', name: 'Features', icon: '✨' },
  { id: 'how-it-works', name: 'How It Works', icon: '🔄' },
  { id: 'roles', name: 'Role Access', icon: '👥' },
  { id: 'engine', name: 'AI Engine', icon: '🧠' },
  { id: 'digital-twin', name: 'Digital Twin', icon: '🏥' },
  { id: 'voice', name: 'Voice Booking', icon: '🎙️' },
  { id: 'analytics', name: 'Analytics', icon: '📊' },
];

const LandingSidebar = () => {
  const [activeId, setActiveId] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 2.5;

      // Find the current section
      for (let i = sections.length - 1; i >= 0; i--) {
        const _id = sections[i].id;
        const element = document.getElementById(_id);
        if (element && element.offsetTop <= scrollPosition) {
          setActiveId(_id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const top = element.offsetTop;
      window.scrollTo({
        top: top,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="hidden xl:flex fixed left-4 top-1/2 -translate-y-1/2 z-40 glass-strong py-4 px-2 rounded-2xl flex-col gap-3 shadow-2xl shadow-cyan/10 border border-white/10">
      {sections.map((sec) => (
        <button
          key={sec.id}
          onClick={() => scrollTo(sec.id)}
          className={`relative group p-3 rounded-xl transition-all duration-300 ${
            activeId === sec.id
              ? 'bg-cyan/20 text-cyan scale-110 shadow-[0_0_15px_rgba(0,229,255,0.4)]'
              : 'text-gray-400 hover:text-white hover:bg-white/10 opacity-70 hover:opacity-100'
          }`}
        >
          <span className="text-xl">{sec.icon}</span>
          
          {/* Tooltip */}
          <div className="absolute left-full ml-4 px-3 py-1.5 rounded-lg bg-navy-lighter glass-strong border border-white/10 text-white text-xs font-medium whitespace-nowrap opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 shadow-xl pointer-events-none">
            {sec.name}
            <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-white/10" />
          </div>
        </button>
      ))}
    </div>
  );
};

export default LandingSidebar;
