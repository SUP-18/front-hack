import { useState, createContext, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const SidebarContext = createContext();

export const useSidebar = () => useContext(SidebarContext);

const navSections = [
  {
    title: 'Overview',
    links: [
      { name: 'Admin Dashboard', path: '/dashboard/admin', icon: '👑', roles: ['admin'] },
      { name: 'Doctor Dashboard', path: '/dashboard/doctor', icon: '🩺', roles: ['doctor'] },
      { name: 'Student Dashboard', path: '/dashboard/student', icon: '🎓', roles: ['student'] },
    ],
  },
  {
    title: 'Management',
    links: [
      { name: 'Resources', path: '/resources', icon: '📦' },
      { name: 'Allocations', path: '/allocations', icon: '🧠' },
      { name: 'Digital Twin', path: '/digital-twin', icon: '🏥' },
    ],
  },
  {
    title: 'Records',
    links: [
      { name: 'History', path: '/history', icon: '📋' },
      { name: 'Analytics', path: '/analytics', icon: '📊' },
      { name: 'Notifications', path: '/notifications', icon: '🔔' },
    ],
  },
  {
    title: 'Account',
    links: [
      { name: 'Settings', path: '/settings', icon: '⚙️' },
    ],
  },
];

export const SidebarProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const toggle = () => setIsOpen(prev => !prev);
  const toggleMobile = () => setIsMobileOpen(prev => !prev);
  const closeMobile = () => setIsMobileOpen(false);

  return (
    <SidebarContext.Provider value={{ isOpen, isMobileOpen, toggle, toggleMobile, closeMobile }}>
      {children}
    </SidebarContext.Provider>
  );
};

const Sidebar = () => {
  const { isOpen, isMobileOpen, toggle, closeMobile } = useSidebar();
  const location = useLocation();

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className={`flex items-center ${isOpen ? 'justify-between' : 'justify-center'} p-4 border-b border-white/5`}>
        {isOpen && (
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan to-purple flex items-center justify-center font-bold text-navy text-sm shadow-lg shadow-cyan/20">
              H
            </div>
            <span className="text-lg font-bold font-[Outfit] tracking-wider">
              <span className="text-white">HACK</span>
              <span className="text-cyan">FINITY</span>
            </span>
          </Link>
        )}
        {!isOpen && (
          <Link to="/">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan to-purple flex items-center justify-center font-bold text-navy text-sm shadow-lg shadow-cyan/20">
              H
            </div>
          </Link>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-6 scrollbar-thin">
        {navSections.map((section) => (
          <div key={section.title}>
            {isOpen && (
              <div className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-gray-500">
                {section.title}
              </div>
            )}
            <div className="space-y-1">
              {section.links.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={closeMobile}
                    title={!isOpen ? link.name : undefined}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group relative
                      ${isActive
                        ? 'bg-cyan/10 text-cyan border border-cyan/20 shadow-sm shadow-cyan/5'
                        : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
                      }
                      ${!isOpen ? 'justify-center' : ''}
                    `}
                  >
                    <span className={`text-lg flex-shrink-0 transition-transform duration-200 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`}>
                      {link.icon}
                    </span>
                    {isOpen && <span className="truncate">{link.name}</span>}
                    {isActive && (
                      <motion.div
                        layoutId="sidebar-indicator"
                        className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r-full bg-cyan"
                        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                      />
                    )}
                    {/* Tooltip for collapsed state */}
                    {!isOpen && (
                      <div className="absolute left-full ml-3 px-3 py-1.5 rounded-lg bg-navy-lighter border border-white/10 text-white text-xs font-medium whitespace-nowrap opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 shadow-xl pointer-events-none">
                        {link.name}
                        <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-navy-lighter" />
                      </div>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Collapse Toggle (Desktop) */}
      <div className="p-3 border-t border-white/5">
        <button
          onClick={toggle}
          className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-all text-sm"
        >
          <svg
            className={`w-5 h-5 transition-transform duration-300 ${isOpen ? '' : 'rotate-180'}`}
            fill="none" stroke="currentColor" viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
          </svg>
          {isOpen && <span className="text-xs">Collapse</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.aside
        animate={{ width: isOpen ? 256 : 72 }}
        transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="hidden md:flex fixed left-0 top-0 bottom-0 z-40 flex-col glass-strong border-r border-white/5"
      >
        {sidebarContent}
      </motion.aside>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMobile}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed left-0 top-0 bottom-0 z-50 w-[260px] flex flex-col glass-strong border-r border-white/5 md:hidden"
            >
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;
