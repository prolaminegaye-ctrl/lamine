import {
  BarChart3,
  Briefcase,
  Compass,
  FileText,
  LayoutDashboard,
  Rocket,
  Users,
  type LucideIcon,
} from 'lucide-react';

export type SpaceKey = 'candidat' | 'entreprise' | 'conseiller';

export type SpaceItem = { label: string; to: string; icon: LucideIcon; badge?: string };
export type SpaceSection = { title: string; items: SpaceItem[] };

export type SpaceConfig = {
  key: SpaceKey;
  label: string;
  path: string;
  sections: SpaceSection[];
};

export const spaces: Record<SpaceKey, SpaceConfig> = {
  candidat: {
    key: 'candidat',
    label: 'Espace candidat',
    path: '/espace-candidat',
    sections: [
      {
        title: 'Mon espace',
        items: [{ label: 'Tableau de bord', to: '/espace-candidat', icon: LayoutDashboard }],
      },
      {
        title: 'Emploi',
        items: [{ label: "Offres d'emploi", to: '/offres', icon: Briefcase }],
      },
    ],
  },
  entreprise: {
    key: 'entreprise',
    label: "Création d'entreprise",
    path: '/creation-entreprise',
    sections: [
      {
        title: 'Mon espace',
        items: [{ label: 'Tableau de bord', to: '/creation-entreprise', icon: LayoutDashboard }],
      },
      {
        title: 'Évaluations',
        items: [{ label: 'Maturité de projet', to: '/creation-entreprise/maturite', icon: BarChart3 }],
      },
      {
        title: 'Outils',
        items: [
          { label: 'Générateur de business plan', to: '/creation-entreprise/business-plan', icon: FileText, badge: 'Nouveau' },
        ],
      },
    ],
  },
  conseiller: {
    key: 'conseiller',
    label: 'Espace conseiller',
    path: '/espace-conseiller',
    sections: [
      {
        title: 'Pilotage',
        items: [{ label: 'Tableau de bord', to: '/espace-conseiller', icon: Users }],
      },
      {
        title: 'Outils',
        items: [
          { label: "Offres d'emploi", to: '/offres', icon: Briefcase },
          { label: 'Maturité de projet', to: '/creation-entreprise/maturite', icon: Compass },
          { label: 'Générateur de business plan', to: '/creation-entreprise/business-plan', icon: Rocket },
        ],
      },
    ],
  },
};

export const mainNav = [
  { label: 'Accueil', path: '/' },
  { label: 'Espace candidat', path: '/espace-candidat' },
  { label: "Offres d'emploi", path: '/offres' },
  { label: "Création d'entreprise", path: '/creation-entreprise' },
  { label: 'Espace conseiller', path: '/espace-conseiller' },
];

export function isActivePath(pathname: string, path: string) {
  if (path === '/') return pathname === '/';
  return pathname === path || pathname.startsWith(`${path}/`);
}
