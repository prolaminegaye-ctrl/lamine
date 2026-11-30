import { Link } from 'react-router-dom';
import { ArrowRight, type LucideIcon } from 'lucide-react';

type Props = {
  to?: string;
  icon: LucideIcon;
  title: string;
  text: string;
  badge?: string;
  meta?: string;
  soon?: boolean;
};

/** Carte d'outil : lien actif, ou carte inactive « Bientôt » (jamais un lien mort). */
export default function ToolCard({ to, icon: Icon, title, text, badge, meta, soon }: Props) {
  const body = (
    <>
      <div className="flex items-start justify-between gap-3">
        <span className={`w-11 h-11 rounded-xl flex items-center justify-center ${soon ? 'bg-[#eef1ee] text-[#8a9a90]' : 'bg-[var(--go-green-100)] text-[var(--go-green-700)]'}`}>
          <Icon size={21} />
        </span>
        {(badge || soon) && (
          <span className={`text-[10px] font-bold uppercase tracking-wider rounded-full px-2.5 py-1 ${soon ? 'bg-[#eef1ee] text-[#7b8d82]' : 'bg-[var(--go-gold-soft)] text-[#9a6a1f]'}`}>{soon ? 'Bientôt' : badge}</span>
        )}
      </div>
      <h3 className={`mt-4 font-heading font-bold text-[17px] leading-snug ${soon ? 'text-[#6b7f72]' : 'text-[var(--go-ink)]'}`}>{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-[#5b6f62]">{text}</p>
      {meta && <p className="mt-3 text-xs font-medium text-[#7b8d82]">{meta}</p>}
      {!soon && (
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--go-green-800)] group-hover:gap-2.5 transition-all">
          Ouvrir <ArrowRight size={15} />
        </span>
      )}
    </>
  );

  if (soon || !to) {
    return <div aria-disabled="true" className="rounded-2xl bg-white/60 border border-dashed border-[#c9d8ce] p-5">{body}</div>;
  }
  return (
    <Link to={to} className="group block rounded-2xl bg-white border border-[var(--go-line)] p-5 shadow-sm hover:shadow-lg hover:-translate-y-0.5 hover:border-[var(--go-green-500)] transition-all">
      {body}
    </Link>
  );
}
