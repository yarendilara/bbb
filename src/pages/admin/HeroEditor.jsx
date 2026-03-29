import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSiteData } from '../../context/SiteContext';
import { PageHeader, Toast, InputField } from '../../components/admin/AdminComponents';
import { Save } from 'lucide-react';

export default function HeroEditor() {
  const { siteData, updateSection } = useSiteData();
  const [form, setForm] = useState({ ...siteData.hero });
  const [toast, setToast] = useState(null);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSave = () => {
    updateSection('hero', form);
    setToast({ message: 'Hero section saved!', type: 'success' });
  };

  return (
    <div>
      <PageHeader
        title="Hero Editor"
        description="Edit the main hero section of your website."
        action={
          <button onClick={handleSave} className="btn-primary text-sm py-2.5 px-5 gap-2">
            <Save size={15} /> Save Changes
          </button>
        }
      />

      <div className="glass rounded-2xl p-6 space-y-5 max-w-2xl">
        <InputField label="Badge text" value={form.badge} onChange={set('badge')} placeholder="Award-Winning Creative Agency" />
        <InputField label="Headline (use \\n for line breaks)" value={form.headline} onChange={set('headline')} placeholder="We Build\nDigital Futures" rows={3} />
        <InputField label="Sub-headline" value={form.subheadline} onChange={set('subheadline')} placeholder="..." rows={3} />
        <div className="grid grid-cols-2 gap-4">
          <InputField label="CTA Button 1" value={form.cta1} onChange={set('cta1')} placeholder="View Our Work" />
          <InputField label="CTA Button 2" value={form.cta2} onChange={set('cta2')} placeholder="Get in Touch" />
        </div>
      </div>

      {/* Preview */}
      <div className="mt-6 glass rounded-2xl p-6 max-w-2xl">
        <p className="text-xs text-slate-600 uppercase tracking-widest mb-3">Preview</p>
        <span className="inline-block text-xs px-3 py-1 rounded-full border border-indigo-500/20 text-indigo-400 mb-3">{form.badge}</span>
        <h2 className="font-syne font-extrabold text-white text-3xl leading-tight mb-2 whitespace-pre-line">{form.headline}</h2>
        <p className="text-slate-400 text-sm leading-relaxed mb-4">{form.subheadline}</p>
        <div className="flex gap-3">
          <span className="btn-primary text-sm py-2 px-4">{form.cta1}</span>
          <span className="btn-ghost text-sm py-2 px-4">{form.cta2}</span>
        </div>
      </div>

      <AnimatePresence>
        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      </AnimatePresence>
    </div>
  );
}
