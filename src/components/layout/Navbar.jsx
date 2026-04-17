import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
  { code: 'te', name: 'తెలుగు', flag: '🇮🇳' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const { i18n, t } = useTranslation();
  
  // Find current lang object based on i18n.language, default to en
  const currentLang = languages.find(l => l.code === i18n.language?.split('-')[0]) || languages[0];
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const handleLanguageChange = (lang) => {
    i18n.changeLanguage(lang.code);
    setLangOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 flex justify-center ${
        scrolled
          ? 'glass-strong shadow-lg shadow-black/20 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="w-full px-4 md:px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-cyan to-purple flex items-center justify-center font-bold text-navy text-lg shadow-lg shadow-cyan/20 group-hover:shadow-cyan/40 transition-shadow">
              H
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-cyan to-purple opacity-0 group-hover:opacity-50 blur-lg transition-opacity" />
            </div>
            <span className="text-xl font-bold font-[Outfit] tracking-wider">
              <span className="text-white">HACK</span>
              <span className="text-cyan">FINITY</span>
            </span>
          </Link>

        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
