import { useState } from 'react';
import { BarChart3, CheckCircle2, FileText } from 'lucide-react';
import SpaceShell from '@/components/space/SpaceShell';
import ToolCard from '@/components/space/ToolCard';

function hasMaturityResult() {
  try {
    return Boolean(localStorage.getItem('golleo.maturity.v1'));
  } catch {
    return false;
  }
}

export default function CreationEntreprise() {
  const [done] = useState(hasMaturityResult);
  return (
    <SpaceShell space="entreprise">
      <header>
        <p className="text-xs font-bold tracking-[0.16em] uppercase text-[var(--go-gold)]">Création d’entreprise</p>
        <h1 className="font-serif-go text-3xl sm:text-4xl font-bold text-[var(--go-ink)] mt-1">Bienvenue dans votre espace création d’entreprise</h1>
        <p className="mt-2 text-[15px] text-[#4b6254] max-w-2xl">Évaluez la préparation de votre projet, obtenez des recommandations personnalisées, puis générez votre business plan.</p>
      </header>

      <section className="mt-6 rounded-2xl bg-white border border-[var(--go-line)] p-5">
        <h2 className="font-heading font-bold text-[var(--go-ink)]">Parcours conseillé</h2>
        <ol className="mt-3 grid gap-3">
          <li className="flex gap-3 text-[15px] text-[#34483c]"><span className="w-7 h-7 shrink-0 rounded-full bg-[var(--go-green-700)] text-white text-sm font-bold flex items-center justify-center">1</span>Passez le test de Maturité de Projet pour repérer vos points faibles.</li>
          <li className="flex gap-3 text-[15px] text-[#34483c]"><span className="w-7 h-7 shrink-0 rounded-full bg-[var(--go-green-700)] text-white text-sm font-bold flex items-center justify-center">2</span>Ouvrez chacune des 6 dimensions pour générer vos recommandations.</li>
          <li className="flex gap-3 text-[15px] text-[#34483c]"><span className="w-7 h-7 shrink-0 rounded-full bg-[var(--go-green-700)] text-white text-sm font-bold flex items-center justify-center">3</span>Générez votre business plan avec prévisions financières sur 3 ans.</li>
        </ol>
      </section>

      <h2 className="mt-8 mb-3 font-serif-go text-xl font-bold text-[var(--go-ink)]">Évaluation</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        <ToolCard
          to="/creation-entreprise/maturite"
          icon={done ? CheckCircle2 : BarChart3}
          title="Maturité de Projet"
          text="24 questions sur 6 dimensions : vision, marché, financement, compétences, stratégie, viabilité."
          meta={done ? 'Résultat disponible — consultez vos recommandations' : '8–10 min · 24 questions'}
        />
      </div>

      <h2 className="mt-8 mb-3 font-serif-go text-xl font-bold text-[var(--go-ink)]">Outils</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        <ToolCard to="/creation-entreprise/business-plan" icon={FileText} badge="Nouveau" title="Générateur de business plan" text="Résumé, marché, stratégie, prévisions sur 3 ans, seuil de rentabilité. Export PDF ou Markdown." meta="4 étapes · ~10 min" />
      </div>
    </SpaceShell>
  );
}
