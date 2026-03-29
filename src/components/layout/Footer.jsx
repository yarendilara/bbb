import { Link } from 'react-router-dom';
import { Zap, X, Link2, Code2, Camera } from 'lucide-react';
import { useSiteData } from '../../context/SiteContext';

const footerLinks = {
  Services: ['Brand Identity', 'Web Development', 'Mobile Design', 'Motion & 3D'],
  Company: ['About', 'Careers', 'Press', 'Contact'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
};

const socials = [
  { icon: X, href: '#', label: 'X / Twitter' },
  { icon: Link2, href: '#', label: 'LinkedIn' },
  { icon: Code2, href: '#', label: 'GitHub' },
  { icon: Camera, href: '#', label: 'Instagram' },
];

export default function Footer() {
  const { siteData } = useSiteData();

  return (
    <footer className="relative border-t border-white/6 mt-32">
      {/* Gradient top border */}
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, #6366f1, #a855f7, #22d3ee, transparent)' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
                <Zap size={16} className="text-white" />
              </div>
              <span className="font-syne font-bold text-xl text-white">{siteData.settings.siteName}</span>
            </Link>
            <p className="text-sm text-slate-500 leading-relaxed max-w-xs mb-6">
              {siteData.settings.tagline}
            </p>
            <div className="flex items-center gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-xl glass flex items-center justify-center text-slate-500 hover:text-white hover:border-indigo-500/40 transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">{group}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-slate-600 hover:text-slate-300 transition-colors duration-200">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5">
          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} {siteData.settings.siteName}. All rights reserved.
          </p>
          <p className="text-xs text-slate-600">
            Crafted with care in New York
          </p>
        </div>
      </div>
    </footer>
  );
}
