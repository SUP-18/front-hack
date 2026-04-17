import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ScrollReveal from '../components/animations/ScrollReveal';

const hospitalFloor = [
  { id: 'icu-1', name: 'ICU Bed 1', type: 'ICU', status: 'occupied', patient: 'Patient #1247', condition: 'Critical', timeLeft: '2h 15m', section: 'ICU Wing' },
  { id: 'icu-2', name: 'ICU Bed 2', type: 'ICU', status: 'occupied', patient: 'Patient #1233', condition: 'Critical', timeLeft: '4h 30m', section: 'ICU Wing' },
  { id: 'icu-3', name: 'ICU Bed 3', type: 'ICU', status: 'available', patient: null, condition: null, timeLeft: null, section: 'ICU Wing' },
  { id: 'icu-4', name: 'ICU Bed 4', type: 'ICU', status: 'occupied', patient: 'Patient #1241', condition: 'Critical', timeLeft: '1h 45m', section: 'ICU Wing' },
  { id: 'icu-5', name: 'ICU Bed 5', type: 'ICU', status: 'reserved', patient: 'Patient #1248', condition: 'Critical', timeLeft: 'Incoming', section: 'ICU Wing' },
  { id: 'icu-6', name: 'ICU Bed 6', type: 'ICU', status: 'available', patient: null, condition: null, timeLeft: null, section: 'ICU Wing' },
  { id: 'gen-1', name: 'Gen Bed 1', type: 'General', status: 'occupied', patient: 'Patient #1220', condition: 'Moderate', timeLeft: '6h', section: 'General Ward A' },
  { id: 'gen-2', name: 'Gen Bed 2', type: 'General', status: 'available', patient: null, condition: null, timeLeft: null, section: 'General Ward A' },
  { id: 'gen-3', name: 'Gen Bed 3', type: 'General', status: 'occupied', patient: 'Patient #1225', condition: 'Mild', timeLeft: '3h', section: 'General Ward A' },
  { id: 'gen-4', name: 'Gen Bed 4', type: 'General', status: 'available', patient: null, condition: null, timeLeft: null, section: 'General Ward A' },
  { id: 'gen-5', name: 'Gen Bed 5', type: 'General', status: 'occupied', patient: 'Patient #1230', condition: 'Moderate', timeLeft: '5h', section: 'General Ward B' },
  { id: 'gen-6', name: 'Gen Bed 6', type: 'General', status: 'available', patient: null, condition: null, timeLeft: null, section: 'General Ward B' },
  { id: 'vent-1', name: 'Ventilator 1', type: 'Ventilator', status: 'occupied', patient: 'Patient #1247', condition: 'Critical', timeLeft: '2h 15m', section: 'ICU Wing' },
  { id: 'vent-2', name: 'Ventilator 2', type: 'Ventilator', status: 'available', patient: null, condition: null, timeLeft: null, section: 'ICU Wing' },
  { id: 'vent-3', name: 'Ventilator 3', type: 'Ventilator', status: 'occupied', patient: 'Patient #1233', condition: 'Critical', timeLeft: '4h 30m', section: 'ICU Wing' },
];

const collegeFloor = [
  { id: 'chem-1', name: 'Chem Lab 1', type: 'Lab', status: 'occupied', patient: 'Raj Kumar', condition: null, timeLeft: '1h 30m', section: 'Science Block' },
  { id: 'chem-2', name: 'Chem Lab 2', type: 'Lab', status: 'available', patient: null, condition: null, timeLeft: null, section: 'Science Block' },
  { id: 'phy-1', name: 'Physics Lab 1', type: 'Lab', status: 'available', patient: null, condition: null, timeLeft: null, section: 'Science Block' },
  { id: 'phy-2', name: 'Physics Lab 2', type: 'Lab', status: 'occupied', patient: 'Priya Patel', condition: null, timeLeft: '45m', section: 'Science Block' },
  { id: 'comp-1', name: 'Computer Lab 1', type: 'Lab', status: 'occupied', patient: 'Section A', condition: null, timeLeft: '2h', section: 'Tech Block' },
  { id: 'comp-2', name: 'Computer Lab 2', type: 'Lab', status: 'reserved', patient: 'Section B', condition: null, timeLeft: '30m', section: 'Tech Block' },
  { id: 'comp-3', name: 'Computer Lab 3', type: 'Lab', status: 'available', patient: null, condition: null, timeLeft: null, section: 'Tech Block' },
  { id: 'bio-1', name: 'Bio Lab 1', type: 'Lab', status: 'available', patient: null, condition: null, timeLeft: null, section: 'Science Block' },
  { id: 'elec-1', name: 'Electronics Lab', type: 'Lab', status: 'occupied', patient: 'Mike Chen', condition: null, timeLeft: '1h 15m', section: 'Tech Block' },
  { id: 'micro-1', name: 'Microscope Set A', type: 'Equipment', status: 'occupied', patient: 'Bio Dept', condition: null, timeLeft: '3h', section: 'Science Block' },
  { id: 'micro-2', name: 'Microscope Set B', type: 'Equipment', status: 'available', patient: null, condition: null, timeLeft: null, section: 'Science Block' },
  { id: 'print-1', name: '3D Printer', type: 'Equipment', status: 'occupied', patient: 'Design Team', condition: null, timeLeft: '5h', section: 'Tech Block' },
];

const statusConfig = {
  available: { bg: 'bg-green/20', border: 'border-green/40', text: 'text-green', dot: 'bg-green', label: 'Available' },
  occupied: { bg: 'bg-red/20', border: 'border-red/40', text: 'text-red', dot: 'bg-red', label: 'Occupied' },
  reserved: { bg: 'bg-amber/20', border: 'border-amber/40', text: 'text-amber', dot: 'bg-amber', label: 'Reserved' },
};

const DigitalTwin = () => {
  const [view, setView] = useState('hospital');
  const [selectedTile, setSelectedTile] = useState(null);
  const floor = view === 'hospital' ? hospitalFloor : collegeFloor;
  
  const sections = [...new Set(floor.map(f => f.section))];
  
  const getOccupancy = (section) => {
    const items = floor.filter(f => f.section === section);
    const occupied = items.filter(f => f.status !== 'available').length;
    return Math.round((occupied / items.length) * 100);
  };

  return (
    <div className="w-full max-w-7xl mx-auto">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan/10 border border-cyan/20 text-xs text-cyan mb-3">🏥 Digital Twin</div>
              <h1 className="text-3xl font-bold font-[Outfit] text-white">Floor Map Visualization</h1>
              <p className="text-gray-400 mt-1">Real-time resource status across all facilities</p>
            </div>
            <div className="flex rounded-xl bg-white/5 p-1 border border-white/5">
              <button onClick={() => setView('hospital')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${view === 'hospital' ? 'bg-cyan/20 text-cyan' : 'text-gray-400'}`}>🏥 Hospital</button>
              <button onClick={() => setView('college')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${view === 'college' ? 'bg-cyan/20 text-cyan' : 'text-gray-400'}`}>🎓 College</button>
            </div>
          </div>
        </ScrollReveal>

        {/* Legend */}
        <ScrollReveal delay={0.1}>
          <div className="flex flex-wrap gap-4 mb-6">
            {Object.entries(statusConfig).map(([key, val]) => (
              <div key={key} className="flex items-center gap-2 text-sm text-gray-400">
                <span className={`w-3 h-3 rounded-sm ${val.dot}`} />
                {val.label}
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Floor Sections */}
        {sections.map((section, si) => {
          const sectionItems = floor.filter(f => f.section === section);
          const occupancy = getOccupancy(section);
          return (
            <ScrollReveal key={section} delay={si * 0.1}>
              <div className="glass-card rounded-2xl p-6 border border-white/5 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white font-semibold font-[Outfit]">{section}</h3>
                  <div className="flex items-center gap-3">
                    <div className="text-xs text-gray-400">Occupancy</div>
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                      occupancy > 80 ? 'bg-red/20 text-red' : occupancy > 50 ? 'bg-amber/20 text-amber' : 'bg-green/20 text-green'
                    }`}>{occupancy}%</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                  {sectionItems.map((tile) => {
                    const config = statusConfig[tile.status];
                    return (
                      <motion.button key={tile.id} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}
                        onClick={() => setSelectedTile(tile)}
                        className={`relative p-4 rounded-xl border ${config.border} ${config.bg} transition-all text-left group cursor-pointer`}>
                        <div className={`w-2 h-2 rounded-full ${config.dot} absolute top-2 right-2 ${tile.status === 'occupied' ? '' : 'animate-pulse'}`} />
                        <div className="text-xs font-medium text-white truncate">{tile.name}</div>
                        <div className={`text-xs mt-1 ${config.text}`}>{config.label}</div>
                        {tile.patient && <div className="text-xs text-gray-500 mt-1 truncate">{tile.patient}</div>}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>
          );
        })}

        {/* Detail Modal */}
        <AnimatePresence>
          {selectedTile && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedTile(null)}>
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
                className="glass-strong rounded-2xl p-6 w-full max-w-sm shadow-2xl" onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-white font-[Outfit]">{selectedTile.name}</h3>
                  <button onClick={() => setSelectedTile(null)} className="text-gray-400 hover:text-white">✕</button>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm"><span className="text-gray-400">Status</span><span className={statusConfig[selectedTile.status].text}>{statusConfig[selectedTile.status].label}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-gray-400">Type</span><span className="text-white">{selectedTile.type}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-gray-400">Section</span><span className="text-white">{selectedTile.section}</span></div>
                  {selectedTile.patient && <div className="flex justify-between text-sm"><span className="text-gray-400">Assigned To</span><span className="text-white">{selectedTile.patient}</span></div>}
                  {selectedTile.condition && <div className="flex justify-between text-sm"><span className="text-gray-400">Condition</span><span className={`${condColor(selectedTile.condition)}`}>{selectedTile.condition}</span></div>}
                  {selectedTile.timeLeft && <div className="flex justify-between text-sm"><span className="text-gray-400">Time Remaining</span><span className="text-cyan font-mono">{selectedTile.timeLeft}</span></div>}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const condColor = (c) => c === 'Critical' ? 'text-red' : c === 'Moderate' ? 'text-amber' : 'text-green';

export default DigitalTwin;
