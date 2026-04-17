import { useState } from 'react';
import { motion } from 'framer-motion';
import ScrollReveal from '../components/animations/ScrollReveal';

const allHistory = [
  { id: 1, user: 'Dr. Sarah Johnson', resource: 'ICU Bed #12', date: '2026-04-17', time: '10:23 AM', status: 'Allocated', reason: 'Critical condition, highest priority', type: 'Hospital', duration: '2h 15m' },
  { id: 2, user: 'Dr. Sarah Johnson', resource: 'Ventilator #1', date: '2026-04-17', time: '10:25 AM', status: 'Allocated', reason: 'Critical patient requiring ventilation', type: 'Hospital', duration: '2h 15m' },
  { id: 3, user: 'Dr. Mike Chen', resource: 'General Bed #23', date: '2026-04-17', time: '9:45 AM', status: 'Allocated', reason: 'Moderate condition, earliest request', type: 'Hospital', duration: '6h' },
  { id: 4, user: 'Raj Kumar', resource: 'Chemistry Lab', date: '2026-04-18', time: '10:00 AM', status: 'Confirmed', reason: 'Time-based booking, no conflicts', type: 'College', duration: '2h' },
  { id: 5, user: 'Priya Patel', resource: 'Computer Lab 2', date: '2026-04-19', time: '2:00 PM', status: 'Confirmed', reason: 'Time-based booking, no conflicts', type: 'College', duration: '2h' },
  { id: 6, user: 'Dr. Sarah Johnson', resource: 'ICU Bed #5', date: '2026-04-16', time: '3:15 PM', status: 'Released', reason: 'Patient discharged', type: 'Hospital', duration: '18h' },
  { id: 7, user: 'Dr. Mike Chen', resource: 'General Bed #31', date: '2026-04-16', time: '9:30 AM', status: 'Released', reason: 'Patient transferred', type: 'Hospital', duration: '24h' },
  { id: 8, user: 'Raj Kumar', resource: 'Physics Lab 1', date: '2026-04-15', time: '11:00 AM', status: 'Completed', reason: 'Scheduled session ended', type: 'College', duration: '2h' },
  { id: 9, user: 'Admin', resource: 'Ventilator #3', date: '2026-04-15', time: '2:00 PM', status: 'Force Assigned', reason: 'Admin override for emergency', type: 'Hospital', duration: '4h' },
  { id: 10, user: 'Priya Patel', resource: 'Electronics Lab', date: '2026-04-14', time: '9:00 AM', status: 'Cancelled', reason: 'Student cancelled booking', type: 'College', duration: '-' },
];

const statusColors = {
  Allocated: 'bg-cyan/20 text-cyan',
  Confirmed: 'bg-green/20 text-green',
  Released: 'bg-gray-500/20 text-gray-400',
  Completed: 'bg-purple/20 text-purple-light',
  'Force Assigned': 'bg-amber/20 text-amber',
  Cancelled: 'bg-red/20 text-red',
};

const History = () => {
  const [filterType, setFilterType] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 6;

  const filtered = allHistory.filter(h => {
    if (filterType !== 'All' && h.type !== filterType) return false;
    if (filterStatus !== 'All' && h.status !== filterStatus) return false;
    if (searchQuery && !h.user.toLowerCase().includes(searchQuery.toLowerCase()) && !h.resource.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((currentPage - 1) * perPage, currentPage * perPage);

  return (
    <div className="w-full max-w-7xl mx-auto">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple/10 border border-purple/20 text-xs text-purple-light mb-3">📋 Booking History</div>
            <h1 className="text-3xl font-bold font-[Outfit] text-white">Usage Logs</h1>
            <p className="text-gray-400 mt-1">Complete booking and allocation history</p>
          </div>
        </ScrollReveal>

        {/* Filters */}
        <ScrollReveal delay={0.1}>
          <div className="flex flex-wrap gap-3 mb-6">
            <input type="text" placeholder="Search user or resource..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
              className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-cyan/50 transition-all w-64" />
            <select value={filterType} onChange={(e) => setFilterType(e.target.value)}
              className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-cyan/50 appearance-none cursor-pointer">
              <option value="All" className="bg-navy">All Types</option>
              <option value="Hospital" className="bg-navy">Hospital</option>
              <option value="College" className="bg-navy">College</option>
            </select>
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-cyan/50 appearance-none cursor-pointer">
              <option value="All" className="bg-navy">All Statuses</option>
              {Object.keys(statusColors).map(s => <option key={s} value={s} className="bg-navy">{s}</option>)}
            </select>
          </div>
        </ScrollReveal>

        {/* Table */}
        <ScrollReveal delay={0.15}>
          <div className="glass-card rounded-2xl border border-white/5 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/5">
                    {['User', 'Resource', 'Date/Time', 'Duration', 'Status', 'Reason'].map(h => (
                      <th key={h} className="text-left py-4 px-4 text-gray-400 font-medium text-xs uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {paginated.map((row, i) => (
                    <motion.tr key={row.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}
                      className="border-b border-white/5 hover:bg-white/3 transition-colors">
                      <td className="py-3 px-4 text-white font-medium">{row.user}</td>
                      <td className="py-3 px-4 text-gray-300">{row.resource}</td>
                      <td className="py-3 px-4 text-gray-400">{row.date} • {row.time}</td>
                      <td className="py-3 px-4 text-gray-400 font-mono">{row.duration}</td>
                      <td className="py-3 px-4"><span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[row.status]}`}>{row.status}</span></td>
                      <td className="py-3 px-4 text-gray-500 text-xs max-w-[200px] truncate">{row.reason}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* Pagination */}
            <div className="p-4 border-t border-white/5 flex items-center justify-between">
              <span className="text-xs text-gray-500">Showing {paginated.length} of {filtered.length} entries</span>
              <div className="flex gap-1">
                {Array.from({ length: totalPages }, (_, i) => (
                  <button key={i} onClick={() => setCurrentPage(i + 1)}
                    className={`w-8 h-8 rounded-lg text-xs font-medium transition-all ${currentPage === i + 1 ? 'bg-cyan/20 text-cyan' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}>{i + 1}</button>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};

export default History;
