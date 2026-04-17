import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ScrollReveal from '../components/animations/ScrollReveal';

const initialResources = [
  { id: 1, name: 'ICU Beds', icon: '🛏️', total: 25, available: 7, occupied: 18, category: 'Hospital' },
  { id: 2, name: 'General Beds', icon: '🛌', total: 80, available: 35, occupied: 45, category: 'Hospital' },
  { id: 3, name: 'Ventilators', icon: '💨', total: 15, available: 7, occupied: 8, category: 'Hospital' },
  { id: 4, name: 'Chemistry Lab', icon: '🧪', total: 12, available: 7, occupied: 5, category: 'College' },
  { id: 5, name: 'Computer Lab', icon: '💻', total: 8, available: 3, occupied: 5, category: 'College' },
  { id: 6, name: 'Physics Lab', icon: '⚛️', total: 6, available: 4, occupied: 2, category: 'College' },
  { id: 7, name: 'Microscopes', icon: '🔬', total: 30, available: 12, occupied: 18, category: 'Equipment' },
  { id: 8, name: 'Oscilloscopes', icon: '📡', total: 20, available: 15, occupied: 5, category: 'Equipment' },
  { id: 9, name: 'Oxygen Supply', icon: '🫁', total: 40, available: 28, occupied: 12, category: 'Hospital' },
  { id: 10, name: 'X-Ray Machines', icon: '📷', total: 5, available: 2, occupied: 3, category: 'Equipment' },
];

const Resources = () => {
  const [resources, setResources] = useState(initialResources);
  const [showModal, setShowModal] = useState(false);
  const [editResource, setEditResource] = useState(null);
  const [filter, setFilter] = useState('All');
  const [formData, setFormData] = useState({ name: '', icon: '📦', total: '', category: 'Hospital' });

  const filtered = filter === 'All' ? resources : resources.filter(r => r.category === filter);

  const getStatusColor = (available, total) => {
    const pct = (available / total) * 100;
    if (pct <= 20) return { bg: 'bg-red/10', border: 'border-red/30', text: 'text-red', bar: 'bg-red', label: 'Critical' };
    if (pct <= 50) return { bg: 'bg-amber/10', border: 'border-amber/30', text: 'text-amber', bar: 'bg-amber', label: 'Low' };
    return { bg: 'bg-green/10', border: 'border-green/30', text: 'text-green', bar: 'bg-green', label: 'Good' };
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (editResource) {
      setResources(prev => prev.map(r => r.id === editResource.id ? { ...r, ...formData, total: Number(formData.total), available: Number(formData.total) - r.occupied } : r));
    } else {
      const newR = { id: Date.now(), ...formData, total: Number(formData.total), available: Number(formData.total), occupied: 0 };
      setResources(prev => [...prev, newR]);
    }
    setShowModal(false);
    setEditResource(null);
    setFormData({ name: '', icon: '📦', total: '', category: 'Hospital' });
  };

  const handleDelete = (id) => {
    setResources(prev => prev.filter(r => r.id !== id));
  };

  return (
    <div className="w-full max-w-7xl mx-auto">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan/10 border border-cyan/20 text-xs text-cyan mb-3">📦 Resource Management</div>
              <h1 className="text-3xl font-bold font-[Outfit] text-white">Inventory</h1>
              <p className="text-gray-400 mt-1">Manage all hospital and college resources</p>
            </div>
            <button onClick={() => { setEditResource(null); setFormData({ name: '', icon: '📦', total: '', category: 'Hospital' }); setShowModal(true); }}
              className="btn-primary !py-2.5 !px-5 text-sm flex items-center gap-2 self-start">
              <span className="text-lg">+</span> Add Resource
            </button>
          </div>
        </ScrollReveal>

        {/* Filters */}
        <ScrollReveal delay={0.1}>
          <div className="flex gap-2 mb-6 flex-wrap">
            {['All', 'Hospital', 'College', 'Equipment'].map((f) => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  filter === f ? 'bg-cyan/20 text-cyan border border-cyan/30' : 'bg-white/5 text-gray-400 border border-white/5 hover:bg-white/10'
                }`}>{f}</button>
            ))}
          </div>
        </ScrollReveal>

        {/* Resource Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((resource, i) => {
            const status = getStatusColor(resource.available, resource.total);
            const pct = ((resource.available / resource.total) * 100).toFixed(0);
            return (
              <ScrollReveal key={resource.id} variant="fadeUp" delay={i * 0.05}>
                <div className={`glass-card rounded-2xl p-5 border ${status.border} hover:shadow-lg transition-all group`}>
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-3xl">{resource.icon}</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${status.bg} ${status.text}`}>{status.label}</span>
                  </div>
                  <h3 className="text-white font-semibold mb-1">{resource.name}</h3>
                  <p className="text-gray-500 text-xs mb-4">{resource.category}</p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-400">Available</span>
                      <span className={status.text}>{resource.available}/{resource.total}</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                      <motion.div initial={{ width: 0 }} whileInView={{ width: `${pct}%` }} viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }} className={`h-full rounded-full ${status.bar}`} />
                    </div>
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>Occupied: {resource.occupied}</span>
                      <span>{pct}% free</span>
                    </div>
                  </div>

                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => { setEditResource(resource); setFormData({ name: resource.name, icon: resource.icon, total: resource.total.toString(), category: resource.category }); setShowModal(true); }}
                      className="flex-1 py-2 rounded-lg bg-white/5 text-gray-400 hover:text-cyan hover:bg-cyan/10 text-xs transition-all">Edit</button>
                    <button onClick={() => handleDelete(resource.id)}
                      className="flex-1 py-2 rounded-lg bg-white/5 text-gray-400 hover:text-red hover:bg-red/10 text-xs transition-all">Delete</button>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Modal */}
        <AnimatePresence>
          {showModal && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm" onClick={() => setShowModal(false)}>
              <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }}
                className="glass-strong rounded-2xl p-6 w-full max-w-md shadow-2xl" onClick={(e) => e.stopPropagation()}>
                <h3 className="text-lg font-bold text-white mb-6 font-[Outfit]">{editResource ? 'Edit Resource' : 'Add Resource'}</h3>
                <form onSubmit={handleSave} className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1.5">Name</label>
                    <input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-cyan/50 transition-all" required />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1.5">Total Count</label>
                    <input type="number" value={formData.total} onChange={(e) => setFormData({...formData, total: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-cyan/50 transition-all" required />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1.5">Category</label>
                    <select value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-cyan/50 transition-all appearance-none" required>
                      <option value="Hospital" className="bg-navy">Hospital</option>
                      <option value="College" className="bg-navy">College</option>
                      <option value="Equipment" className="bg-navy">Equipment</option>
                    </select>
                  </div>
                  <div className="flex gap-3 pt-2">
                    <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-3 rounded-xl border border-white/10 text-gray-400 hover:bg-white/5 text-sm transition-all">Cancel</button>
                    <button type="submit" className="flex-1 btn-primary py-3 rounded-xl text-sm">Save</button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Resources;
