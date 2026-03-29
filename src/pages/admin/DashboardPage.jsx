import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard, Type, Layers, Briefcase, BarChart2,
  MessageSquare, Users, Settings, ExternalLink, ArrowUpRight,
} from 'lucide-react';
import { useSiteData } from '../../context/SiteContext';

const sections = [
  { to: '/admin/hero', icon: Type, label: 'Hero', color: '#6366f1', desc: 'Main headline & CTAs' },
  { to: '/admin/services', icon: Layers, label: 'Services', color: '#a855f7', desc: 'Service cards' },
  { to: '/admin/work', icon: Briefcase, label: 'Work', color: '#22d3ee', desc: 'Portfolio projects' },
  { to: '/admin/stats', icon: BarChart2, label: 'Stats', color: '#f59e0b', desc: 'Counter metrics' },
  { to: '/admin/testimonials', icon: MessageSquare, label: 'Testimonials', color: '#ec4899', desc: 'Client quotes' },
  { to: '/admin/team', icon: Users, label: 'Team', color: '#10b981', desc: 'Team members' },
];

export default function DashboardPage() {
  const { siteData } = useSiteData();

  const counts = {
    Services: siteData.services.length,
    Work: siteData.work.length,
    Stats: siteData.stats.length,
    Testimonials: siteData.testimonials.length,
    Team: siteData.team.length,
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-syne font-bold text-3xl text-white">Dashboard</h1>
        <p className="text-slate-500 text-sm mt-1">Manage your NEXUS website content</p>
      </div>

      {/* Quick stats row */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        {Object.entries(counts).map(([key, val]) => (
          <motion.div
            key={key}
            className="glass rounded-xl p-4 text-center"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="font-syne font-bold text-2xl text-white">{val}</div>
            <div className="text-xs text-slate-500 mt-0.5">{key}</div>
          </motion.div>
        ))}
      </div>

      {/* Section cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
        {sections.map(({ to, icon: Icon, label, color, desc }, i) => (
          <motion.div
            key={to}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
          >
            <Link to={to} className="glass rounded-xl p-5 flex items-center gap-4 group hover:border-white/14 transition-all duration-200 block card-hover">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: color + '20' }}>
                <Icon size={20} style={{ color }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-white text-sm">{label}</div>
                <div className="text-slate-600 text-xs mt-0.5">{desc}</div>
              </div>
              <ArrowUpRight size={16} className="text-slate-700 group-hover:text-slate-400 transition-colors flex-shrink-0" />
            </Link>
          </motion.div>
        ))}
      </div>

      {/* View site button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex items-center gap-4"
      >
        <Link
          to="/"
          target="_blank"
          className="btn-primary inline-flex items-center gap-2 text-sm py-2.5 px-5"
        >
          <ExternalLink size={15} />
          View Live Site
        </Link>
        <Link to="/admin/settings" className="btn-ghost inline-flex items-center gap-2 text-sm py-2.5 px-5">
          <Settings size={15} />
          Settings
        </Link>
      </motion.div>
    </div>
  );
}
