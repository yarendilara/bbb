const items = [
  'Brand Identity', 'Web Development', 'Mobile Design', 'Motion & 3D',
  'UX Strategy', 'Growth Marketing', 'Creative Direction', 'SEO & Performance',
  'Product Design', 'Visual Systems', 'Content Strategy', 'Digital Experiences',
];

export default function Marquee() {
  const doubled = [...items, ...items];

  return (
    <div className="relative py-6 overflow-hidden border-y border-white/5 my-4"
      style={{ background: 'linear-gradient(90deg, #0a0a0f, rgba(99,102,241,0.04), #0a0a0f)' }}>
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(90deg, #0a0a0f, transparent)' }} />
      <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(-90deg, #0a0a0f, transparent)' }} />

      <div className="flex items-center" style={{ animation: 'marquee 30s linear infinite' }}>
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center gap-3 mx-6 whitespace-nowrap text-sm font-medium text-slate-600 hover:text-slate-400 transition-colors cursor-default select-none">
            <span className="w-1.5 h-1.5 rounded-full flex-shrink-0"
              style={{ background: i % 3 === 0 ? '#6366f1' : i % 3 === 1 ? '#a855f7' : '#22d3ee' }} />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
