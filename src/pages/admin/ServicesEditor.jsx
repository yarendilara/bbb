import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Pencil, Trash2, Layers } from 'lucide-react';
import { useSiteData } from '../../context/SiteContext';
import { PageHeader, Modal, ConfirmDialog, Toast, InputField } from '../../components/admin/AdminComponents';

const ICON_OPTIONS = ['Layers', 'Monitor', 'Smartphone', 'Zap', 'BarChart2', 'Globe', 'Code', 'Palette', 'Star', 'Shield'];
const COLOR_OPTIONS = ['#6366f1', '#a855f7', '#22d3ee', '#f59e0b', '#ec4899', '#10b981', '#ef4444', '#3b82f6'];

const emptyService = { icon: 'Layers', title: '', description: '', color: '#6366f1' };

export default function ServicesEditor() {
  const { siteData, updateSection } = useSiteData();
  const [editing, setEditing] = useState(null);
  const [isNew, setIsNew] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [toast, setToast] = useState(null);

  const services = siteData.services;

  const openNew = () => { setEditing({ ...emptyService }); setIsNew(true); };
  const openEdit = (s) => { setEditing({ ...s }); setIsNew(false); };
  const closeModal = () => { setEditing(null); setIsNew(false); };

  const saveService = () => {
    if (!editing.title.trim()) return;
    let updated;
    if (isNew) {
      updated = [...services, { ...editing, id: crypto.randomUUID() }];
    } else {
      updated = services.map((s) => (s.id === editing.id ? editing : s));
    }
    updateSection('services', updated);
    setToast({ message: isNew ? 'Service added!' : 'Service updated!', type: 'success' });
    closeModal();
  };

  const deleteService = () => {
    updateSection('services', services.filter((s) => s.id !== deleting));
    setToast({ message: 'Service deleted.', type: 'success' });
    setDeleting(null);
  };

  const set = (key) => (e) => setEditing((f) => ({ ...f, [key]: e.target.value }));

  return (
    <div>
      <PageHeader
        title="Services"
        description="Manage the service cards shown on the homepage."
        action={
          <button onClick={openNew} className="btn-primary text-sm py-2.5 px-5 gap-2">
            <Plus size={15} /> Add Service
          </button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map((service) => (
          <motion.div
            key={service.id}
            layout
            className="glass rounded-xl p-5 flex flex-col gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: service.color + '20' }}>
                <Layers size={18} style={{ color: service.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-white text-sm truncate">{service.title}</div>
                <div className="text-slate-500 text-xs mt-0.5 line-clamp-2">{service.description}</div>
              </div>
            </div>
            <div className="flex gap-2 mt-1">
              <button onClick={() => openEdit(service)}
                className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs text-slate-400 hover:text-white glass transition-all">
                <Pencil size={13} /> Edit
              </button>
              <button onClick={() => setDeleting(service.id)}
                className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs text-red-500 hover:text-red-400 glass transition-all">
                <Trash2 size={13} /> Delete
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Edit Modal */}
      <AnimatePresence>
        {editing && (
          <Modal title={isNew ? 'Add Service' : 'Edit Service'} onClose={closeModal}>
            <div className="space-y-4">
              <InputField label="Title" value={editing.title} onChange={set('title')} placeholder="Service title" required />
              <InputField label="Description" value={editing.description} onChange={set('description')} placeholder="Short description" rows={3} />
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5">Icon</label>
                <select value={editing.icon} onChange={set('icon')}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500/50">
                  {ICON_OPTIONS.map((ico) => <option key={ico} value={ico}>{ico}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5">Color</label>
                <div className="flex flex-wrap gap-2">
                  {COLOR_OPTIONS.map((c) => (
                    <button key={c} onClick={() => setEditing((f) => ({ ...f, color: c }))}
                      className={`w-8 h-8 rounded-lg border-2 transition-all ${editing.color === c ? 'border-white scale-110' : 'border-transparent'}`}
                      style={{ background: c }} />
                  ))}
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button onClick={closeModal} className="flex-1 btn-ghost text-sm py-2.5 justify-center">Cancel</button>
                <button onClick={saveService} className="flex-1 btn-primary text-sm py-2.5 justify-center">Save</button>
              </div>
            </div>
          </Modal>
        )}

        {deleting && (
          <ConfirmDialog
            message="Are you sure you want to delete this service?"
            onConfirm={deleteService}
            onCancel={() => setDeleting(null)}
          />
        )}

        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      </AnimatePresence>
    </div>
  );
}
