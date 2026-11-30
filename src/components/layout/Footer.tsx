import { Link } from 'react-router-dom';
import Logo from '@/components/layout/Logo';

const columns = [
  {
    title: 'Plateforme',
    links: [
      { label: 'Espace candidat', to: '/espace-candidat' },
      { label: "Offres d'emploi", to: '/offres' },
      { label: "Création d'entreprise", to: '/creation-entreprise' },
      { label: 'Espace conseiller', to: '/espace-conseiller' },
    ],
  },
  {
    title: 'Outils',
    links: [
      { label: 'Maturité de projet', to: '/creation-entreprise/maturite' },
      { label: 'Générateur de business plan', to: '/creation-entreprise/business-plan' },
    ],
  },
  {
    title: 'Informations',
    links: [
      { label: 'Contact', to: '/contact' },
      { label: 'Mentions légales', to: '/mentions-legales' },
      { label: 'Confidentialité', to: '/confidentialite' },
      { label: 'CGU', to: '/cgu' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="no-print text-white/80 pb-20 lg:pb-0" style={{ background: 'var(--go-green-900)' }}>
      <div className="container-cf pt-14 pb-10 grid grid-cols-1 md:grid-cols-[1.4fr_repeat(3,1fr)] gap-10">
        <div>
          <Logo light />
          <p className="mt-4 text-sm leading-relaxed max-w-[300px] text-white/65">
            Connecter les talents, créer l’avenir. Emploi, entrepreneuriat et accompagnement professionnel pour l’Afrique et sa diaspora.
          </p>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="font-heading text-xs font-bold tracking-[0.18em] uppercase text-[var(--go-gold)] mb-4">{col.title}</h4>
            <ul className="flex flex-col gap-1">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="inline-block py-1.5 text-sm text-white/70 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="container-cf py-5 text-[13px] text-white/50 flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} GolléO. Tous droits réservés.</p>
          <p>Ambition · Excellence · Impact · Intégrité</p>
        </div>
      </div>
    </footer>
  );
}
