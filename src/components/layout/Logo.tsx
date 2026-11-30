import { Link } from 'react-router-dom';

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5 shrink-0 group" aria-label="GolléO — accueil">
      <span
        className="w-9 h-9 rounded-xl flex items-center justify-center font-serif-go text-lg font-bold text-white shadow-sm transition-transform duration-300 group-hover:scale-105"
        style={{ background: 'linear-gradient(135deg, var(--go-green-600), var(--go-green-900))' }}
      >
        G
      </span>
      <span className={`font-serif-go text-xl font-bold tracking-tight ${light ? 'text-white' : 'text-[var(--go-ink)]'}`}>
        Goll<span style={{ color: 'var(--go-gold)' }}>é</span>O
      </span>
    </Link>
  );
}
