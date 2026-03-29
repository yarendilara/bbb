import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, Eye, EyeOff, Lock } from 'lucide-react';
import { useSiteData } from '../../context/SiteContext';
import GradientBlob from '../../components/ui/GradientBlob';

export default function AdminLogin() {
  const { siteData } = useSiteData();
  const navigate = useNavigate();
  const [pin, setPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      if (pin === siteData.settings.adminPin) {
        sessionStorage.setItem('nexus-admin-auth', '1');
        navigate('/admin/dashboard');
      } else {
        setError('Incorrect PIN. Please try again.');
        setPin('');
        setLoading(false);
      }
    }, 600);
  };

  return (
    <div className="min-h-screen bg-base flex items-center justify-center relative overflow-hidden">
      <GradientBlob className="-top-40 -left-40" color1="#6366f1" color2="#a855f7" size={600} />
      <GradientBlob className="-bottom-40 -right-40" color1="#a855f7" color2="#22d3ee" size={500} delay={5} />

      <motion.div
        className="relative z-10 w-full max-w-sm mx-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
            <Zap size={24} className="text-white" />
          </div>
          <h1 className="font-syne font-bold text-2xl text-white">{siteData.settings.siteName}</h1>
          <p className="text-slate-500 text-sm mt-1">Admin Panel</p>
        </div>

        {/* Card */}
        <div className="glass rounded-2xl p-8">
          <div className="flex items-center gap-2 mb-6">
            <Lock size={16} className="text-indigo-400" />
            <span className="font-syne font-semibold text-white text-sm">Enter your PIN</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <input
                type={showPin ? 'text' : 'password'}
                value={pin}
                onChange={(e) => { setPin(e.target.value); setError(''); }}
                placeholder="Enter PIN"
                maxLength={20}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 pr-12 transition-all duration-200 text-lg tracking-widest font-mono"
                autoFocus
              />
              <button
                type="button"
                onClick={() => setShowPin(!showPin)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
              >
                {showPin ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {/* Error */}
            {error && (
              <motion.p
                className="text-red-400 text-sm"
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {error}
              </motion.p>
            )}

            <button
              type="submit"
              disabled={!pin || loading}
              className="btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Verifying...
                </span>
              ) : (
                'Enter Admin Panel'
              )}
            </button>
          </form>

          <p className="text-xs text-slate-600 text-center mt-4">Default PIN: 1234</p>
        </div>
      </motion.div>
    </div>
  );
}
