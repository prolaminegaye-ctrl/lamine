import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BarChart3, CheckCircle2, ChevronDown, FlaskConical, Lock, RotateCcw, Sparkles, Target } from 'lucide-react';
import SpaceShell from '@/components/space/SpaceShell';
import {
  buildRoadmap,
  computeResult,
  dimensions,
  getDimension,
  questions,
  scale,
  type Answers,
  type DimensionKey,
  type Result,
} from '@/data/maturity';

const STORAGE_KEY = 'golleo.maturity.v1';

function loadSaved(): { answers: Answers } | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { answers?: Answers };
    if (parsed.answers && Object.keys(parsed.answers).length === questions.length) return { answers: parsed.answers };
  } catch {
    /* stockage indisponible */
  }
  return null;
}

function save(answers: Answers) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ answers, at: Date.now() }));
  } catch {
    /* ignoré */
  }
}

function clearSaved() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignoré */
  }
}

const levelStyle = {
  faible: { label: 'À renforcer', color: '#c2553a', bg: '#fbece7' },
  moyen: { label: 'En progrès', color: '#b87d1e', bg: '#f8efdc' },
  solide: { label: 'Solide', color: '#23724a', bg: '#e7f3ea' },
} as const;

export default function MaturiteProjet() {
  const [answers, setAnswers] = useState<Answers>(() => loadSaved()?.answers ?? {});
  const [phase, setPhase] = useState<'intro' | 'test' | 'results'>(() => (loadSaved() ? 'results' : 'intro'));
  const [step, setStep] = useState(0);
  const [openKey, setOpenKey] = useState<DimensionKey | null>(null);
  const recoRef = useRef<HTMLDivElement>(null);

  const result: Result | null = useMemo(() => (phase === 'results' ? computeResult(answers) : null), [phase, answers]);
  const roadmap = useMemo(() => (result ? buildRoadmap(result) : []), [result]);

  const question = questions[step];
  const answered = Object.keys(answers).length;

  const choose = (value: number) => {
    const next = { ...answers, [question.id]: value };
    setAnswers(next);
    if (step < questions.length - 1) {
      setTimeout(() => setStep((s) => Math.min(s + 1, questions.length - 1)), 180);
    }
  };

  const finish = () => {
    save(answers);
    setPhase('results');
    setOpenKey(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const retake = () => {
    clearSaved();
    setAnswers({});
    setStep(0);
    setOpenKey(null);
    setPhase('test');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openDimension = (key: DimensionKey) => {
    setOpenKey(key);
    requestAnimationFrame(() => recoRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };

  return (
    <SpaceShell space="entreprise">
      <div className="max-w-3xl">
        {/* ───────── Bandeau : présentation ───────── */}
        {phase !== 'test' && (
          <section
            className="go-pattern rounded-3xl p-6 sm:p-9 text-white shadow-lg"
            style={{ background: 'linear-gradient(135deg, var(--go-green-600), var(--go-green-900))' }}
          >
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 shrink-0 rounded-2xl flex items-center justify-center border" style={{ background: 'rgba(201,150,74,.2)', borderColor: 'rgba(201,150,74,.45)' }}>
                <FlaskConical size={28} style={{ color: 'var(--go-gold)' }} />
              </div>
              <div>
                <h1 className="font-serif-go text-3xl sm:text-4xl font-bold leading-tight">Maturité de Projet</h1>
                <p className="mt-1.5 text-white/75 text-[15px]">Évaluez le niveau de préparation de votre projet entrepreneurial</p>
              </div>
            </div>
            <p className="mt-6 text-[15px] leading-relaxed text-white/80">
              Ce test évalue le degré de préparation de votre projet entrepreneurial selon 6 dimensions clés. À l’issue, obtenez un score de maturité global, une identification des risques prioritaires et une roadmap personnalisée pour les 12 prochains mois.
            </p>
            <dl className="mt-6 pt-6 border-t border-white/15 flex gap-8">
              {[
                ['24', 'questions'],
                ['8–10', 'minutes'],
                ['6', 'dimensions'],
              ].map(([v, l]) => (
                <div key={l}>
                  <dt className="text-2xl font-bold" style={{ color: 'var(--go-gold)' }}>{v}</dt>
                  <dd className="text-sm text-white/60">{l}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {/* ───────── Test en cours ───────── */}
        {phase === 'test' && (
          <section aria-live="polite" className="rounded-3xl bg-white border border-[var(--go-line)] p-5 sm:p-8 shadow-sm">
            <div className="flex items-center justify-between text-sm text-[#5b6f62] mb-3">
              <span className="font-semibold text-[var(--go-green-800)]">{getDimension(question.dimension).label}</span>
              <span>Question {step + 1} / {questions.length}</span>
            </div>
            <div className="h-2 rounded-full bg-[var(--go-green-100)] overflow-hidden" role="progressbar" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={answered}>
              <div className="h-full rounded-full transition-all duration-300" style={{ width: `${(answered / questions.length) * 100}%`, background: 'linear-gradient(90deg, var(--go-green-500), var(--go-gold))' }} />
            </div>
            <h2 className="font-serif-go text-xl sm:text-2xl font-bold text-[var(--go-ink)] mt-7 leading-snug min-h-[84px]">{question.text}</h2>
            <div className="mt-5 grid gap-2.5" role="radiogroup" aria-label="Votre réponse">
              {scale.map((s) => {
                const active = answers[question.id] === s.value;
                return (
                  <button
                    key={s.value}
                    role="radio"
                    aria-checked={active}
                    onClick={() => choose(s.value)}
                    className={`flex items-center gap-3 rounded-xl border px-4 min-h-[52px] text-left text-[15px] font-medium transition-all touch-manipulation ${
                      active ? 'border-[var(--go-green-600)] bg-[var(--go-green-100)] text-[var(--go-green-900)] ring-2 ring-[var(--go-green-500)]/30' : 'border-[var(--go-line)] hover:border-[var(--go-green-500)] hover:bg-[var(--go-green-50)]'
                    }`}
                  >
                    <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${active ? 'bg-[var(--go-green-600)] text-white' : 'bg-[#eef3ef] text-[#52665a]'}`}>{s.value}</span>
                    {s.label}
                  </button>
                );
              })}
            </div>
            <div className="mt-7 flex items-center justify-between gap-3">
              <button onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} className="inline-flex items-center gap-2 px-4 min-h-11 rounded-lg text-sm font-medium text-[#42564a] hover:bg-[var(--go-green-50)] disabled:opacity-40">
                <ArrowLeft size={16} /> Précédente
              </button>
              {step < questions.length - 1 ? (
                <button onClick={() => setStep((s) => s + 1)} disabled={!answers[question.id]} className="inline-flex items-center gap-2 px-5 min-h-11 rounded-lg text-sm font-semibold text-white disabled:opacity-40" style={{ background: 'var(--go-green-700)' }}>
                  Suivante <ArrowRight size={16} />
                </button>
              ) : (
                <button onClick={finish} disabled={answered < questions.length} className="inline-flex items-center gap-2 px-5 min-h-11 rounded-lg text-sm font-semibold text-white disabled:opacity-40" style={{ background: 'var(--go-green-700)' }}>
                  <Sparkles size={16} /> Voir mes résultats
                </button>
              )}
            </div>
          </section>
        )}

        {/* ───────── Résultats ───────── */}
        {phase === 'results' && result && (
          <section className="mt-6 grid gap-6">
            <div className="rounded-3xl bg-white border border-[var(--go-line)] p-6 sm:p-8 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                <div className="relative w-36 h-36 shrink-0 mx-auto sm:mx-0">
                  <svg viewBox="0 0 120 120" className="-rotate-90 w-full h-full" aria-hidden="true">
                    <circle cx="60" cy="60" r="52" fill="none" stroke="var(--go-green-100)" strokeWidth="10" />
                    <circle cx="60" cy="60" r="52" fill="none" stroke="var(--go-green-600)" strokeWidth="10" strokeLinecap="round" strokeDasharray={2 * Math.PI * 52} strokeDashoffset={2 * Math.PI * 52 * (1 - result.global / 100)} />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-serif-go text-4xl font-bold text-[var(--go-ink)]">{result.global}</span>
                    <span className="text-xs text-[#6b7f72]">/ 100</span>
                  </div>
                </div>
                <div className="text-center sm:text-left">
                  <p className="text-xs font-bold tracking-[0.16em] uppercase text-[var(--go-gold)]">Score de maturité global</p>
                  <h2 className="font-serif-go text-2xl sm:text-3xl font-bold text-[var(--go-ink)] mt-1">{result.verdict}</h2>
                  <p className="mt-2 text-[15px] text-[#4b6254] leading-relaxed">{result.verdictText}</p>
                </div>
              </div>
            </div>

            {/* Risques prioritaires */}
            <div className="rounded-3xl bg-white border border-[var(--go-line)] p-6 sm:p-8">
              <h3 className="font-serif-go text-xl font-bold text-[var(--go-ink)] flex items-center gap-2"><Target size={20} className="text-[var(--go-gold)]" /> Risques prioritaires</h3>
              <ul className="mt-4 grid gap-3">
                {result.priorities.slice(0, 3).map((d) => (
                  <li key={d.key} className="flex items-center gap-3">
                    <span className="w-36 sm:w-44 text-sm font-medium text-[#34483c] shrink-0">{d.label}</span>
                    <div className="flex-1 h-2.5 rounded-full bg-[#eef3ef] overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${Math.max(d.score, 4)}%`, background: levelStyle[d.level].color }} />
                    </div>
                    <span className="w-10 text-right text-sm font-bold" style={{ color: levelStyle[d.level].color }}>{d.score}%</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* ───────── 6 dimensions : génèrent les recommandations ───────── */}
        <section className="mt-6" aria-labelledby="dims-title">
          <div className="flex items-end justify-between gap-3 mb-4">
            <div>
              <h2 id="dims-title" className="font-serif-go text-xl sm:text-2xl font-bold text-[var(--go-ink)]">Les 6 dimensions évaluées</h2>
              <p className="text-sm text-[#5b6f62] mt-1">
                {phase === 'results' ? 'Touchez une dimension pour générer vos recommandations personnalisées.' : 'Passez le test pour débloquer les recommandations de chaque dimension.'}
              </p>
            </div>
            {phase === 'results' && (
              <button onClick={() => openDimension(result!.priorities[0].key)} className="hidden sm:inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[var(--go-green-800)] hover:underline">
                <Sparkles size={15} /> Priorité n°1
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {dimensions.map((d) => {
              const score = result?.dimensions.find((x) => x.key === d.key);
              const locked = phase !== 'results';
              const selected = openKey === d.key;
              return (
                <button
                  key={d.key}
                  disabled={locked}
                  onClick={() => openDimension(d.key)}
                  aria-pressed={selected}
                  className={`relative text-left rounded-2xl bg-white border p-4 sm:p-5 min-h-[132px] transition-all touch-manipulation ${
                    locked ? 'border-[var(--go-line)] opacity-90 cursor-not-allowed' : selected ? 'border-[var(--go-green-600)] ring-2 ring-[var(--go-green-500)]/30 shadow-md' : 'border-[var(--go-line)] hover:border-[var(--go-green-500)] hover:shadow-md hover:-translate-y-0.5'
                  }`}
                >
                  <span className="w-9 h-9 rounded-full flex items-center justify-center bg-[var(--go-green-100)] text-[var(--go-green-700)]">
                    {locked ? <Lock size={16} /> : <BarChart3 size={18} />}
                  </span>
                  <span className="block mt-3 font-heading font-semibold text-[15px] text-[var(--go-ink)] leading-tight">{d.label}</span>
                  {score ? (
                    <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold rounded-full px-2.5 py-1" style={{ color: levelStyle[score.level].color, background: levelStyle[score.level].bg }}>
                      {score.score}% · {levelStyle[score.level].label}
                    </span>
                  ) : (
                    <span className="block mt-1 text-xs text-[#7b8d82] leading-snug hidden sm:block">{d.short}</span>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* ───────── Panneau de recommandations ───────── */}
        {phase === 'results' && result && (
          <div ref={recoRef} className="mt-6 scroll-mt-28" aria-live="polite">
            {openKey ? (
              (() => {
                const dim = getDimension(openKey);
                const score = result.dimensions.find((x) => x.key === openKey)!;
                const rec = dim.recommendations[score.level];
                const st = levelStyle[score.level];
                return (
                  <article className="rounded-3xl bg-white border border-[var(--go-line)] p-6 sm:p-8 shadow-sm">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-bold tracking-[0.16em] uppercase text-[var(--go-gold)]">Recommandations générées</p>
                        <h3 className="font-serif-go text-2xl font-bold text-[var(--go-ink)] mt-1">{dim.label}</h3>
                      </div>
                      <span className="shrink-0 text-sm font-bold rounded-full px-3 py-1.5" style={{ color: st.color, background: st.bg }}>{score.score}% · {st.label}</span>
                    </div>
                    <p className="mt-4 text-[15px] text-[#41584a] leading-relaxed">{rec.diagnostic}</p>
                    <h4 className="mt-6 text-sm font-bold uppercase tracking-wider text-[#6b7f72]">Actions à mener</h4>
                    <ol className="mt-3 grid gap-3">
                      {rec.actions.map((a, i) => (
                        <li key={a} className="flex gap-3">
                          <span className="w-7 h-7 shrink-0 rounded-full bg-[var(--go-green-700)] text-white text-xs font-bold flex items-center justify-center">{i + 1}</span>
                          <span className="text-[15px] text-[#2d4337] leading-relaxed pt-0.5">{a}</span>
                        </li>
                      ))}
                    </ol>
                    {rec.tool && (
                      <Link to={rec.tool.to} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white rounded-lg px-5 min-h-11" style={{ background: 'var(--go-green-700)' }}>
                        {rec.tool.label} <ArrowRight size={16} />
                      </Link>
                    )}
                  </article>
                );
              })()
            ) : (
              <div className="rounded-3xl border border-dashed border-[#c5d6ca] bg-white/60 p-6 text-center text-[15px] text-[#5b6f62]">
                Sélectionnez l’une des 6 dimensions ci-dessus : ses recommandations s’affichent ici.
              </div>
            )}

            {/* Roadmap 12 mois */}
            <div className="mt-6 rounded-3xl bg-white border border-[var(--go-line)] p-6 sm:p-8">
              <h3 className="font-serif-go text-xl font-bold text-[var(--go-ink)]">Votre roadmap des 12 prochains mois</h3>
              <p className="text-sm text-[#5b6f62] mt-1">Construite à partir de vos 4 dimensions les plus faibles, de la plus urgente à la moins urgente.</p>
              <ol className="mt-5 grid gap-4">
                {roadmap.map((q) => (
                  <li key={q.id} className="rounded-2xl border border-[var(--go-line)] p-4 sm:p-5">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                      <span className="rounded-full px-2.5 py-1 text-white" style={{ background: 'var(--go-green-700)' }}>{q.id}</span>
                      <span className="text-[#6b7f72]">{q.label}</span>
                      <span className="text-[var(--go-gold)]">· Focus : {q.focus} ({q.score}%)</span>
                    </div>
                    <p className="font-heading font-semibold text-[var(--go-ink)] mt-2">{q.title}</p>
                    <ul className="mt-2 grid gap-1.5">
                      {q.actions.map((a) => (
                        <li key={a} className="flex gap-2 text-[14.5px] text-[#41584a] leading-relaxed"><CheckCircle2 size={17} className="shrink-0 mt-0.5 text-[var(--go-green-600)]" />{a}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}

        {/* ───────── Bandeau d'action ───────── */}
        <section className="mt-8 rounded-3xl p-6 sm:p-8 text-white" style={{ background: 'linear-gradient(135deg, var(--go-green-700), var(--go-green-500))' }}>
          {phase === 'intro' && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif-go text-2xl font-bold">Prêt à évaluer votre projet ?</h2>
                <p className="text-white/80 text-sm mt-1">24 questions, environ 10 minutes. Vos réponses restent sur votre appareil.</p>
              </div>
              <button onClick={() => { setPhase('test'); setStep(0); }} className="inline-flex items-center justify-center gap-2 rounded-xl bg-white text-[var(--go-green-900)] font-bold px-6 min-h-12 shrink-0 hover:bg-[var(--go-green-50)]">
                <Sparkles size={18} /> Démarrer le test
              </button>
            </div>
          )}
          {phase === 'test' && (
            <p className="text-sm text-white/90">Répondez en pensant à votre projet concret. Vous pouvez revenir en arrière à tout moment.</p>
          )}
          {phase === 'results' && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif-go text-2xl font-bold">Passez à l’étape suivante</h2>
                <p className="text-white/80 text-sm mt-1">Transformez ce diagnostic en document chiffré avec le générateur de business plan.</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <Link to="/creation-entreprise/business-plan" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white text-[var(--go-green-900)] font-bold px-5 min-h-12">
                  Générer mon business plan <ArrowRight size={17} />
                </Link>
                <button onClick={retake} className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/50 text-white font-semibold px-5 min-h-12 hover:bg-white/10">
                  <RotateCcw size={16} /> Refaire le test
                </button>
              </div>
            </div>
          )}
        </section>

        <p className="mt-4 text-xs text-[#7b8d82] flex items-center gap-1"><ChevronDown size={12} className="rotate-180" /> Les recommandations sont générées automatiquement à partir de vos réponses ; elles ne remplacent pas l’avis d’un conseiller.</p>
      </div>
    </SpaceShell>
  );
}
