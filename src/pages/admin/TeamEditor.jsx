import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { useSiteData } from '../../context/SiteContext';
import { PageHeader, Modal, ConfirmDialog, Toast, InputField } from '../../components/admin/AdminComponents';

const GRAD_PRESETS = [
  ['#6366f1', '#a855f7'],
  ['#a855f7', '#22d3ee'],
  ['#22d3ee', '#10b981'],
  ['#f59e0b', '#ec4899'],
  ['#10b981', '#6366f1'],
  ['#ec4899', '#6366f1'],
];

const empty = { name: '', role: '', bio: '', gradient: ['#6366f1', '#a855f7'], twitter: '#', linkedin: '#' };

function getInitials(name) {
  return name.split(' ').filter(Boolean).map((w) => w[0]).join('').toUpperCase() || '?';
}

export default function TeamEditor() {
  const { siteData, updateSection } = useSiteData();
  const [editing, setEditing] = useState(null);
  const [isNew, setIsNew] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [toast, setToast] = useState(null);

  const team = siteData.team;

  const openNew = () => { setEditing({ ...empty }); setIsNew(true); };
  const openEdit = (m) => { setEditing({ ...m }); setIsNew(false); };
  const closeModal = () => { setEditing(null); setIsNew(false); };

  const save = () => {
    if (!editing.name.trim()) return;
    const updated = isNew
      ? [...team, { ...editing, id: crypto.randomUUID() }]
      : team.map((m) => (m.id === editing.id ? editing : m));
    updateSection('team', updated);
    setToast({ message: isNew ? 'Member added!' : 'Updated!', type: 'success' });
    closeModal();
  };

  const del = () => {
    updateSection('team', team.filter((m) => m.id !== deleting));
    setToast({ message: 'Member removed.', type: 'success' });
    setDeleting(null);
  };

  const set = (key) => (e) => setEditing((f) => ({ ...f, [key]: e.target.value }));

  return (
    <div>
      <PageHeader
        title="Team"
        description="Manage the team members shown on your website."
        action={
          <button onClick={openNew} className="btn-primary text-sm py-2.5 px-5 gap-2">
            <Plus size={15} /> Add Member
          </button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {team.map((member) => (
          <motion.div key={member.id} layout className="glass rounded-xl p-5 text-center"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <div className="w-16 h-16 rounded-2xl mx-auto flex items-center justify-center mb-3"
              style={{ background: `linear-gradient(135deg, ${member.gradient[0]}, ${member.gradient[1]})` }}>
              <span className="font-syne font-bold text-white text-lg">{getInitials(member.name)}</span>
            </div>
            <div className="font-semibold text-white text-sm">{member.name}</div>
            <div className="text-indigo-400 text-xs mt-0.5">{member.role}</div>
            <div className="flex gap-2 mt-4">
              <button onClick={() => openEdit(member)}
                className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg text-xs text-slate-400 hover:text-white glass transition-all">
                <Pencil size={12} /> Edit
              </button>
              <button onClick={() => setDeleting(member.id)}
                className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg text-xs text-red-500 hover:text-red-400 glass transition-all">
                <Trash2 size={12} /> Del
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {editing && (
          <Modal title={isNew ? 'Add Team Member' : 'Edit Member'} onClose={closeModal}>
            <div className="space-y-4">
              <InputField label="Full name" value={editing.name} onChange={set('name')} placeholder="Jane Doe" required />
              <InputField label="Role" value={editing.role} onChange={set('role')} placeholder="Lead Designer" required />
              <InputField label="Bio" value={editing.bio} onChange={set('bio')} placeholder="Short biography..." rows={2} />
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-2">Avatar gradient</label>
                <div className="flex flex-wrap gap-2">
                  {GRAD_PRESETS.map(([c1, c2], i) => (
                    <button key={i}
                      onClick={() => setEditing((f) => ({ ...f, gradient: [c1, c2] }))}
                      className={`w-10 h-8 rounded-lg border-2 transition-all ${JSON.stringify(editing.gradient) === JSON.stringify([c1, c2]) ? 'border-white scale-110' : 'border-transparent'}`}
                      style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}
                    />
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <InputField label="Twitter URL" value={editing.twitter} onChange={set('twitter')} placeholder="#" />
                <InputField label="LinkedIn URL" value={editing.linkedin} onChange={set('linkedin')} placeholder="#" />
              </div>
              <div className="flex gap-3 pt-2">
                <button onClick={closeModal} className="flex-1 btn-ghost text-sm py-2.5 justify-center">Cancel</button>
                <button onClick={save} className="flex-1 btn-primary text-sm py-2.5 justify-center">Save</button>
              </div>
            </div>
          </Modal>
        )}
        {deleting && <ConfirmDialog message="Remove this team member?" onConfirm={del} onCancel={() => setDeleting(null)} />}
        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      </AnimatePresence>
    </div>
  );
}
