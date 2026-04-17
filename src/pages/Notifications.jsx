import { useState } from 'react';
import { motion } from 'framer-motion';
import ScrollReveal from '../components/animations/ScrollReveal';

const allNotifications = [
  { id: 1, type: 'allocation', title: 'Resource Allocated', message: 'ICU Bed #12 has been allocated to Patient #1247', time: '2 min ago', read: false, icon: '✅' },
  { id: 2, type: 'waitlist', title: 'Added to Waitlist', message: 'Patient #1248 has been added to ICU Bed waitlist at position #1', time: '5 min ago', read: false, icon: '⏳' },
  { id: 3, type: 'conflict', title: 'Conflict Detected', message: 'Booking conflict for Chemistry Lab, 3:00 PM slot. Alternative suggestions sent.', time: '8 min ago', read: false, icon: '⚠️' },
  { id: 4, type: 'freed', title: 'Resource Freed', message: 'Ventilator #5 has been released and is now available', time: '12 min ago', read: true, icon: '🔓' },
  { id: 5, type: 'alert', title: 'Low Resource Warning', message: 'ICU Beds availability has dropped below 20%. Current: 18%', time: '20 min ago', read: true, icon: '🚨' },
  { id: 6, type: 'allocation', title: 'Resource Allocated', message: 'General Bed #23 allocated to Patient #1245 (Moderate priority)', time: '25 min ago', read: true, icon: '✅' },
  { id: 7, type: 'allocation', title: 'Booking Confirmed', message: 'Chemistry Lab booked for Raj Kumar, April 18 at 10:00 AM', time: '30 min ago', read: true, icon: '✅' },
  { id: 8, type: 'freed', title: 'Resource Freed', message: 'General Bed #31 released after patient discharge', time: '1h ago', read: true, icon: '🔓' },
  { id: 9, type: 'waitlist', title: 'Waitlist Update', message: 'Your position has moved from #3 to #1 for ICU Bed', time: '1.5h ago', read: true, icon: '⏳' },
  { id: 10, type: 'alert', title: 'System Alert', message: 'Anti-starvation rule triggered: Patient #1251 priority boosted from Moderate to Critical', time: '2h ago', read: true, icon: '⬆️' },
];

const typeColors = {
  allocation: 'border-green/20 bg-green/5',
  waitlist: 'border-amber/20 bg-amber/5',
  conflict: 'border-red/20 bg-red/5',
  freed: 'border-cyan/20 bg-cyan/5',
  alert: 'border-purple/20 bg-purple/5',
};

const Notifications = () => {
  const [notifications, setNotifications] = useState(allNotifications);
  const [filter, setFilter] = useState('all');

  const unreadCount = notifications.filter(n => !n.read).length;
  const filtered = filter === 'all' ? notifications : filter === 'unread' ? notifications.filter(n => !n.read) : notifications.filter(n => n.type === filter);

  const markAllRead = () => setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  const markRead = (id) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));

  return (
    <div className="w-full max-w-7xl mx-auto">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan/10 border border-cyan/20 text-xs text-cyan mb-3">🔔 Notifications</div>
              <h1 className="text-3xl font-bold font-[Outfit] text-white">Alert Center</h1>
              <p className="text-gray-400 mt-1">{unreadCount} unread notifications</p>
            </div>
            {unreadCount > 0 && (
              <button onClick={markAllRead} className="px-4 py-2 rounded-xl bg-white/5 text-gray-400 hover:text-cyan text-sm transition-all border border-white/5">Mark all read</button>
            )}
          </div>
        </ScrollReveal>

        {/* Filters */}
        <ScrollReveal delay={0.1}>
          <div className="flex gap-2 mb-6 flex-wrap">
            {[
              { id: 'all', label: 'All' },
              { id: 'unread', label: `Unread (${unreadCount})` },
              { id: 'allocation', label: '✅ Allocations' },
              { id: 'waitlist', label: '⏳ Waitlist' },
              { id: 'conflict', label: '⚠️ Conflicts' },
              { id: 'alert', label: '🚨 Alerts' },
            ].map((f) => (
              <button key={f.id} onClick={() => setFilter(f.id)}
                className={`px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                  filter === f.id ? 'bg-cyan/20 text-cyan border border-cyan/30' : 'bg-white/5 text-gray-400 border border-white/5 hover:bg-white/10'
                }`}>{f.label}</button>
            ))}
          </div>
        </ScrollReveal>

        {/* Notification List */}
        <div className="space-y-3">
          {filtered.map((notif, i) => (
            <ScrollReveal key={notif.id} variant="fadeUp" delay={i * 0.05}>
              <motion.div whileHover={{ x: 4 }} onClick={() => markRead(notif.id)}
                className={`p-4 rounded-2xl border ${typeColors[notif.type]} cursor-pointer transition-all ${!notif.read ? 'ring-1 ring-cyan/20' : 'opacity-70 hover:opacity-100'}`}>
                <div className="flex items-start gap-3">
                  <span className="text-xl flex-shrink-0">{notif.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-white font-medium text-sm">{notif.title}</span>
                      {!notif.read && <span className="w-2 h-2 rounded-full bg-cyan" />}
                    </div>
                    <p className="text-gray-400 text-sm mt-1">{notif.message}</p>
                    <p className="text-gray-500 text-xs mt-2">{notif.time}</p>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Notifications;
