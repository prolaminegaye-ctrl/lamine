import { Link } from 'react-router-dom';
import { BarChart3, Briefcase, FileText, LogIn, Users } from 'lucide-react';
import SpaceShell from '@/components/space/SpaceShell';
import ToolCard from '@/components/space/ToolCard';
import { useAuth } from '@/context/AuthContext';

export default function EspaceConseiller() {
  const { user } = useAuth();
  return (
    <SpaceShell space="conseiller">
      <header>
        <p className="text-xs font-bold tracking-[0.16em] uppercase text-[var(--go-gold)]">Professionnel</p>
        <h1 className="font-serif-go text-3xl sm:text-4xl font-bold text-[var(--go-ink)] mt-1">Espace conseiller</h1>
        <p className="mt-2 text-[15px] text-[#4b6254] max-w-2xl">Les outils pour accompagner vos bénéficiaires dans leur recherche d’emploi et leur projet d’entreprise.</p>
      </header>

      {!user && (
        <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-[var(--go-green-100)] border border-[var(--go-line)] p-4">
          <p className="text-sm text-[var(--go-green-900)]">Connectez-vous pour accéder à votre espace professionnel.</p>
          <Link to="/login" className="inline-flex items-center justify-center gap-2 rounded-lg px-5 min-h-11 text-sm font-semibold text-white" style={{ background: 'var(--go-green-700)' }}><LogIn size={16} /> Se connecter</Link>
        </div>
      )}

      <h2 className="mt-8 mb-3 font-serif-go text-xl font-bold text-[var(--go-ink)]">Outils conseiller</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        <ToolCard to="/offres" icon={Briefcase} title="Offres d’emploi" text="Orientez vos bénéficiaires vers les offres adaptées à leur profil." />
        <ToolCard to="/creation-entreprise/maturite" icon={BarChart3} title="Maturité de projet" text="Faites passer le test et utilisez les recommandations comme base d’entretien." />
        <ToolCard to="/creation-entreprise/business-plan" icon={FileText} title="Générateur de business plan" text="Construisez avec le porteur de projet un document chiffré, prêt à imprimer." />
        <ToolCard soon icon={Users} title="Suivi des bénéficiaires" text="Pipeline, tableaux de bord et reporting." />
      </div>
    </SpaceShell>
  );
}
