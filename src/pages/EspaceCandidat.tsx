import { Link } from 'react-router-dom';
import { Briefcase, FileSearch, FileText, LogIn, Mic, Search } from 'lucide-react';
import SpaceShell from '@/components/space/SpaceShell';
import ToolCard from '@/components/space/ToolCard';
import { useAuth } from '@/context/AuthContext';
import { jobs } from '@/data/jobs';

export default function EspaceCandidat() {
  const { user } = useAuth();
  return (
    <SpaceShell space="candidat">
      <header>
        <p className="text-xs font-bold tracking-[0.16em] uppercase text-[var(--go-gold)]">Espace candidat</p>
        <h1 className="font-serif-go text-3xl sm:text-4xl font-bold text-[var(--go-ink)] mt-1">Bienvenue dans votre espace candidat</h1>
        <p className="mt-2 text-[15px] text-[#4b6254] max-w-2xl">Parcourez les offres, enregistrez celles qui vous intéressent et préparez votre candidature.</p>
      </header>

      {!user && (
        <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-[var(--go-green-100)] border border-[var(--go-line)] p-4">
          <p className="text-sm text-[var(--go-green-900)]">Créez un compte pour retrouver votre espace sur tous vos appareils.</p>
          <Link to="/login" className="inline-flex items-center justify-center gap-2 rounded-lg px-5 min-h-11 text-sm font-semibold text-white" style={{ background: 'var(--go-green-700)' }}><LogIn size={16} /> Se connecter</Link>
        </div>
      )}

      <h2 className="mt-8 mb-3 font-serif-go text-xl font-bold text-[var(--go-ink)]">Actions rapides</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        <ToolCard to="/offres" icon={Briefcase} title="Offres d’emploi" text="Recherchez par métier, pays, secteur ou type de contrat et enregistrez vos favoris." meta={`${jobs.length} offres d'exemple`} />
        <ToolCard to="/offres" icon={Search} title="Mes offres enregistrées" text="Retrouvez rapidement les annonces que vous avez mises de côté." />
      </div>

      <h2 className="mt-8 mb-3 font-serif-go text-xl font-bold text-[var(--go-ink)]">Prochainement</h2>
      <div className="grid sm:grid-cols-3 gap-4">
        <ToolCard soon icon={Mic} title="Simulateur d’entretien" text="Entraînez-vous avec un recruteur IA." />
        <ToolCard soon icon={FileSearch} title="Analyse de CV" text="Score ATS et conseils d’amélioration." />
        <ToolCard soon icon={FileText} title="Documents IA" text="CV et lettres de motivation assistés." />
      </div>
    </SpaceShell>
  );
}
