import ScrollReveal from '../components/animations/ScrollReveal';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area, LineChart, Line } from 'recharts';

const dailyAllocations = [
  { date: 'Apr 10', hospital: 42, college: 18 }, { date: 'Apr 11', hospital: 38, college: 22 },
  { date: 'Apr 12', hospital: 55, college: 15 }, { date: 'Apr 13', hospital: 48, college: 28 },
  { date: 'Apr 14', hospital: 61, college: 20 }, { date: 'Apr 15', hospital: 45, college: 25 },
  { date: 'Apr 16', hospital: 52, college: 30 }, { date: 'Apr 17', hospital: 47, college: 22 },
];

const resourceBreakdown = [
  { name: 'ICU Beds', value: 25, color: '#00e5ff' },
  { name: 'General Beds', value: 80, color: '#7c3aed' },
  { name: 'Ventilators', value: 15, color: '#10b981' },
  { name: 'Labs', value: 26, color: '#f59e0b' },
  { name: 'Equipment', value: 50, color: '#ef4444' },
];

const conflictHeatmap = [
  { hour: '6AM', Mon: 0, Tue: 0, Wed: 1, Thu: 0, Fri: 0, Sat: 0, Sun: 0 },
  { hour: '9AM', Mon: 2, Tue: 3, Wed: 1, Thu: 2, Fri: 1, Sat: 0, Sun: 0 },
  { hour: '12PM', Mon: 1, Tue: 2, Wed: 0, Thu: 3, Fri: 2, Sat: 1, Sun: 0 },
  { hour: '3PM', Mon: 3, Tue: 1, Wed: 2, Thu: 1, Fri: 0, Sat: 0, Sun: 0 },
  { hour: '6PM', Mon: 0, Tue: 1, Wed: 0, Thu: 1, Fri: 1, Sat: 0, Sun: 0 },
];

const userGrowth = [
  { month: 'Jan', users: 8200 }, { month: 'Feb', users: 9100 }, { month: 'Mar', users: 10500 },
  { month: 'Apr', users: 12400 },
];

const chartTooltip = { background: '#1a2332', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#f3f4f6' };

const Analytics = () => {
  return (
    <div className="w-full max-w-7xl mx-auto">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan/10 border border-cyan/20 text-xs text-cyan mb-3">📊 Analytics</div>
              <h1 className="text-3xl font-bold font-[Outfit] text-white">Reports & Insights</h1>
              <p className="text-gray-400 mt-1">Comprehensive analytics across all resources</p>
            </div>
            <div className="flex gap-2 self-start">
              <button className="px-4 py-2 rounded-xl bg-white/5 text-gray-400 hover:text-cyan text-sm transition-all border border-white/5 flex items-center gap-2">📄 Export CSV</button>
              <button className="px-4 py-2 rounded-xl bg-white/5 text-gray-400 hover:text-cyan text-sm transition-all border border-white/5 flex items-center gap-2">📑 Export PDF</button>
            </div>
          </div>
        </ScrollReveal>

        {/* Summary Cards */}
        <ScrollReveal delay={0.1}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Total Allocations', value: '3,847', sub: 'Last 30 days', icon: '📋' },
              { label: 'Avg Wait Time', value: '12m', sub: '-18% from last month', icon: '⏱️' },
              { label: 'Conflict Rate', value: '2.3%', sub: '-0.8% from last month', icon: '⚠️' },
              { label: 'Utilization Rate', value: '78%', sub: '+5% from last month', icon: '📈' },
            ].map((card, i) => (
              <div key={i} className="glass-card rounded-2xl p-5 border border-white/5">
                <span className="text-2xl">{card.icon}</span>
                <div className="text-2xl font-bold text-white font-[Outfit] mt-3">{card.value}</div>
                <div className="text-xs text-gray-400 mt-1">{card.label}</div>
                <div className="text-xs text-green mt-1">{card.sub}</div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <ScrollReveal delay={0.15}>
            <div className="glass-card rounded-2xl p-6 border border-white/5">
              <h3 className="text-lg font-semibold text-white mb-6 font-[Outfit]">Daily Allocations by Type</h3>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={dailyAllocations}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="date" stroke="#6b7280" fontSize={12} />
                  <YAxis stroke="#6b7280" fontSize={12} />
                  <Tooltip contentStyle={chartTooltip} />
                  <Bar dataKey="hospital" fill="#00e5ff" radius={[4, 4, 0, 0]} name="Hospital" />
                  <Bar dataKey="college" fill="#7c3aed" radius={[4, 4, 0, 0]} name="College" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="glass-card rounded-2xl p-6 border border-white/5">
              <h3 className="text-lg font-semibold text-white mb-6 font-[Outfit]">Resource Distribution</h3>
              <div className="flex items-center justify-center">
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie data={resourceBreakdown} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={3} dataKey="value">
                      {resourceBreakdown.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                    </Pie>
                    <Tooltip contentStyle={chartTooltip} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex flex-wrap justify-center gap-4 mt-4">
                {resourceBreakdown.map((r) => (
                  <div key={r.name} className="flex items-center gap-2 text-xs text-gray-400">
                    <span className="w-3 h-3 rounded-sm" style={{ background: r.color }} />
                    {r.name}
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ScrollReveal delay={0.25}>
            <div className="glass-card rounded-2xl p-6 border border-white/5">
              <h3 className="text-lg font-semibold text-white mb-6 font-[Outfit]">Conflict Heatmap (Conflicts per Day/Hour)</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr>
                      <th className="py-2 px-2 text-gray-500 text-left">Hour</th>
                      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => <th key={d} className="py-2 px-2 text-gray-500">{d}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {conflictHeatmap.map((row) => (
                      <tr key={row.hour}>
                        <td className="py-2 px-2 text-gray-400 font-mono">{row.hour}</td>
                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => (
                          <td key={d} className="py-2 px-2 text-center">
                            <div className={`w-8 h-8 mx-auto rounded-lg flex items-center justify-center font-medium ${
                              row[d] === 0 ? 'bg-white/5 text-gray-600' :
                              row[d] === 1 ? 'bg-amber/10 text-amber' :
                              row[d] === 2 ? 'bg-amber/20 text-amber' :
                              'bg-red/20 text-red'
                            }`}>{row[d]}</div>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <div className="glass-card rounded-2xl p-6 border border-white/5">
              <h3 className="text-lg font-semibold text-white mb-6 font-[Outfit]">User Growth</h3>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={userGrowth}>
                  <defs>
                    <linearGradient id="growthGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00e5ff" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#00e5ff" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="month" stroke="#6b7280" fontSize={12} />
                  <YAxis stroke="#6b7280" fontSize={12} />
                  <Tooltip contentStyle={chartTooltip} />
                  <Area type="monotone" dataKey="users" stroke="#00e5ff" fill="url(#growthGrad)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
