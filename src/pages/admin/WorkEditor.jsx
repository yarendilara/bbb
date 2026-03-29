import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { useSiteData } from '../../context/SiteContext';
import { PageHeader, Modal, ConfirmDialog, Toast, InputField } from '../../components/admin/AdminComponents';

const CATEGORIES = ['Brand Identity', 'Web Development', 'Mobile Design', 'Motion & 3D', 'Growth Strategy', 'SEO & Performance'];
const GRAD_PRESETS = [
  ['#6366f1', '#a855f7'],
  ['#0891b2', '#6366f1'],
  ['#a855f7', '#ec4899'],
  ['#10b981', '#22d3ee'],
  ['#f59e0b', '#ec4899'],
  ['#22d3ee', '#6366f1'],
];

const emptyWork = { title: '', category: 'Brand Identity', description: '', gradient: ['#6366f1', '#a855f7'] };

export default function WorkEditor() {
  const { siteData, updateSection } = useSiteData();
  const [editing, setEditing] = useState(null);
  const [isNew, setIsNew] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [toast, setToast] = useState(null);

  const work = siteData.work;

  const openNew = () => { setEditing({ ...emptyWork }); setIsNew(true); };
  const openEdit = (w) => { setEditing({ ...w }); setIsNew(false); };
  const closeModal = () => { setEditing(null); setIsNew(false); };

  const saveWork = () => {
    if (!editing.title.trim()) return;
    const updated = isNew
      ? [...work, { ...editing, id: crypto.randomUUID() }]
      : work.map((w) => (w.id === editing.id ? editing : w));
    updateSection('work', updated);
    setToast({ message: isNew ? 'Project added!' : 'Project updated!', type: 'success' });
    closeModal();
  };

  const deleteWork = () => {
    updateSection('work', work.filter((w) => w.id !== deleting));
    setToast({ message: 'Project deleted.', type: 'success' });
    setDeleting(null);
  };

  const set = (key) => (e) => setEditing((f) => ({ ...f, [key]: e.target.value }));

  return (
    <div>
      <PageHeader
        title="Work / Portfolio"
        description="Manage the portfolio projects displayed on your site."
        action={
          <button onClick={openNew} className="btn-primary text-sm py-2.5 px-5 gap-2">
            <Plus size={15} /> Add Project
          </button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {work.map((item) => (
          <motion.div key={item.id} layout className="glass rounded-xl overflow-hidden"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <div className="h-24" style={{ background: `linear-gradient(135deg, ${item.gradient[0]}, ${item.gradient[1]})` }} />
            <div className="p-4">
              <div className="font-semibold text-white text-sm">{item.title}</div>
              <div className="text-indigo-400 text-xs mt-0.5">{item.category}</div>
              <div className="text-slate-500 text-xs mt-1 line-clamp-2">{item.description}</div>
              <div className="flex gap-2 mt-3">
                <button onClick={() => openEdit(item)}
                  className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs text-slate-400 hover:text-white glass transition-all">
                  <Pencil size={13} /> Edit
                </button>
                <button onClick={() => setDeleting(item.id)}
                  className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs text-red-500 hover:text-red-400 glass transition-all">
                  <Trash2 size={13} /> Delete
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {editing && (
          <Modal title={isNew ? 'Add Project' : 'Edit Project'} onClose={closeModal}>
            <div className="space-y-4">
              <InputField label="Title" value={editing.title} onChange={set('title')} placeholder="Project name" required />
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5">Category</label>
                <select value={editing.category} onChange={set('category')}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500/50">
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <InputField label="Description" value={editing.description} onChange={set('description')} placeholder="Short project description" rows={3} />
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-2">Gradient</label>
                <div className="flex flex-wrap gap-2">
                  {GRAD_PRESETS.map(([c1, c2], i) => (
                    <button key={i}
                      onClick={() => setEditing((f) => ({ ...f, gradient: [c1, c2] }))}
                      className={`w-12 h-8 rounded-lg border-2 transition-all ${JSON.stringify(editing.gradient) === JSON.stringify([c1, c2]) ? 'border-white scale-110' : 'border-transparent'}`}
                      style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}
                    />
                  ))}
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button onClick={closeModal} className="flex-1 btn-ghost text-sm py-2.5 justify-center">Cancel</button>
                <button onClick={saveWork} className="flex-1 btn-primary text-sm py-2.5 justify-center">Save</button>
              </div>
            </div>
          </Modal>
        )}
        {deleting && <ConfirmDialog message="Delete this project?" onConfirm={deleteWork} onCancel={() => setDeleting(null)} />}
        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      </AnimatePresence>
    </div>
  );
}
