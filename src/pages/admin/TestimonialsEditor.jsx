import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Pencil, Trash2, Star } from 'lucide-react';
import { useSiteData } from '../../context/SiteContext';
import { PageHeader, Modal, ConfirmDialog, Toast, InputField } from '../../components/admin/AdminComponents';

const empty = { quote: '', author: '', title: '', company: '', rating: 5 };

export default function TestimonialsEditor() {
  const { siteData, updateSection } = useSiteData();
  const [editing, setEditing] = useState(null);
  const [isNew, setIsNew] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [toast, setToast] = useState(null);

  const items = siteData.testimonials;

  const openNew = () => { setEditing({ ...empty }); setIsNew(true); };
  const openEdit = (t) => { setEditing({ ...t }); setIsNew(false); };
  const closeModal = () => { setEditing(null); setIsNew(false); };

  const save = () => {
    if (!editing.quote.trim()) return;
    const updated = isNew
      ? [...items, { ...editing, id: crypto.randomUUID() }]
      : items.map((t) => (t.id === editing.id ? editing : t));
    updateSection('testimonials', updated);
    setToast({ message: isNew ? 'Testimonial added!' : 'Updated!', type: 'success' });
    closeModal();
  };

  const del = () => {
    updateSection('testimonials', items.filter((t) => t.id !== deleting));
    setToast({ message: 'Testimonial deleted.', type: 'success' });
    setDeleting(null);
  };

  const set = (key) => (e) => setEditing((f) => ({ ...f, [key]: e.target.value }));

  return (
    <div>
      <PageHeader
        title="Testimonials"
        description="Manage client quotes shown in the carousel."
        action={
          <button onClick={openNew} className="btn-primary text-sm py-2.5 px-5 gap-2">
            <Plus size={15} /> Add Testimonial
          </button>
        }
      />

      <div className="space-y-4 max-w-3xl">
        {items.map((t) => (
          <motion.div key={t.id} layout className="glass rounded-xl p-5"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex gap-0.5 mb-2">
              {Array.from({ length: t.rating }).map((_, i) => <Star key={i} size={13} className="fill-amber-400 text-amber-400" />)}
            </div>
            <p className="text-slate-300 text-sm italic line-clamp-2">"{t.quote}"</p>
            <div className="flex items-center justify-between mt-3">
              <div>
                <span className="text-white text-sm font-medium">{t.author}</span>
                <span className="text-slate-500 text-xs ml-2">{t.title}, {t.company}</span>
              </div>
              <div className="flex gap-2">
                <button onClick={() => openEdit(t)}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs text-slate-400 hover:text-white glass transition-all">
                  <Pencil size={12} /> Edit
                </button>
                <button onClick={() => setDeleting(t.id)}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs text-red-500 hover:text-red-400 glass transition-all">
                  <Trash2 size={12} /> Delete
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {editing && (
          <Modal title={isNew ? 'Add Testimonial' : 'Edit Testimonial'} onClose={closeModal}>
            <div className="space-y-4">
              <InputField label="Quote" value={editing.quote} onChange={set('quote')} placeholder="The testimonial text..." rows={4} required />
              <div className="grid grid-cols-2 gap-4">
                <InputField label="Author name" value={editing.author} onChange={set('author')} placeholder="Jane Doe" required />
                <InputField label="Title" value={editing.title} onChange={set('title')} placeholder="CEO" />
              </div>
              <InputField label="Company" value={editing.company} onChange={set('company')} placeholder="Acme Corp" />
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5">Rating</label>
                <div className="flex gap-1">
                  {[1,2,3,4,5].map((n) => (
                    <button key={n} onClick={() => setEditing((f) => ({ ...f, rating: n }))}>
                      <Star size={22} className={n <= editing.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-600'} />
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button onClick={closeModal} className="flex-1 btn-ghost text-sm py-2.5 justify-center">Cancel</button>
                <button onClick={save} className="flex-1 btn-primary text-sm py-2.5 justify-center">Save</button>
              </div>
            </div>
          </Modal>
        )}
        {deleting && <ConfirmDialog message="Delete this testimonial?" onConfirm={del} onCancel={() => setDeleting(null)} />}
        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      </AnimatePresence>
    </div>
  );
}
