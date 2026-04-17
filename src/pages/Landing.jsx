import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import ParticleCanvas from '../components/animations/ParticleCanvas';
import TypeWriter from '../components/animations/TypeWriter';

const Landing = () => {
  const { t } = useTranslation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-navy text-gray-100 min-h-screen overflow-hidden font-sans">
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 py-20">
        <ParticleCanvas />
        
        {/* Glow Effects */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,229,255,0.08)_0%,_transparent_70%)] pointer-events-none" />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 flex flex-col items-center max-w-5xl mx-auto"
        >
          {/* Top Pill */}
          <div className="-mt-8 mb-14 px-4 py-1.5 rounded-full border border-white/10 glass-strong text-xs text-gray-300 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan animate-pulse"></span>
            Smart Resource Management Platform
          </div>

          {/* Title */}
          <h1 className="text-6xl sm:text-8xl md:text-9xl font-black font-[Outfit] tracking-tighter mb-4">
            <span className="text-white">HACK</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan to-purple drop-shadow-[0_0_15px_rgba(0,229,255,0.5)]">FINITY</span>
          </h1>

          {/* Subtitle / Typewriter */}
          <div className="text-3xl md:text-5xl font-light text-gray-300 mb-6 h-[60px] flex items-center justify-center">
            <TypeWriter 
              words={['Smart Allocation', 'Zero Conflicts', 'Real-Time Visibility']}
              speed={70}
              deleteSpeed={40}
              pauseTime={2000}
            />
            <span className="text-cyan animate-pulse">|</span>
          </div>

          {/* Description */}
          <p className="text-gray-400 max-w-2xl text-lg md:text-xl font-light leading-relaxed mb-10">
            The next-generation platform for hospitals and colleges. Manage beds, labs, and equipment with AI-powered priority allocation, real-time visibility, and zero booking conflicts.
          </p>

          {/* CTA Buttons */}
          <div className="flex items-center justify-center" style={{ marginTop: '2cm' }}>
            <Link 
              to="/login"
              className="group relative px-14 py-6 rounded-2xl bg-cyan text-navy font-extrabold text-2xl md:text-3xl hover:-translate-y-2 hover:shadow-[0_20px_40px_-10px_rgba(0,229,255,0.6)] transition-all duration-300 flex items-center gap-4"
            >
              {t('hero.cta', 'Get Started')} <span className="text-3xl group-hover:translate-x-2 transition-transform">→</span>
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Landing;
