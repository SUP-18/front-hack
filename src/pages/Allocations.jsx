import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ScrollReveal from '../components/animations/ScrollReveal';

const initialQueue = [
  { id: 1, name: 'Patient #1247', condition: 'Critical', resource: 'ICU Bed', time: '10:23 AM', waitMin: 2, priority: 1, boosted: false },
  { id: 2, name: 'Patient #1248', condition: 'Critical', resource: 'ICU Bed', time: '10:28 AM', waitMin: 5, priority: 1, boosted: false },
  { id: 3, name: 'Patient #1250', condition: 'Moderate', resource: 'Ventilator', time: '10:15 AM', waitMin: 18, priority: 2, boosted: false },
  { id: 4, name: 'Patient #1251', condition: 'Moderate', resource: 'General Bed', time: '9:55 AM', waitMin: 35, priority: 1, boosted: true },
  { id: 5, name: 'Patient #1245', condition: 'Mild', resource: 'General Bed', time: '10:05 AM', waitMin: 28, priority: 3, boosted: false },
  { id: 6, name: 'Patient #1246', condition: 'Mild', resource: 'General Bed', time: '9:48 AM', waitMin: 42, priority: 2, boosted: true },
];

const decisionLog = [
  { id: 1, time: '10:25 AM', decision: 'Allocated ICU Bed #12 to Patient #1247', reason: 'Critical condition, earliest request at 10:23 AM', type: 'allocated' },
  { id: 2, time: '10:28 AM', decision: 'Patient #1248 added to waitlist', reason: 'No ICU Beds available. Position: #1 in queue', type: 'waitlisted' },
  { id: 3, time: '10:30 AM', decision: 'Priority boost: Patient #1251 (Moderate → Critical)', reason: 'Anti-starvation: waiting 35+ minutes. Auto-boosted by one level', type: 'boosted' },
  { id: 4, time: '10:32 AM', decision: 'Priority boost: Patient #1246 (Mild → Moderate)', reason: 'Anti-starvation: waiting 42+ minutes. Auto-boosted by one level', type: 'boosted' },
  { id: 5, time: '10:35 AM', decision: 'Allocated General Bed #23 to Patient #1251', reason: 'Boosted priority (was Moderate, now Critical-equivalent). Earliest boosted request', type: 'allocated' },
];

const conditionColors = {
  Critical: { bg: 'bg-red/20', text: 'text-red', border: 'border-red/30' },
  Moderate: { bg: 'bg-amber/20', text: 'text-amber', border: 'border-amber/30' },
  Mild: { bg: 'bg-green/20', text: 'text-green', border: 'border-green/30' },
};

const Allocations = () => {
  const [queue, setQueue] = useState(initialQueue);
  const [processing, setProcessing] = useState(false);
  const [activeTab, setActiveTab] = useState('queue');

  // Simulate live queue updates
  useEffect(() => {
    const interval = setInterval(() => {
      setQueue(prev => prev.map(item => ({
        ...item,
        waitMin: item.waitMin + 1,
        boosted: item.waitMin + 1 >= 30 ? true : item.boosted,
        priority: item.waitMin + 1 >= 30 && !item.boosted ? Math.max(1, item.priority - 1) : item.priority,
      })));
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const sortedQueue = [...queue].sort((a, b) => a.priority - b.priority || a.waitMin - b.waitMin);

  return (
    <div className="w-full max-w-7xl mx-auto">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple/10 border border-purple/20 text-xs text-purple-light mb-3">
              🧠 HACKFINITY AI Core
            </div>
            <h1 className="text-3xl font-bold font-[Outfit] text-white">Priority Allocation Engine</h1>
            <p className="text-gray-400 mt-1">Live allocation queue powered by AI priority scoring</p>
          </div>
        </ScrollReveal>

        {/* AI Processing Banner */}
        <ScrollReveal delay={0.1}>
          <div className="glass rounded-2xl p-4 mb-8 border border-purple/20 flex items-center gap-4">
            <div className="flex gap-1">
              {[0, 1, 2, 3, 4].map((i) => (
                <motion.div key={i} animate={{ scaleY: [1, 1.8, 1] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.1 }}
                  className="w-1 h-4 rounded-full bg-purple" />
              ))}
            </div>
            <div>
              <span className="text-white text-sm font-medium">HACKFINITY AI Core — Active</span>
              <span className="text-gray-400 text-xs ml-3">Processing {queue.length} requests • Anti-starvation monitoring enabled</span>
            </div>
            <span className="ml-auto flex items-center gap-1.5 text-xs text-green"><span className="w-2 h-2 rounded-full bg-green animate-pulse" /> Live</span>
          </div>
        </ScrollReveal>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {[
            { id: 'queue', label: 'Priority Queue', icon: '📊' },
            { id: 'log', label: 'Decision Log', icon: '📝' },
            { id: 'waitlist', label: 'Waitlist', icon: '⏳' },
          ].map((tab) => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
                activeTab === tab.id ? 'bg-cyan/20 text-cyan border border-cyan/30' : 'bg-white/5 text-gray-400 border border-white/5 hover:bg-white/10'
              }`}>
              <span>{tab.icon}</span>{tab.label}
            </button>
          ))}
        </div>

        {/* Queue Panel */}
        {activeTab === 'queue' && (
          <ScrollReveal>
            <div className="glass-card rounded-2xl border border-white/5 overflow-hidden">
              <div className="p-4 border-b border-white/5 flex items-center justify-between">
                <h3 className="text-white font-semibold font-[Outfit]">Live Priority Queue</h3>
                <span className="text-xs text-gray-400">Sorted by priority • {sortedQueue.length} requests</span>
              </div>
              <div className="divide-y divide-white/5">
                {sortedQueue.map((item, i) => {
                  const colors = conditionColors[item.condition];
                  return (
                    <motion.div key={item.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                      className="flex items-center gap-4 p-4 hover:bg-white/3 transition-colors">
                      {/* Priority badge */}
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold ${
                        item.priority === 1 ? 'bg-red/20 text-red' : item.priority === 2 ? 'bg-amber/20 text-amber' : 'bg-green/20 text-green'
                      }`}>P{item.priority}</div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-white font-medium text-sm">{item.name}</span>
                          {item.boosted && (
                            <span className="px-2 py-0.5 rounded-full bg-purple/20 text-purple-light text-xs font-medium flex items-center gap-1">
                              ⬆️ Boosted
                            </span>
                          )}
                        </div>
                        <div className="text-gray-500 text-xs mt-0.5">
                          {item.resource} • Requested at {item.time}
                        </div>
                      </div>

                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${colors.bg} ${colors.text}`}>
                        {item.condition}
                      </span>
                      
                      <div className="text-right">
                        <div className="text-white text-sm font-mono">{item.waitMin}m</div>
                        <div className="text-gray-500 text-xs">waiting</div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>
        )}

        {/* Decision Log */}
        {activeTab === 'log' && (
          <ScrollReveal>
            <div className="glass-card rounded-2xl border border-white/5 overflow-hidden">
              <div className="p-4 border-b border-white/5">
                <h3 className="text-white font-semibold font-[Outfit]">AI Decision Log</h3>
              </div>
              <div className="divide-y divide-white/5">
                {decisionLog.map((log, i) => (
                  <motion.div key={log.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.1 }}
                    className="p-4 hover:bg-white/3 transition-colors">
                    <div className="flex items-start gap-3">
                      <span className={`mt-0.5 text-lg ${
                        log.type === 'allocated' ? '' : log.type === 'waitlisted' ? '' : ''
                      }`}>
                        {log.type === 'allocated' ? '✅' : log.type === 'waitlisted' ? '⏳' : '⬆️'}
                      </span>
                      <div className="flex-1">
                        <div className="text-white text-sm font-medium">{log.decision}</div>
                        <div className="text-gray-400 text-xs mt-1 italic">"{log.reason}"</div>
                        <div className="text-gray-500 text-xs mt-1 font-mono">{log.time}</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        )}

        {/* Waitlist */}
        {activeTab === 'waitlist' && (
          <ScrollReveal>
            <div className="glass-card rounded-2xl border border-white/5 overflow-hidden">
              <div className="p-4 border-b border-white/5">
                <h3 className="text-white font-semibold font-[Outfit]">Active Waitlist</h3>
              </div>
              <div className="divide-y divide-white/5">
                {queue.filter(q => q.waitMin > 10).map((item, i) => (
                  <motion.div key={item.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-4 p-4">
                    <div className="w-10 h-10 rounded-xl bg-amber/10 flex items-center justify-center text-lg font-bold text-amber">#{i + 1}</div>
                    <div className="flex-1">
                      <div className="text-white text-sm font-medium">{item.name}</div>
                      <div className="text-gray-500 text-xs">{item.resource} • Waiting {item.waitMin} minutes</div>
                    </div>
                    <div className="text-right">
                      <div className="text-amber text-sm font-medium">Position #{i + 1}</div>
                      {item.waitMin >= 25 && <div className="text-purple-light text-xs">Boost in {30 - item.waitMin}m</div>}
                      {item.boosted && <div className="text-purple-light text-xs">⬆️ Priority boosted</div>}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        )}
      </div>
    </div>
  );
};

export default Allocations;
