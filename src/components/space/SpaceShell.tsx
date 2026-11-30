import { Link, useLocation } from 'react-router-dom';
import { spaces, type SpaceKey } from '@/data/spaces';

type Props = { space: SpaceKey; children: React.ReactNode };

/** Cadre commun des espaces : menu latéral (grands écrans) ou onglets défilants (mobile). */
export default function SpaceShell({ space, children }: Props) {
  const { pathname } = useLocation();
  const config = spaces[space];
  const flat = config.sections.flatMap((s) => s.items);

  return (
    <div className="pt-[68px] min-h-screen" style={{ background: 'var(--go-cream)' }}>
      {/* Onglets mobiles */}
      <div className="lg:hidden sticky top-[68px] z-30 bg-white/95 backdrop-blur border-b border-[var(--go-line)]">
        <div className="container-cf !px-3 flex gap-2 overflow-x-auto scrollbar-none py-2.5">
          <span className="shrink-0 self-center text-[11px] font-bold tracking-[0.14em] uppercase text-[#8a9a90] pl-1 pr-1">{config.label}</span>
          {flat.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to + item.label}
                to={item.to}
                className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[13px] font-medium border touch-manipulation ${
                  active ? 'bg-[var(--go-green-800)] text-white border-transparent' : 'bg-white text-[#42564a] border-[var(--go-line)]'
                }`}
              >
                <item.icon size={14} /> {item.label}
              </Link>
            );
          })}
        </div>
      </div>

      <div className="container-cf grid lg:grid-cols-[260px_minmax(0,1fr)] gap-8 py-6 lg:py-10">
        <aside className="hidden lg:block">
          <div className="sticky top-[92px] rounded-2xl bg-white border border-[var(--go-line)] p-4">
            <p className="px-3 pb-3 font-serif-go text-lg font-bold text-[var(--go-ink)]">{config.label}</p>
            {config.sections.map((section) => (
              <div key={section.title} className="mb-4 last:mb-0">
                <p className="px-3 mb-1.5 text-[11px] font-bold tracking-[0.16em] uppercase text-[#9aab9f]">{section.title}</p>
                <ul className="flex flex-col gap-1">
                  {section.items.map((item) => {
                    const active = pathname === item.to;
                    return (
                      <li key={item.to + item.label} className="relative">
                        {active && <span className="absolute -left-4 top-2 bottom-2 w-1 rounded-r-full bg-[var(--go-green-500)]" />}
                        <Link
                          to={item.to}
                          aria-current={active ? 'page' : undefined}
                          className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14.5px] font-medium transition-colors ${
                            active ? 'bg-[var(--go-green-100)] text-[var(--go-green-900)] font-semibold' : 'text-[#4b6254] hover:bg-[var(--go-green-50)]'
                          }`}
                        >
                          <item.icon size={18} className={active ? 'text-[var(--go-green-600)]' : 'text-[#7b8d82]'} />
                          <span className="flex-1">{item.label}</span>
                          {item.badge && <span className="text-[10px] font-bold rounded-full px-2 py-0.5 bg-[var(--go-gold-soft)] text-[#9a6a1f]">{item.badge}</span>}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </aside>
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
