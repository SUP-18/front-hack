import { motion } from 'framer-motion';
import ScrollReveal from '../../components/animations/ScrollReveal';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts';

/* Mock Data */
const utilizationData = [
  { name: 'ICU Beds', used: 18, total: 25, color: '#00e5ff' },
  { name: 'General Beds', used: 45, total: 80, color: '#7c3aed' },
  { name: 'Ventilators', used: 8, total: 15, color: '#10b981' },
  { name: 'Labs', used: 5, total: 12, color: '#f59e0b' },
  { name: 'Equipment', used: 22, total: 30, color: '#ef4444' },
];

const weeklyData = [
  { day: 'Mon', allocations: 45, conflicts: 3 },
  { day: 'Tue', allocations: 52, conflicts: 5 },
  { day: 'Wed', allocations: 48, conflicts: 2 },
  { day: 'Thu', allocations: 61, conflicts: 4 },
  { day: 'Fri', allocations: 55, conflicts: 1 },
  { day: 'Sat', allocations: 32, conflicts: 2 },
  { day: 'Sun', allocations: 28, conflicts: 1 },
];

const waitlistTrend = [
  { time: '6AM', count: 5 }, { time: '8AM', count: 12 }, { time: '10AM', count: 18 },
  { time: '12PM', count: 15 }, { time: '2PM', count: 22 }, { time: '4PM', count: 14 },
  { time: '6PM', count: 8 }, { time: '8PM', count: 4 },
];

const recentActivity = [
  { id: 1, action: 'ICU Bed #12 allocated to Patient #1247', time: '2 min ago', type: 'allocation', icon: '✅' },
  { id: 2, action: 'Patient #1248 added to waitlist', time: '5 min ago', type: 'waitlist', icon: '⏳' },
  { id: 3, action: 'Conflict detected: Lab A, Slot 3PM', time: '8 min ago', type: 'conflict', icon: '⚠️' },
  { id: 4, action: 'Ventilator #5 released by Dr. Smith', time: '12 min ago', type: 'release', icon: '🔄' },
  { id: 5, action: 'General Bed #23 allocated to Patient #1245', time: '15 min ago', type: 'allocation', icon: '✅' },
  { id: 6, action: 'Low resource alert: ICU Beds at 18%', time: '20 min ago', type: 'alert', icon: '🚨' },
];

const users = [
  { id: 1, name: 'Dr. Sarah Johnson', email: 'sarah@hospital.com', role: 'Doctor', status: 'Active' },
  { id: 2, name: 'Dr. Mike Chen', email: 'mike@hospital.com', role: 'Doctor', status: 'Active' },
  { id: 3, name: 'Raj Kumar', email: 'raj@college.edu', role: 'Student', status: 'Active' },
  { id: 4, name: 'Admin User', email: 'admin@hackfinity.com', role: 'Admin', status: 'Active' },
  { id: 5, name: 'Priya Patel', email: 'priya@college.edu', role: 'Student', status: 'Blocked' },
];

const DonutChart = ({ data }) => (
  <div className="flex flex-col items-center">
    <ResponsiveContainer width={120} height={120}>
      <PieChart>
        <Pie data={[{ value: data.used }, { value: data.total - data.used }]} cx="50%" cy="50%" innerRadius={35} outerRadius={50} startAngle={90} endAngle={-270} dataKey="value">
          <Cell fill={data.color} />
          <Cell fill="rgba(255,255,255,0.05)" />
        </Pie>
      </PieChart>
    </ResponsiveContainer>
    <div className="text-center mt-2">
      <div className="text-lg font-bold text-white">{data.used}/{data.total}</div>
      <div className="text-xs text-gray-400">{data.name}</div>
    </div>
  </div>
);

const AdminDashboard = () => {
  return (
    <div className="w-full max-w-7xl mx-auto">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan/10 border border-cyan/20 text-xs text-cyan mb-3">
              👑 Admin Dashboard
            </div>
            <h1 className="text-3xl font-bold font-[Outfit] text-white">Command Center</h1>
            <p className="text-gray-400 mt-1">Real-time overview of all resources and allocations</p>
          </div>
        </ScrollReveal>

        {/* Quick Stats */}
        <ScrollReveal delay={0.1}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Total Resources', value: '162', change: '+5%', icon: '📦', color: 'cyan' },
              { label: "Today's Allocations", value: '47', change: '+12%', icon: '📋', color: 'purple' },
              { label: 'Active Waitlist', value: '8', change: '-3%', icon: '⏳', color: 'amber' },
              { label: 'Conflicts Today', value: '2', change: '-40%', icon: '⚠️', color: 'red' },
            ].map((stat, i) => (
              <div key={i} className="glass-card rounded-2xl p-5 border border-white/5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl">{stat.icon}</span>
                  <span className={`text-xs font-medium ${stat.change.startsWith('+') ? 'text-green' : 'text-red'}`}>{stat.change}</span>
                </div>
                <div className="text-2xl font-bold text-white font-[Outfit]">{stat.value}</div>
                <div className="text-xs text-gray-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Resource Utilization */}
          <ScrollReveal delay={0.15}>
            <div className="glass-card rounded-2xl p-6 border border-white/5">
              <h3 className="text-lg font-semibold text-white mb-6 font-[Outfit]">Resource Utilization</h3>
              <div className="flex flex-wrap justify-center gap-6">
                {utilizationData.map((d) => <DonutChart key={d.name} data={d} />)}
              </div>
            </div>
          </ScrollReveal>

          {/* Weekly Allocations */}
          <ScrollReveal delay={0.2}>
            <div className="glass-card rounded-2xl p-6 border border-white/5">
              <h3 className="text-lg font-semibold text-white mb-6 font-[Outfit]">Weekly Allocations</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="day" stroke="#6b7280" fontSize={12} />
                  <YAxis stroke="#6b7280" fontSize={12} />
                  <Tooltip contentStyle={{ background: '#1a2332', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#f3f4f6' }} />
                  <Bar dataKey="allocations" fill="#00e5ff" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="conflicts" fill="#ef4444" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ScrollReveal>
        </div>

        {/* Waitlist Trend + Activity Feed */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <ScrollReveal delay={0.25}>
            <div className="glass-card rounded-2xl p-6 border border-white/5">
              <h3 className="text-lg font-semibold text-white mb-6 font-[Outfit]">Waitlist Trend</h3>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={waitlistTrend}>
                  <defs>
                    <linearGradient id="waitGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="time" stroke="#6b7280" fontSize={12} />
                  <YAxis stroke="#6b7280" fontSize={12} />
                  <Tooltip contentStyle={{ background: '#1a2332', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#f3f4f6' }} />
                  <Area type="monotone" dataKey="count" stroke="#7c3aed" fill="url(#waitGrad)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <div className="glass-card rounded-2xl p-6 border border-white/5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white font-[Outfit]">Live Activity</h3>
                <span className="flex items-center gap-1.5 text-xs text-green"><span className="w-2 h-2 rounded-full bg-green animate-pulse" /> Live</span>
              </div>
              <div className="space-y-3 max-h-[280px] overflow-y-auto pr-2">
                {recentActivity.map((event) => (
                  <motion.div key={event.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="flex items-start gap-3 p-3 rounded-xl bg-white/3 hover:bg-white/5 transition-colors">
                    <span className="text-lg flex-shrink-0">{event.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-200 truncate">{event.action}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{event.time}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Quick Actions + User Management */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <ScrollReveal delay={0.35}>
            <div className="glass-card rounded-2xl p-6 border border-white/5">
              <h3 className="text-lg font-semibold text-white mb-4 font-[Outfit]">Quick Actions</h3>
              <div className="space-y-3">
                {[
                  { label: 'Release Resource', icon: '🔓', color: 'bg-green/20 text-green hover:bg-green/30' },
                  { label: 'Override Allocation', icon: '⚡', color: 'bg-amber/20 text-amber hover:bg-amber/30' },
                  { label: 'Force Assign', icon: '🎯', color: 'bg-cyan/20 text-cyan hover:bg-cyan/30' },
                  { label: 'Export CSV', icon: '📄', color: 'bg-purple/20 text-purple-light hover:bg-purple/30' },
                  { label: 'Export PDF', icon: '📑', color: 'bg-pink-500/20 text-pink-400 hover:bg-pink-500/30' },
                ].map((action) => (
                  <button key={action.label} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl ${action.color} transition-all text-sm font-medium`}>
                    <span>{action.icon}</span>
                    {action.label}
                  </button>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.4} className="lg:col-span-2">
            <div className="glass-card rounded-2xl p-6 border border-white/5">
              <h3 className="text-lg font-semibold text-white mb-4 font-[Outfit]">User Management</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/5">
                      <th className="text-left py-3 text-gray-400 font-medium">Name</th>
                      <th className="text-left py-3 text-gray-400 font-medium">Role</th>
                      <th className="text-left py-3 text-gray-400 font-medium">Status</th>
                      <th className="text-right py-3 text-gray-400 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id} className="border-b border-white/5 hover:bg-white/3 transition-colors">
                        <td className="py-3">
                          <div className="text-white font-medium">{user.name}</div>
                          <div className="text-gray-500 text-xs">{user.email}</div>
                        </td>
                        <td className="py-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            user.role === 'Admin' ? 'bg-cyan/20 text-cyan' :
                            user.role === 'Doctor' ? 'bg-purple/20 text-purple-light' :
                            'bg-green/20 text-green'
                          }`}>{user.role}</span>
                        </td>
                        <td className="py-3">
                          <span className={`flex items-center gap-1.5 text-xs ${user.status === 'Active' ? 'text-green' : 'text-red'}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${user.status === 'Active' ? 'bg-green' : 'bg-red'}`} />
                            {user.status}
                          </span>
                        </td>
                        <td className="py-3 text-right">
                          <button className="text-gray-400 hover:text-cyan transition-colors text-xs">Edit</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
