import { useState } from 'react';
import { motion } from 'framer-motion';
import ScrollReveal from '../components/animations/ScrollReveal';

const Settings = () => {
  const [theme, setTheme] = useState('dark');
  const [language, setLanguage] = useState('en');
  const [notifications, setNotifications] = useState({
    allocations: true, waitlist: true, conflicts: true, lowResource: true, email: false,
  });

  return (
    <div className="w-full max-w-7xl mx-auto">
      <div className="max-w-3xl mx-auto">
        <ScrollReveal>
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple/10 border border-purple/20 text-xs text-purple-light mb-3">⚙️ Settings</div>
            <h1 className="text-3xl font-bold font-[Outfit] text-white">Preferences</h1>
            <p className="text-gray-400 mt-1">Customize your HACKFINITY experience</p>
          </div>
        </ScrollReveal>

        <div className="space-y-6">
          {/* Profile */}
          <ScrollReveal delay={0.1}>
            <div className="glass-card rounded-2xl p-6 border border-white/5">
              <h3 className="text-lg font-semibold text-white mb-6 font-[Outfit]">Profile</h3>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan to-purple flex items-center justify-center text-2xl font-bold text-navy">A</div>
                <div>
                  <div className="text-white font-medium">Admin User</div>
                  <div className="text-gray-400 text-sm">admin@hackfinity.com</div>
                  <div className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full bg-cyan/20 text-cyan text-xs">👑 Admin</div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Display Name</label>
                  <input type="text" defaultValue="Admin User" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-cyan/50 transition-all" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Email</label>
                  <input type="email" defaultValue="admin@hackfinity.com" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-cyan/50 transition-all" />
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Theme */}
          <ScrollReveal delay={0.15}>
            <div className="glass-card rounded-2xl p-6 border border-white/5">
              <h3 className="text-lg font-semibold text-white mb-4 font-[Outfit]">Appearance</h3>
              <div className="grid grid-cols-2 gap-3">
                <button onClick={() => setTheme('dark')} className={`p-4 rounded-xl border text-left transition-all ${theme === 'dark' ? 'border-cyan/50 bg-cyan/10' : 'border-white/10 bg-white/5'}`}>
                  <div className="text-lg mb-2">🌙</div>
                  <div className="text-white text-sm font-medium">Dark Mode</div>
                  <div className="text-gray-400 text-xs mt-0.5">Default theme</div>
                </button>
                <button onClick={() => setTheme('light')} className={`p-4 rounded-xl border text-left transition-all ${theme === 'light' ? 'border-cyan/50 bg-cyan/10' : 'border-white/10 bg-white/5'}`}>
                  <div className="text-lg mb-2">☀️</div>
                  <div className="text-white text-sm font-medium">Light Mode</div>
                  <div className="text-gray-400 text-xs mt-0.5">Coming soon</div>
                </button>
              </div>
            </div>
          </ScrollReveal>

          {/* Language */}
          <ScrollReveal delay={0.2}>
            <div className="glass-card rounded-2xl p-6 border border-white/5">
              <h3 className="text-lg font-semibold text-white mb-4 font-[Outfit]">Language</h3>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { code: 'en', name: 'English', flag: '🇺🇸' },
                  { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
                  { code: 'te', name: 'తెలుగు', flag: '🇮🇳' },
                ].map((lang) => (
                  <button key={lang.code} onClick={() => setLanguage(lang.code)}
                    className={`p-4 rounded-xl border text-center transition-all ${language === lang.code ? 'border-cyan/50 bg-cyan/10' : 'border-white/10 bg-white/5 hover:bg-white/10'}`}>
                    <div className="text-2xl mb-1">{lang.flag}</div>
                    <div className="text-white text-sm font-medium">{lang.name}</div>
                  </button>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Notifications */}
          <ScrollReveal delay={0.25}>
            <div className="glass-card rounded-2xl p-6 border border-white/5">
              <h3 className="text-lg font-semibold text-white mb-4 font-[Outfit]">Notification Preferences</h3>
              <div className="space-y-4">
                {[
                  { key: 'allocations', label: 'Allocation Confirmations', desc: 'When a resource is allocated to your request' },
                  { key: 'waitlist', label: 'Waitlist Updates', desc: 'Position changes and auto-allocations' },
                  { key: 'conflicts', label: 'Conflict Alerts', desc: 'When booking conflicts are detected' },
                  { key: 'lowResource', label: 'Low Resource Warnings', desc: 'When availability drops below 20%' },
                  { key: 'email', label: 'Email Notifications', desc: 'Receive alerts via email' },
                ].map((pref) => (
                  <div key={pref.key} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/3 transition-colors">
                    <div>
                      <div className="text-white text-sm font-medium">{pref.label}</div>
                      <div className="text-gray-500 text-xs mt-0.5">{pref.desc}</div>
                    </div>
                    <button onClick={() => setNotifications(prev => ({...prev, [pref.key]: !prev[pref.key]}))}
                      className={`w-12 h-7 rounded-full transition-all relative ${notifications[pref.key] ? 'bg-cyan' : 'bg-gray-600'}`}>
                      <motion.div animate={{ x: notifications[pref.key] ? 20 : 2 }}
                        className="absolute top-1 w-5 h-5 rounded-full bg-white shadow-md" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Save */}
          <ScrollReveal delay={0.3}>
            <button className="btn-primary w-full py-3.5 rounded-xl text-sm font-semibold">Save Changes</button>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
};

export default Settings;
