import { motion } from 'framer-motion';
import Sidebar, { useSidebar } from './Sidebar';

const DashboardLayout = ({ children }) => {
  const { isOpen, toggleMobile } = useSidebar();

  return (
    <div className="min-h-screen bg-navy">
      <Sidebar />

      {/* Main Content Area */}
      <motion.div
        animate={{ marginLeft: window.innerWidth >= 768 ? (isOpen ? 256 : 72) : 0 }}
        transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="min-h-screen"
      >
        {/* Top Bar */}
        <header className="sticky top-0 z-30 glass-strong border-b border-white/5">
          <div className="flex items-center justify-between px-4 md:px-6 py-3">
            {/* Mobile menu toggle */}
            <button
              onClick={toggleMobile}
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-xl bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-all"
              aria-label="Toggle menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            {/* Breadcrumb / Page Context */}
            <div className="hidden md:flex items-center gap-2 text-sm text-gray-400">
              <span className="text-gray-500">HACKFINITY</span>
              <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <span className="text-white font-medium">Dashboard</span>
            </div>

            {/* Right side actions */}
            <div className="flex items-center gap-3">
              {/* Notification bell */}
              <a
                href="/notifications"
                className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-all"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                {/* Unread badge */}
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-red text-[10px] font-bold text-white flex items-center justify-center animate-pulse">
                  3
                </span>
              </a>

              {/* User avatar */}
              <div className="flex items-center gap-3 pl-3 border-l border-white/10">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan to-purple flex items-center justify-center text-sm font-bold text-navy">
                  A
                </div>
                <div className="hidden sm:block">
                  <div className="text-sm font-medium text-white">Admin</div>
                  <div className="text-xs text-gray-500">admin@hackfinity.com</div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4 md:p-6 lg:p-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </main>
      </motion.div>
    </div>
  );
};

export default DashboardLayout;
