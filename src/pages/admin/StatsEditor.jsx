import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { useSiteData } from '../../context/SiteContext';
import { PageHeader, Modal, ConfirmDialog, Toast, InputField } from '../../components/admin/AdminComponents';

const empty = { value: 0, suffix: '+', label: '' };

export default function StatsEditor() {
  const { siteData, updateSection } = useSiteData();
  const [editing, setEditing] = useState(null);
  const [isNew, setIsNew] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [toast, setToast] = useState(null);

  const stats = siteData.stats;

  const openNew = () => { setEditing({ ...empty }); setIsNew(true); };
  const openEdit = (s) => { setEditing({ ...s }); setIsNew(false); };
  const closeModal = () => { setEditing(null); setIsNew(false); };

  const saveStat = () => {
    if (!editing.label.trim()) return;
    const updated = isNew
      ? [...stats, { ...editing, id: crypto.randomUUID(), value: Number(editing.value) }]
      : stats.map((s) => (s.id === editing.id ? { ...editing, value: Number(editing.value) } : s));
    updateSection('stats', updated);
    setToast({ message: isNew ? 'Stat added!' : 'Stat updated!', type: 'success' });
    closeModal();
  };

  const deleteStat = () => {
    updateSection('stats', stats.filter((s) => s.id !== deleting));
    setToast({ message: 'Stat deleted.', type: 'success' });
    setDeleting(null);
  };

  const set = (key) => (e) => setEditing((f) => ({ ...f, [key]: e.target.value }));

  return (
    <div>
      <PageHeader
        title="Stats"
        description="Manage the animated counter stats on your homepage."
        action={
          <button onClick={openNew} className="btn-primary text-sm py-2.5 px-5 gap-2">
            <Plus size={15} /> Add Stat
          </button>
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <motion.div key={stat.id} layout className="glass rounded-xl p-5 text-center"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <div className="font-syne font-extrabold text-3xl gradient-text">{stat.value}{stat.suffix}</div>
            <div className="text-slate-500 text-sm mt-1">{stat.label}</div>
            <div className="flex gap-2 mt-4">
              <button onClick={() => openEdit(stat)}
                className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg text-xs text-slate-400 hover:text-white glass transition-all">
                <Pencil size={12} /> Edit
              </button>
              <button onClick={() => setDeleting(stat.id)}
                className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg text-xs text-red-500 hover:text-red-400 glass transition-all">
                <Trash2 size={12} /> Del
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {editing && (
          <Modal title={isNew ? 'Add Stat' : 'Edit Stat'} onClose={closeModal}>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <InputField label="Number value" type="number" value={editing.value} onChange={set('value')} placeholder="240" required />
                <InputField label="Suffix (e.g. + % x)" value={editing.suffix} onChange={set('suffix')} placeholder="+" />
              </div>
              <InputField label="Label" value={editing.label} onChange={set('label')} placeholder="Projects Delivered" required />
              <div className="flex gap-3 pt-2">
                <button onClick={closeModal} className="flex-1 btn-ghost text-sm py-2.5 justify-center">Cancel</button>
                <button onClick={saveStat} className="flex-1 btn-primary text-sm py-2.5 justify-center">Save</button>
              </div>
            </div>
          </Modal>
        )}
        {deleting && <ConfirmDialog message="Delete this stat?" onConfirm={deleteStat} onCancel={() => setDeleting(null)} />}
        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      </AnimatePresence>
    </div>
  );
}
