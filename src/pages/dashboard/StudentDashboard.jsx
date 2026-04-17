import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ScrollReveal from '../../components/animations/ScrollReveal';
import useVoiceBooking from '../../hooks/useVoiceBooking';

const labs = ['Chemistry Lab', 'Physics Lab', 'Computer Lab', 'Biology Lab', 'Electronics Lab'];
const timeSlots = ['09:00 AM', '10:00 AM', '11:00 AM', '01:00 PM', '02:00 PM', '03:00 PM'];

const StudentDashboard = () => {
  const [selectedLab, setSelectedLab] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [purpose, setPurpose] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [processing, setProcessing] = useState(false);

  // NLP parser for lab voice commands
  const handleVoiceResult = (text) => {
    const lowerText = text.toLowerCase();
    
    // Parse Lab
    if (lowerText.includes('chemistry')) setSelectedLab('Chemistry Lab');
    else if (lowerText.includes('physics')) setSelectedLab('Physics Lab');
    else if (lowerText.includes('computer') || lowerText.includes('coding')) setSelectedLab('Computer Lab');
    else if (lowerText.includes('biology')) setSelectedLab('Biology Lab');
    else if (lowerText.includes('electronics')) setSelectedLab('Electronics Lab');

    // Parse Time
    if (lowerText.includes('9') || lowerText.includes('nine')) setSelectedTime('09:00 AM');
    else if (lowerText.includes('10') || lowerText.includes('ten')) setSelectedTime('10:00 AM');
    else if (lowerText.includes('11') || lowerText.includes('eleven')) setSelectedTime('11:00 AM');
    else if (lowerText.includes('1 ') || lowerText.includes('one')) setSelectedTime('01:00 PM');
    else if (lowerText.includes('2 ') || lowerText.includes('two')) setSelectedTime('02:00 PM');
    else if (lowerText.includes('3 ') || lowerText.includes('three')) setSelectedTime('03:00 PM');

    setPurpose(text); // Use transcript as purpose
  };

  const { isListening, transcript, toggleListening, supported } = useVoiceBooking(handleVoiceResult);

  const handleSubmit = (e) => {
    e.preventDefault();
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
      setSelectedLab('');
      setSelectedTime('');
      setPurpose('');
    }, 1500);
  };

  return (
    <div className="w-full max-w-7xl mx-auto">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan/10 border border-cyan/20 text-xs text-cyan mb-3">
              🎓 Student Dashboard
            </div>
            <h1 className="text-3xl font-bold font-[Outfit] text-white">Lab & Equipment Booking</h1>
            <p className="text-gray-400 mt-1">Reserve college resources for your projects and assignments</p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Booking Form */}
          <ScrollReveal delay={0.1}>
            <div className="glass-card rounded-2xl p-6 border border-white/5 relative">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-white font-[Outfit] flex items-center gap-2">
                  <span className="text-cyan">📅</span>
                  New Reservation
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
                      {transcript || 'Say "Need the computer lab at 10 AM"...'}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Select Lab</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {labs.map((lab) => (
                      <button key={lab} type="button" onClick={() => setSelectedLab(lab)}
                        className={`p-3 rounded-xl border text-sm text-center transition-all ${
                          selectedLab === lab ? 'bg-cyan/10 border-cyan text-cyan scale-[1.02]' : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
                        }`}>
                        {lab}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">Select Time</label>
                  <div className="grid grid-cols-3 gap-2">
                    {timeSlots.map((time) => (
                      <button key={time} type="button" onClick={() => setSelectedTime(time)}
                        className={`py-2 rounded-xl border text-sm text-center transition-all ${
                          selectedTime === time ? 'bg-purple/20 border-purple text-purple-light' : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
                        }`}>
                        {time}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Purpose</label>
                  <input type="text" value={purpose} onChange={(e) => setPurpose(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-cyan/50 transition-all"
                    placeholder="e.g. Final Year Project" required />
                </div>

                <button type="submit" disabled={processing || !selectedLab || !selectedTime} className="w-full btn-primary py-3.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-50">
                  {processing ? 'Processing...' : 'Confirm Booking'}
                </button>
              </form>

              <AnimatePresence>
                {showSuccess && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                    className="mt-4 p-4 rounded-xl bg-green/10 border border-green/20 text-green text-sm flex items-center gap-2">
                    ✅ Lab booked successfully!
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </ScrollReveal>

          {/* My Bookings */}
          <ScrollReveal delay={0.2}>
            <div className="glass-card rounded-2xl p-6 border border-white/5">
              <h3 className="text-lg font-semibold text-white mb-6 font-[Outfit]">My Active Bookings</h3>
              
              <div className="relative border-l border-white/10 ml-3 space-y-6">
                {[
                  { title: 'Computer Lab', time: 'Today, 02:00 PM', duration: '2 Hours', status: 'Upcoming' },
                  { title: 'Physics Lab', time: 'Yesterday, 10:00 AM', duration: '1 Hour', status: 'Completed' }
                ].map((item, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + (i * 0.1) }} className="relative pl-6">
                    <div className="absolute w-3 h-3 rounded-full bg-cyan -left-[6.5px] top-1.5 ring-4 ring-navy" />
                    <div className="p-4 rounded-xl bg-white/3 border border-white/5 hover:bg-white/5 transition-colors">
                      <div className="flex justify-between items-start mb-1">
                        <div className="text-white font-medium">{item.title}</div>
                        <span className={`text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full ${
                          item.status === 'Upcoming' ? 'bg-cyan/20 text-cyan' : 'bg-green/20 text-green'
                        }`}>{item.status}</span>
                      </div>
                      <div className="text-gray-400 text-sm">{item.time} ({item.duration})</div>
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

export default StudentDashboard;
