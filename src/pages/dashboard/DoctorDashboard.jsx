import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ScrollReveal from '../../components/animations/ScrollReveal';
import useVoiceBooking from '../../hooks/useVoiceBooking';

const conditions = ['Critical', 'Moderate', 'Mild'];
const resources = ['ICU Bed', 'General Bed', 'Ventilator', 'Oxygen Supply'];

const recentBookings = [
  { id: 1, patient: 'Patient #1247', condition: 'Critical', resource: 'ICU Bed #12', status: 'Allocated', time: '10:23 AM' },
  { id: 2, patient: 'Patient #1248', condition: 'Critical', resource: 'ICU Bed', status: 'Waitlisted', time: '10:28 AM' },
  { id: 3, patient: 'Patient #1245', condition: 'Moderate', resource: 'General Bed #23', status: 'Allocated', time: '9:45 AM' },
  { id: 4, patient: 'Patient #1246', condition: 'Mild', resource: 'General Bed #31', status: 'Allocated', time: '9:30 AM' },
];

const DoctorDashboard = () => {
  const [formData, setFormData] = useState({ name: '', age: '', condition: '', resource: '' });
  const [showSuccess, setShowSuccess] = useState(false);
  const [processing, setProcessing] = useState(false);

  // Simple NLP parser for voice commands
  const handleVoiceResult = (text) => {
    const lowerText = text.toLowerCase();
    const newData = { ...formData };
    
    // Parse condition
    if (lowerText.includes('critical')) newData.condition = 'Critical';
    else if (lowerText.includes('moderate')) newData.condition = 'Moderate';
    else if (lowerText.includes('mild')) newData.condition = 'Mild';
    
    // Parse resource
    if (lowerText.includes('icu') || lowerText.includes('intensive care')) newData.resource = 'ICU Bed';
    else if (lowerText.includes('general bed') || lowerText.includes('ward')) newData.resource = 'General Bed';
    else if (lowerText.includes('ventilator')) newData.resource = 'Ventilator';
    else if (lowerText.includes('oxygen')) newData.resource = 'Oxygen Supply';

    // Parse age (look for numbers)
    const ageMatch = lowerText.match(/\b\d+\b/);
    if (ageMatch) {
      newData.age = ageMatch[0];
    }

    setFormData(newData);
  };

  const { isListening, transcript, toggleListening, supported } = useVoiceBooking(handleVoiceResult);

  const handleSubmit = (e) => {
    e.preventDefault();
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
      setFormData({ name: '', age: '', condition: '', resource: '' });
    }, 2000);
  };

  return (
    <div className="w-full max-w-7xl mx-auto">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple/10 border border-purple/20 text-xs text-purple-light mb-3">
              🩺 Doctor Dashboard
            </div>
            <h1 className="text-3xl font-bold font-[Outfit] text-white">Patient Resource Booking</h1>
            <p className="text-gray-400 mt-1">Submit resource requests for your patients</p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Patient Entry Form */}
          <ScrollReveal delay={0.1}>
            <div className="glass-card rounded-2xl p-6 border border-white/5 relative">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-white font-[Outfit] flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan animate-pulse" />
                  New Patient Request
                </h3>
                
                {supported && (
                  <button 
                    type="button" 
                    onClick={toggleListening}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium transition-all ${
                      isListening 
                        ? 'bg-red/20 border-red/40 text-red animate-pulse' 
                        : 'bg-white/5 border-white/10 text-gray-400 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <span className="text-sm">🎙️</span> {isListening ? 'Listening...' : 'Voice Book'}
                  </button>
                )}
              </div>
              
              <AnimatePresence>
                {isListening && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mb-4 p-3 rounded-lg bg-navy-lighter border border-cyan/30 text-sm overflow-hidden text-cyan flex flex-col gap-2"
                  >
                    <div className="flex justify-center gap-1 h-3">
                      {[0,1,2,3,4].map(i => (
                        <motion.div 
                          key={i} 
                          animate={{ scaleY: [1, 2, 1] }} 
                          transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.1 }}
                          className="w-1 bg-cyan rounded-full"
                        />
                      ))}
                    </div>
                    <div className="text-center italic text-xs">
                      {transcript || 'Say "Need an ICU bed for a critical 45 year old"...'}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Patient Name</label>
                  <input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-cyan/50 transition-all"
                    placeholder="Enter patient name" required />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Age</label>
                  <input type="number" value={formData.age} onChange={(e) => setFormData({...formData, age: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-cyan/50 transition-all"
                    placeholder="Age" required />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Condition</label>
                  <div className="grid grid-cols-3 gap-2">
                    {conditions.map((c) => (
                      <button key={c} type="button" onClick={() => setFormData({...formData, condition: c})}
                        className={`py-3 rounded-xl border text-sm font-medium transition-all ${
                          formData.condition === c
                            ? c === 'Critical' ? 'border-red/50 bg-red/10 text-red' : c === 'Moderate' ? 'border-amber/50 bg-amber/10 text-amber' : 'border-green/50 bg-green/10 text-green'
                            : 'border-white/10 bg-white/5 text-gray-400 hover:bg-white/10'
                        }`}>
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Required Resource</label>
                  <select value={formData.resource} onChange={(e) => setFormData({...formData, resource: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-cyan/50 transition-all appearance-none cursor-pointer"
                    required>
                    <option value="" className="bg-navy">Select resource</option>
                    {resources.map((r) => <option key={r} value={r} className="bg-navy">{r}</option>)}
                  </select>
                </div>
                <button type="submit" disabled={processing} className="w-full btn-primary py-3.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2">
                  {processing ? (
                    <>
                      <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                      AI Processing...
                    </>
                  ) : 'Submit Request'}
                </button>
              </form>

              <AnimatePresence>
                {showSuccess && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                    className="mt-4 p-4 rounded-xl bg-green/10 border border-green/20 text-green text-sm flex items-center gap-2">
                    ✅ Resource allocated successfully!
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </ScrollReveal>

          {/* Recent Bookings */}
          <ScrollReveal delay={0.2}>
            <div className="glass-card rounded-2xl p-6 border border-white/5">
              <h3 className="text-lg font-semibold text-white mb-6 font-[Outfit]">Recent Bookings</h3>
              <div className="space-y-3">
                {recentBookings.map((booking, i) => (
                  <motion.div key={booking.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                    className="flex items-center justify-between p-4 rounded-xl bg-white/3 hover:bg-white/5 transition-colors">
                    <div className="flex-1">
                      <div className="text-white font-medium text-sm">{booking.patient}</div>
                      <div className="text-gray-500 text-xs mt-0.5">{booking.resource} • {booking.time}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        booking.condition === 'Critical' ? 'bg-red/20 text-red' :
                        booking.condition === 'Moderate' ? 'bg-amber/20 text-amber' : 'bg-green/20 text-green'
                      }`}>{booking.condition}</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        booking.status === 'Allocated' ? 'bg-cyan/20 text-cyan' : 'bg-amber/20 text-amber'
                      }`}>{booking.status}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
