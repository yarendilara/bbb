import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Save, RotateCcw, AlertTriangle } from 'lucide-react';
import { useSiteData } from '../../context/SiteContext';
import { PageHeader, Toast, InputField, ConfirmDialog } from '../../components/admin/AdminComponents';

export default function SettingsPage() {
  const { siteData, updateSection, resetAll } = useSiteData();
  const [form, setForm] = useState({ ...siteData.settings });
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [pinError, setPinError] = useState('');
  const [showReset, setShowReset] = useState(false);
  const [toast, setToast] = useState(null);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const saveGeneral = () => {
    updateSection('settings', { ...siteData.settings, siteName: form.siteName, tagline: form.tagline });
    setToast({ message: 'Settings saved!', type: 'success' });
  };

  const savePin = () => {
    setPinError('');
    if (newPin.length < 4) { setPinError('PIN must be at least 4 characters.'); return; }
    if (newPin !== confirmPin) { setPinError('PINs do not match.'); return; }
    updateSection('settings', { ...siteData.settings, adminPin: newPin });
    setNewPin(''); setConfirmPin('');
    setToast({ message: 'PIN updated!', type: 'success' });
  };

  const handleReset = () => {
    resetAll();
    setShowReset(false);
    setForm({ siteName: 'NEXUS', adminPin: '1234', tagline: 'We craft digital experiences that transcend boundaries.' });
    setToast({ message: 'All data reset to defaults.', type: 'success' });
  };

  return (
    <div>
      <PageHeader title="Settings" description="Configure your site's global settings." />

      <div className="max-w-2xl space-y-6">
        {/* General */}
        <div className="glass rounded-2xl p-6">
          <h2 className="font-syne font-bold text-white text-lg mb-4">General</h2>
          <div className="space-y-4">
            <InputField label="Site name" value={form.siteName} onChange={set('siteName')} placeholder="NEXUS" />
            <InputField label="Tagline" value={form.tagline} onChange={set('tagline')} placeholder="We craft digital experiences..." rows={2} />
          </div>
          <button onClick={saveGeneral} className="btn-primary text-sm py-2.5 px-5 gap-2 mt-5">
            <Save size={15} /> Save
          </button>
        </div>

        {/* PIN */}
        <div className="glass rounded-2xl p-6">
          <h2 className="font-syne font-bold text-white text-lg mb-1">Admin PIN</h2>
          <p className="text-slate-500 text-sm mb-4">Current PIN: {siteData.settings.adminPin}</p>
          <div className="space-y-3">
            <InputField label="New PIN" type="password" value={newPin} onChange={(e) => setNewPin(e.target.value)} placeholder="New PIN" />
            <InputField label="Confirm PIN" type="password" value={confirmPin} onChange={(e) => setConfirmPin(e.target.value)} placeholder="Confirm PIN" />
            {pinError && <p className="text-red-400 text-xs">{pinError}</p>}
          </div>
          <button onClick={savePin} className="btn-primary text-sm py-2.5 px-5 gap-2 mt-5">
            <Save size={15} /> Update PIN
          </button>
        </div>

        {/* Danger Zone */}
        <div className="rounded-2xl p-6 border border-red-500/20" style={{ background: 'rgba(239,68,68,0.04)' }}>
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle size={16} className="text-red-400" />
            <h2 className="font-syne font-bold text-red-400 text-lg">Danger Zone</h2>
          </div>
          <p className="text-slate-500 text-sm mb-4">This will reset all content — services, work, team, testimonials, stats, and settings — back to the original defaults. This cannot be undone.</p>
          <button
            onClick={() => setShowReset(true)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-red-400 border border-red-500/25 hover:bg-red-500/10 transition-all duration-200"
          >
            <RotateCcw size={15} /> Reset All to Defaults
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showReset && (
          <ConfirmDialog
            message="Are you sure you want to reset ALL content to defaults? This action cannot be undone."
            onConfirm={handleReset}
            onCancel={() => setShowReset(false)}
          />
        )}
        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      </AnimatePresence>
    </div>
  );
}
