import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, Briefcase, CheckCircle2, ChevronDown, FileText, Rocket, Sparkles, UserRound, Users } from 'lucide-react';
import ScrollReveal from '@/components/ui/ScrollReveal';
import AnimatedCounter from '@/components/ui/AnimatedCounter';

const spaces = [
  {
    to: '/espace-candidat',
    kicker: 'Emploi',
    title: 'Espace candidat',
    text: "Parcourez les offres d'emploi, enregistrez vos favoris et préparez vos candidatures.",
    points: ["Offres d'emploi par pays et secteur", 'Offres enregistrées', 'Outils IA à venir'],
    icon: UserRound,
    image: '/images/entretien.jpg',
  },
  {
    to: '/creation-entreprise',
    kicker: 'Entrepreneuriat',
    title: "Création d'entreprise",
    text: 'Évaluez la maturité de votre projet, obtenez vos recommandations et générez votre business plan.',
    points: ['Test de maturité de projet', '6 dimensions, recommandations', 'Business plan automatique'],
    icon: Rocket,
    image: '',
  },
  {
    to: '/espace-conseiller',
    kicker: 'Professionnel',
    title: 'Espace conseiller',
    text: 'Les outils pour accompagner vos bénéficiaires vers l’emploi et la création d’activité.',
    points: ["Offres d'emploi", 'Maturité de projet', 'Business plan'],
    icon: Users,
    image: '/images/conseiller.jpg',
  },
];

const tools = [
  { to: '/offres', icon: Briefcase, title: "Offres d'emploi", text: 'Recherche par métier, pays, secteur et contrat. Enregistrez les annonces qui vous intéressent.' },
  { to: '/creation-entreprise/maturite', icon: BarChart3, title: 'Maturité de projet', text: '24 questions, 6 dimensions, un score global, vos risques prioritaires et une roadmap sur 12 mois.' },
  { to: '/creation-entreprise/business-plan', icon: FileText, title: 'Business plan automatique', text: 'Répondez à quelques questions : résumé, stratégie et prévisions financières sur 3 ans sont générés.' },
];

const stats = [
  { value: 2000, suffix: '+', label: 'Utilisateurs actifs' },
  { value: 50, suffix: '+', label: 'Pays couverts' },
  { value: 94, suffix: '%', label: 'Taux de satisfaction' },
];

const values = ['Ambition', 'Excellence', 'Impact', 'Intégrité'];

export default function Home() {
  return (
    <main>
      {/* ───────── HERO ───────── */}
      <section data-section="accueil" data-label="Accueil" className="relative overflow-hidden pt-[68px] text-white" style={{ background: 'linear-gradient(160deg, var(--go-green-900) 0%, var(--go-green-800) 55%, #1f5a3c 100%)' }}>
        <div className="go-pattern absolute inset-0" aria-hidden="true" />
        <div className="container-cf relative grid lg:grid-cols-[1.05fr_1fr] gap-10 lg:gap-12 items-center py-12 sm:py-16 lg:py-24 lg:min-h-[calc(100svh-68px)]">
          <div>
            <ScrollReveal>
              <span className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold border border-white/20 bg-white/10">
                <Sparkles size={15} style={{ color: 'var(--go-gold)' }} /> Emploi · Entrepreneuriat · Afrique &amp; diaspora
              </span>
            </ScrollReveal>
            <ScrollReveal delay={0.08}>
              <h1 className="font-serif-go text-[40px] leading-[1.08] sm:text-5xl lg:text-[58px] font-bold mt-6 !text-white">
                Connecter les talents.
                <span className="block" style={{ color: 'var(--go-gold)' }}>Créer l’avenir.</span>
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={0.16}>
              <p className="mt-5 text-base sm:text-lg text-white/80 max-w-[520px] leading-relaxed">
                Offres d’emploi, test de maturité de projet et générateur de business plan : tout pour trouver un emploi ou lancer votre activité.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.24}>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Link to="/offres" className="inline-flex items-center justify-center gap-2 rounded-xl px-6 min-h-[52px] font-bold text-[var(--go-green-900)] bg-white hover:bg-[var(--go-green-50)] transition-colors">
                  <Briefcase size={18} /> Voir les offres d’emploi
                </Link>
                <Link to="/creation-entreprise" className="inline-flex items-center justify-center gap-2 rounded-xl px-6 min-h-[52px] font-semibold text-white border border-white/40 hover:bg-white/10 transition-colors">
                  Créer mon entreprise <ArrowRight size={18} />
                </Link>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.32}>
              <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/75">
                {['Gratuit', 'Données sur votre appareil', 'Mobile & ordinateur'].map((t) => (
                  <li key={t} className="flex items-center gap-1.5"><CheckCircle2 size={16} style={{ color: 'var(--go-gold)' }} />{t}</li>
                ))}
              </ul>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.2} direction="left" className="relative max-w-[520px] w-full mx-auto lg:mx-0 lg:ml-auto">
            <div className="rounded-[28px] overflow-hidden shadow-2xl border border-white/15 aspect-[4/5] sm:aspect-[5/5] lg:aspect-[4/5]">
              <img src="/images/hero-femme.jpg" alt="Professionnelle utilisant la plateforme GolléO" className="w-full h-full object-cover" fetchPriority="high" />
            </div>
            <div className="absolute -bottom-5 left-3 sm:-left-6 w-[230px] rounded-2xl bg-white p-4 shadow-xl text-[var(--go-ink)]">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#6b7f72]">Maturité de projet</span>
                <span className="font-serif-go text-xl font-bold text-[var(--go-green-700)]">82</span>
              </div>
              {[['Vision', 90, 'var(--go-green-500)'], ['Marché', 74, 'var(--go-gold)'], ['Financement', 88, '#3b82c4']].map(([l, v, c]) => (
                <div key={l as string} className="mt-2.5">
                  <div className="flex justify-between text-[11px] font-medium text-[#52665a]"><span>{l}</span><span>{v}%</span></div>
                  <div className="h-1.5 rounded-full bg-[#eef3ef] mt-1"><div className="h-full rounded-full" style={{ width: `${v}%`, background: c as string }} /></div>
                </div>
              ))}
              <p className="mt-2.5 text-[10px] text-[#8a9a90]">Exemple illustratif</p>
            </div>
          </ScrollReveal>
        </div>

        {/* Indicateur de défilement : bouton large, libellé explicite */}
        <div className="relative flex justify-center pb-6 pt-4 lg:absolute lg:bottom-3 lg:inset-x-0 lg:pb-0 lg:pt-0">
          <button
            onClick={() => document.getElementById('espaces')?.scrollIntoView({ behavior: 'smooth' })}
            className="group flex flex-col items-center gap-1 text-white/85 hover:text-white min-h-12 px-5 touch-manipulation"
            aria-label="Faire défiler vers les espaces"
          >
            <span className="text-xs font-semibold tracking-[0.18em] uppercase">Découvrir</span>
            <span className="w-10 h-10 rounded-full border border-white/40 flex items-center justify-center bg-white/10 group-hover:bg-white/20">
              <ChevronDown size={22} className="animate-bounce" />
            </span>
          </button>
        </div>
      </section>

      {/* ───────── ESPACES ───────── */}
      <section id="espaces" data-section="espaces" data-label="Choisissez votre espace" className="py-16 sm:py-24" style={{ background: 'var(--go-cream)' }}>
        <div className="container-cf">
          <ScrollReveal>
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[var(--go-gold)]">Choisissez votre espace</p>
            <h2 className="font-serif-go text-3xl sm:text-4xl font-bold text-[var(--go-ink)] mt-2 max-w-[640px]">Une plateforme, trois parcours sur mesure</h2>
          </ScrollReveal>
          <div className="mt-10 grid md:grid-cols-3 gap-5">
            {spaces.map((s, i) => (
              <ScrollReveal key={s.to} delay={i * 0.1}>
                <Link to={s.to} className="group h-full flex flex-col rounded-3xl overflow-hidden bg-white border border-[var(--go-line)] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all">
                  <div className="relative h-40 sm:h-44" style={{ background: 'linear-gradient(135deg, var(--go-green-600), var(--go-green-900))' }}>
                    {s.image && <img src={s.image} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />}
                    {s.image && <div className="absolute inset-0 bg-gradient-to-t from-[rgba(18,40,28,.75)] to-transparent" />}
                    {!s.image && <div className="go-pattern absolute inset-0" />}
                    <span className="absolute left-5 bottom-4 text-[11px] font-bold tracking-[0.16em] uppercase text-white/90 bg-white/15 backdrop-blur rounded-full px-3 py-1">{s.kicker}</span>
                    {!s.image && <s.icon size={56} className="absolute right-5 top-5 text-white/25" strokeWidth={1.4} />}
                  </div>
                  <div className="flex flex-col flex-1 p-6">
                    <h3 className="font-serif-go text-2xl font-bold text-[var(--go-ink)]">{s.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-[#4b6254]">{s.text}</p>
                    <ul className="mt-4 grid gap-1.5">
                      {s.points.map((p) => <li key={p} className="flex items-center gap-2 text-sm text-[#34483c]"><CheckCircle2 size={15} className="text-[var(--go-green-600)] shrink-0" />{p}</li>)}
                    </ul>
                    <span className="mt-auto pt-5 inline-flex items-center gap-2 font-semibold text-[var(--go-green-800)] group-hover:gap-3 transition-all">Accéder <ArrowRight size={17} /></span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── OUTILS ───────── */}
      <section data-section="outils" data-label="Nos outils" className="py-16 sm:py-24 bg-white">
        <div className="container-cf">
          <ScrollReveal>
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[var(--go-gold)]">Outils inclus</p>
            <h2 className="font-serif-go text-3xl sm:text-4xl font-bold text-[var(--go-ink)] mt-2">Tout ce dont vous avez besoin</h2>
          </ScrollReveal>
          <div className="mt-10 grid md:grid-cols-3 gap-5">
            {tools.map((t, i) => (
              <ScrollReveal key={t.to} delay={i * 0.1}>
                <Link to={t.to} className="group block h-full rounded-3xl border border-[var(--go-line)] p-6 hover:border-[var(--go-green-500)] hover:shadow-lg transition-all" style={{ background: 'var(--go-green-50)' }}>
                  <span className="w-12 h-12 rounded-2xl flex items-center justify-center text-white" style={{ background: 'linear-gradient(135deg, var(--go-green-600), var(--go-green-800))' }}><t.icon size={22} /></span>
                  <h3 className="mt-5 font-heading font-bold text-lg text-[var(--go-ink)]">{t.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#4b6254]">{t.text}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--go-green-800)] group-hover:gap-3 transition-all">Découvrir <ArrowRight size={16} /></span>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── CHIFFRES ───────── */}
      <section data-section="chiffres" data-label="En chiffres" className="py-14 text-white" style={{ background: 'var(--go-green-900)' }}>
        <div className="container-cf grid grid-cols-3 gap-4 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="font-serif-go text-3xl sm:text-5xl font-bold" style={{ color: 'var(--go-gold)' }}><AnimatedCounter end={s.value} suffix={s.suffix} /></div>
              <div className="mt-1 text-xs sm:text-sm text-white/70">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ───────── AMBITION + CTA ───────── */}
      <section data-section="ambition" data-label="Notre ambition" className="py-16 sm:py-24" style={{ background: 'var(--go-cream)' }}>
        <div className="container-cf max-w-[860px] text-center">
          <ScrollReveal>
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[var(--go-gold)]">Notre ambition</p>
            <h2 className="font-serif-go text-3xl sm:text-4xl font-bold text-[var(--go-ink)] mt-2">Bâtir le futur du travail en Afrique et partout.</h2>
            <p className="mt-4 text-base sm:text-lg text-[#4b6254] leading-relaxed">GolléO connecte les talents africains aux opportunités mondiales grâce à des outils contextualisés, accessibles et éthiques.</p>
            <ul className="mt-6 flex flex-wrap justify-center gap-2.5">
              {values.map((v) => <li key={v} className="rounded-full border border-[var(--go-line)] bg-white px-5 py-2 text-sm font-semibold text-[var(--go-green-800)]">{v}</li>)}
            </ul>
            <Link to="/espace-candidat" className="mt-9 inline-flex items-center justify-center gap-2 rounded-xl px-8 min-h-[52px] font-bold text-white" style={{ background: 'var(--go-green-700)' }}>
              Commencer maintenant <ArrowRight size={18} />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
