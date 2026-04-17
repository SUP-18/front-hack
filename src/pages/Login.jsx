import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('doctor');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Mock login/register -> navigate to appropriate dashboard
    setTimeout(() => {
      setLoading(false);
      // For demo, if it's login we assume role is doctor, or use selected role for register
      const targetRole = isLogin ? 'admin' : role; // mock logic
      navigate(`/dashboard/${targetRole}`);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20 relative bg-navy overflow-hidden">
      {/* Premium Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(0,229,255,0.08)_0%,_transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(124,58,237,0.12)_0%,_transparent_60%)]" />
      
      {/* Floating Particles/Stars */}
      <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-cyan rounded-full animate-pulse blur-[1px]" />
      <div className="absolute top-3/4 right-1/4 w-1.5 h-1.5 bg-purple rounded-full animate-ping blur-[1px] opacity-70" />
      <div className="absolute bottom-1/4 left-1/3 w-2 h-2 bg-blue-500 rounded-full animate-pulse blur-[2px] opacity-50" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-[480px]"
      >
        {/* Soft Glow Behind Card */}
        <div className="absolute -inset-1 bg-gradient-to-br from-cyan/20 to-purple/20 rounded-[32px] blur-xl opacity-50" />

        <div className="relative glass-strong rounded-[28px] p-8 sm:p-10 shadow-2xl shadow-black/40 border border-white/10 backdrop-blur-2xl">
          
          {/* Header */}
          <div className="text-center mb-10">
            <Link to="/" className="inline-flex items-center gap-3 mb-8 group">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan to-purple p-[1px] group-hover:shadow-[0_0_20px_rgba(0,229,255,0.4)] transition-shadow duration-300">
                <div className="w-full h-full bg-navy rounded-2xl flex items-center justify-center">
                  <span className="font-black text-transparent bg-clip-text bg-gradient-to-br from-cyan to-purple text-xl">
                    H
                  </span>
                </div>
              </div>
              <span className="text-2xl font-bold font-[Outfit] tracking-wide">
                <span className="text-white">HACK</span>
                <span className="text-cyan">FINITY</span>
              </span>
            </Link>
            
            {/* Tabs */}
            <div className="flex p-1 bg-black/30 rounded-2xl mb-8 relative border border-white/5 mx-auto max-w-sm">
              <div
                className={`absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] bg-white/10 rounded-xl transition-transform duration-300 ease-out border border-white/10 shadow-[0_0_10px_rgba(255,255,255,0.05)] ${
                  !isLogin ? 'translate-x-full' : ''
                }`}
              />
              <button
                type="button"
                onClick={() => setIsLogin(true)}
                className={`flex-1 py-3 text-sm font-bold tracking-wide relative z-10 transition-colors ${
                  isLogin ? 'text-white' : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setIsLogin(false)}
                className={`flex-1 py-3 text-sm font-bold tracking-wide relative z-10 transition-colors ${
                  !isLogin ? 'text-white' : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                Create Account
              </button>
            </div>
            
            <h2 className="text-3xl font-bold text-white font-[Outfit] tracking-tight">
              {isLogin ? 'Welcome back' : 'Create an account'}
            </h2>
            <p className="text-gray-400 text-sm mt-3 font-medium">
              Join the most advanced resource management platform
            </p>
          </div>

          {/* Social Auth */}
          <button className="w-full flex items-center justify-center gap-3 py-3.5 rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] transition-all duration-300 text-white text-sm font-semibold mb-8 group">
            <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continue with Google
          </button>

          <div className="relative mb-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10" />
            </div>
            <div className="relative flex justify-center text-xs uppercase tracking-widest font-semibold">
              <span className="bg-[#0f172a] px-4 text-gray-500 rounded-full">Or continue with email</span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="space-y-5">
              <AnimatePresence mode="wait">
                {!isLogin && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2 ml-1">Full Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-5 py-4 rounded-2xl bg-black/20 border border-white/5 text-white placeholder-gray-600 text-sm focus:outline-none focus:border-cyan/50 focus:ring-2 focus:ring-cyan/20 focus:bg-white/5 transition-all"
                      placeholder="John Doe"
                      required={!isLogin}
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2 ml-1">Account Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-5 py-4 rounded-2xl bg-black/20 border border-white/5 text-white placeholder-gray-600 text-sm focus:outline-none focus:border-cyan/50 focus:ring-2 focus:ring-cyan/20 focus:bg-white/5 transition-all"
                  placeholder="name@institution.edu"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2 ml-1">Secure Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-5 py-4 rounded-2xl bg-black/20 border border-white/5 text-white placeholder-gray-600 text-sm focus:outline-none focus:border-cyan/50 focus:ring-2 focus:ring-cyan/20 focus:bg-white/5 transition-all"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <AnimatePresence>
              {!isLogin && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="pt-2"
                >
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3 ml-1">Select Your Role</label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { value: 'admin', label: 'Admin', icon: '👑', color: 'from-amber-400/20 to-amber-600/20', shadow: 'shadow-amber-500/20' },
                      { value: 'doctor', label: 'Doctor', icon: '🩺', color: 'from-cyan/20 to-blue-500/20', shadow: 'shadow-cyan/20' },
                      { value: 'student', label: 'Student', icon: '🎓', color: 'from-purple/20 to-pink-500/20', shadow: 'shadow-purple/20' },
                    ].map((r) => {
                      const isActive = role === r.value;
                      return (
                        <button
                          key={r.value}
                          type="button"
                          onClick={() => setRole(r.value)}
                          className={`relative flex flex-col items-center justify-center gap-2 py-4 rounded-2xl border transition-all duration-300 overflow-hidden ${
                            isActive
                              ? `border-white/20 bg-gradient-to-b ${r.color} shadow-[0_0_15px_rgba(0,0,0,0)] ${r.shadow}`
                              : 'border-white/5 bg-black/20 text-gray-400 hover:bg-white/5 hover:border-white/10'
                          }`}
                        >
                          {isActive && <div className="absolute inset-0 bg-white/5" />}
                          <span className={`text-2xl transition-transform duration-300 ${isActive ? 'scale-110 drop-shadow-md' : 'grayscale opacity-70'}`}>
                            {r.icon}
                          </span>
                          <span className={`text-xs font-bold tracking-wide relative z-10 ${isActive ? 'text-white' : ''}`}>
                            {r.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="submit"
              disabled={loading || !email || !password || (!isLogin && !name)}
              className="w-full btn-primary py-4 rounded-2xl text-[15px] font-bold mt-8 shadow-xl shadow-cyan/20 disabled:opacity-50 disabled:cursor-not-allowed group"
            >
              <span className="flex items-center justify-center gap-2">
                {loading ? (
                  <>
                    <svg className="animate-spin w-5 h-5 text-navy" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Processing...
                  </>
                ) : (
                  <>
                    {isLogin ? 'Sign In' : 'Complete Registration'}
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </>
                )}
              </span>
            </button>
            
            <p className="text-center text-xs text-gray-500 mt-6 font-medium">
              By continuing, you agree to our{' '}
              <a href="#" className="text-cyan hover:underline underline-offset-2">Terms of Service</a> and{' '}
              <a href="#" className="text-cyan hover:underline underline-offset-2">Privacy Policy</a>.
            </p>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
