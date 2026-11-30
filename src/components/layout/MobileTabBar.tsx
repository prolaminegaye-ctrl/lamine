import { Link, useLocation } from 'react-router-dom';
import { Briefcase, Home, Rocket, UserRound, Users } from 'lucide-react';
import { isActivePath } from '@/data/spaces';

const tabs = [
  { label: 'Accueil', path: '/', icon: Home },
  { label: 'Candidat', path: '/espace-candidat', icon: UserRound },
  { label: 'Offres', path: '/offres', icon: Briefcase },
  { label: 'Entreprise', path: '/creation-entreprise', icon: Rocket },
  { label: 'Conseiller', path: '/espace-conseiller', icon: Users },
];

/** Barre d'onglets fixe en bas de l'écran sur mobile : navigation au pouce. */
export default function MobileTabBar() {
  const { pathname } = useLocation();
  return (
    <nav
      aria-label="Navigation principale mobile"
      className="lg:hidden no-print fixed bottom-0 inset-x-0 z-[999] bg-white/95 backdrop-blur-xl border-t border-[var(--go-line)] shadow-[0_-4px_20px_rgba(18,40,28,0.06)]"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <ul className="grid grid-cols-5">
        {tabs.map(({ label, path, icon: Icon }) => {
          const active = isActivePath(pathname, path);
          return (
            <li key={path}>
              <Link
                to={path}
                aria-current={active ? 'page' : undefined}
                className={`flex flex-col items-center justify-center gap-1 h-16 text-[11px] font-medium touch-manipulation ${
                  active ? 'text-[var(--go-green-800)]' : 'text-[#6b7b72]'
                }`}
              >
                <span className={`flex items-center justify-center w-12 h-7 rounded-full transition-colors ${active ? 'bg-[var(--go-green-100)]' : ''}`}>
                  <Icon size={19} strokeWidth={active ? 2.4 : 1.9} />
                </span>
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
