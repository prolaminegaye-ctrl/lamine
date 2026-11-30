import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, ArrowRight, Check, Copy, Download, FileText, Pencil, Printer, Sparkles } from 'lucide-react';
import SpaceShell from '@/components/space/SpaceShell';
import { buildSections, channelOptions, compute, emptyPlan, fcfa, legalForms, sectors, toMarkdown, validate, type PlanInput } from '@/lib/businessPlan';

const STORAGE_KEY = 'golleo.businessplan.v1';
const steps = ['Projet', 'Marché', 'Offre & ventes', 'Finances'];

function loadDraft(): PlanInput {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...emptyPlan, ...(JSON.parse(raw) as Partial<PlanInput>) };
  } catch {
    /* stockage indisponible */
  }
  return emptyPlan;
}

const inputCls = 'mt-1.5 w-full rounded-xl border border-[var(--go-line)] bg-white px-4 min-h-12 text-[15px] focus:outline-none focus:ring-2 focus:ring-[var(--go-green-500)]/40 focus:border-[var(--go-green-500)]';

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block text-sm font-semibold text-[#2d4337]">
      {label}
      {children}
      {hint && <span className="block mt-1 text-xs font-normal text-[#7b8d82]">{hint}</span>}
    </label>
  );
}

function NumberField({ label, hint, value, onChange, suffix }: { label: string; hint?: string; value: number; onChange: (n: number) => void; suffix?: string }) {
  return (
    <Field label={label} hint={hint}>
      <div className="relative">
        <input type="number" inputMode="numeric" min={0} value={value || ''} onChange={(e) => onChange(Math.max(0, Number(e.target.value) || 0))} className={`${inputCls} ${suffix ? 'pr-16' : ''}`} />
        {suffix && <span className="absolute right-4 top-1/2 -translate-y-1/2 mt-0.5 text-sm text-[#7b8d82]">{suffix}</span>}
      </div>
    </Field>
  );
}

export default function BusinessPlan() {
  const [data, setData] = useState<PlanInput>(loadDraft);
  const [step, setStep] = useState(0);
  const [generated, setGenerated] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const update = <K extends keyof PlanInput>(key: K, value: PlanInput[K]) => {
    setData((d) => {
      const next = { ...d, [key]: value };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* ignoré */
      }
      return next;
    });
  };

  const plan = useMemo(() => (generated ? compute(data) : null), [generated, data]);
  const sections = useMemo(() => (plan ? buildSections(data, plan) : []), [plan, data]);

  const generate = () => {
    const problems = validate(data);
    setErrors(problems);
    if (problems.length) return;
    setGenerated(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const markdown = () => (plan ? toMarkdown(data, plan) : '');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(markdown());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const download = () => {
    const blob = new Blob([markdown()], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `business-plan-${data.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'projet'}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <SpaceShell space="entreprise">
      <div className="max-w-3xl">
        <header className="no-print">
          <p className="text-xs font-bold tracking-[0.16em] uppercase text-[var(--go-gold)]">Création d’entreprise · Outil</p>
          <h1 className="font-serif-go text-3xl sm:text-4xl font-bold text-[var(--go-ink)] mt-1">Générateur de business plan</h1>
          <p className="mt-2 text-[15px] text-[#4b6254] leading-relaxed">
            Répondez à quelques questions : le document, les prévisions sur 3 ans et le seuil de rentabilité sont calculés automatiquement. Vos données restent sur votre appareil.
          </p>
        </header>

        {!generated ? (
          <section className="mt-6 rounded-3xl bg-white border border-[var(--go-line)] p-5 sm:p-8 shadow-sm">
            <ol className="flex gap-2 mb-6" aria-label="Étapes">
              {steps.map((s, i) => (
                <li key={s} className="flex-1">
                  <button onClick={() => setStep(i)} aria-current={i === step ? 'step' : undefined} className="w-full text-left touch-manipulation">
                    <span className={`block h-1.5 rounded-full ${i <= step ? 'bg-[var(--go-green-600)]' : 'bg-[var(--go-green-100)]'}`} />
                    <span className={`block mt-1.5 text-[11px] sm:text-xs font-semibold ${i === step ? 'text-[var(--go-green-800)]' : 'text-[#8a9a90]'}`}>{i + 1}. {s}</span>
                  </button>
                </li>
              ))}
            </ol>

            {step === 0 && (
              <div className="grid gap-5">
                <Field label="Nom du projet *"><input className={inputCls} value={data.name} maxLength={80} onChange={(e) => update('name', e.target.value)} /></Field>
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label="Secteur d’activité *">
                    <select className={inputCls} value={data.sector} onChange={(e) => update('sector', e.target.value)}>
                      <option value="">Choisir…</option>
                      {sectors.map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </Field>
                  <Field label="Forme juridique envisagée">
                    <select className={inputCls} value={data.legalForm} onChange={(e) => update('legalForm', e.target.value)}>
                      <option value="">Choisir…</option>
                      {legalForms.map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </Field>
                  <Field label="Pays"><input className={inputCls} value={data.country} maxLength={60} onChange={(e) => update('country', e.target.value)} placeholder="Ex. Sénégal" /></Field>
                  <Field label="Ville"><input className={inputCls} value={data.city} maxLength={60} onChange={(e) => update('city', e.target.value)} placeholder="Ex. Dakar" /></Field>
                </div>
                <Field label="Décrivez votre activité *" hint="Que vendez-vous, à qui, comment ?">
                  <textarea rows={4} className={`${inputCls} py-3`} value={data.description} maxLength={800} onChange={(e) => update('description', e.target.value)} />
                </Field>
              </div>
            )}

            {step === 1 && (
              <div className="grid gap-5">
                <Field label="Quel problème résolvez-vous ?"><textarea rows={3} className={`${inputCls} py-3`} value={data.problem} maxLength={600} onChange={(e) => update('problem', e.target.value)} /></Field>
                <Field label="Votre solution"><textarea rows={3} className={`${inputCls} py-3`} value={data.solution} maxLength={600} onChange={(e) => update('solution', e.target.value)} /></Field>
                <Field label="Clientèle cible"><input className={inputCls} value={data.target} maxLength={200} onChange={(e) => update('target', e.target.value)} placeholder="Ex. restaurants de Dakar, jeunes diplômés…" /></Field>
                <NumberField label="Nombre de clients potentiels par an (marché accessible)" hint="Facultatif — sert à calculer votre part de marché visée." value={data.marketSize} onChange={(n) => update('marketSize', n)} />
                <Field label="Principaux concurrents"><input className={inputCls} value={data.competitors} maxLength={300} onChange={(e) => update('competitors', e.target.value)} /></Field>
                <Field label="Ce qui vous différencie"><input className={inputCls} value={data.advantage} maxLength={300} onChange={(e) => update('advantage', e.target.value)} /></Field>
              </div>
            )}

            {step === 2 && (
              <div className="grid gap-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <NumberField label="Prix moyen par vente *" value={data.price} onChange={(n) => update('price', n)} suffix="FCFA" />
                  <NumberField label="Ventes moyennes par mois (année 1) *" value={data.clientsPerMonth} onChange={(n) => update('clientsPerMonth', n)} />
                  <NumberField label="Croissance annuelle du chiffre d’affaires" value={data.growth} onChange={(n) => update('growth', n)} suffix="%" />
                </div>
                <fieldset>
                  <legend className="text-sm font-semibold text-[#2d4337]">Canaux d’acquisition</legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {channelOptions.map((c) => {
                      const on = data.channels.includes(c);
                      return (
                        <button key={c} type="button" aria-pressed={on} onClick={() => update('channels', on ? data.channels.filter((x) => x !== c) : [...data.channels, c])} className={`rounded-full border px-4 min-h-11 text-sm font-medium touch-manipulation ${on ? 'bg-[var(--go-green-700)] text-white border-transparent' : 'bg-white border-[var(--go-line)] text-[#42564a]'}`}>
                          {on && <Check size={14} className="inline mr-1 -mt-0.5" />}{c}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              </div>
            )}

            {step === 3 && (
              <div className="grid sm:grid-cols-2 gap-5">
                <NumberField label="Investissement initial" hint="Équipement, aménagement, stock de départ, démarches…" value={data.investment} onChange={(n) => update('investment', n)} suffix="FCFA" />
                <NumberField label="Apport personnel" value={data.ownFunds} onChange={(n) => update('ownFunds', n)} suffix="FCFA" />
                <NumberField label="Charges fixes mensuelles" hint="Loyer, salaires, abonnements, assurances, transport…" value={data.fixedMonthly} onChange={(n) => update('fixedMonthly', n)} suffix="FCFA" />
                <NumberField label="Coûts variables" hint="Part du chiffre d’affaires consacrée aux achats de marchandises, matières, commissions." value={data.variablePct} onChange={(n) => update('variablePct', n)} suffix="%" />
              </div>
            )}

            {errors.length > 0 && (
              <div role="alert" className="mt-6 rounded-xl border border-[#e8c9bf] bg-[#fbece7] p-4 text-sm text-[#8a3b25]">
                <p className="font-semibold flex items-center gap-2"><AlertTriangle size={16} /> À compléter avant de générer :</p>
                <ul className="mt-1.5 list-disc pl-5">{errors.map((e) => <li key={e}>{e}</li>)}</ul>
              </div>
            )}

            <div className="mt-8 flex items-center justify-between gap-3">
              <button onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} className="inline-flex items-center gap-2 px-4 min-h-11 rounded-lg text-sm font-medium text-[#42564a] hover:bg-[var(--go-green-50)] disabled:opacity-40">
                <ArrowLeft size={16} /> Retour
              </button>
              {step < steps.length - 1 ? (
                <button onClick={() => setStep((s) => s + 1)} className="inline-flex items-center gap-2 px-5 min-h-11 rounded-lg text-sm font-semibold text-white" style={{ background: 'var(--go-green-700)' }}>
                  Continuer <ArrowRight size={16} />
                </button>
              ) : (
                <button onClick={generate} className="inline-flex items-center gap-2 px-5 min-h-12 rounded-xl text-sm font-bold text-white" style={{ background: 'linear-gradient(135deg, var(--go-green-600), var(--go-green-800))' }}>
                  <Sparkles size={17} /> Générer mon business plan
                </button>
              )}
            </div>
          </section>
        ) : (
          plan && (
            <section className="mt-6">
              <div className="no-print flex flex-wrap gap-2 mb-4">
                <button onClick={() => setGenerated(false)} className="inline-flex items-center gap-2 px-4 min-h-11 rounded-lg text-sm font-semibold border border-[var(--go-line)] bg-white"><Pencil size={15} /> Modifier</button>
                <button onClick={() => window.print()} className="inline-flex items-center gap-2 px-4 min-h-11 rounded-lg text-sm font-semibold text-white" style={{ background: 'var(--go-green-700)' }}><Printer size={15} /> Imprimer / PDF</button>
                <button onClick={copy} className="inline-flex items-center gap-2 px-4 min-h-11 rounded-lg text-sm font-semibold border border-[var(--go-line)] bg-white">{copied ? <Check size={15} /> : <Copy size={15} />} {copied ? 'Copié' : 'Copier'}</button>
                <button onClick={download} className="inline-flex items-center gap-2 px-4 min-h-11 rounded-lg text-sm font-semibold border border-[var(--go-line)] bg-white"><Download size={15} /> .md</button>
              </div>

              <article className="print-area rounded-3xl bg-white border border-[var(--go-line)] p-6 sm:p-10 shadow-sm">
                <p className="text-xs font-bold tracking-[0.16em] uppercase text-[var(--go-gold)]">Business plan</p>
                <h2 className="font-serif-go text-3xl sm:text-4xl font-bold text-[var(--go-ink)] mt-1 break-words">{data.name}</h2>
                <p className="text-sm text-[#6b7f72] mt-1">{data.sector}{data.country ? ` · ${[data.city, data.country].filter(Boolean).join(', ')}` : ''}</p>

                <dl className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    ['CA année 1', fcfa(plan.years[0].revenue)],
                    ['Résultat année 3', fcfa(plan.years[2].result)],
                    ['Seuil de rentabilité', plan.breakEvenMonthlyRevenue !== null ? `${fcfa(plan.breakEvenMonthlyRevenue)}/mois` : '—'],
                    ['Retour sur invest.', plan.paybackMonths !== null ? `${plan.paybackMonths} mois` : '> 3 ans'],
                  ].map(([k, v]) => (
                    <div key={k} className="rounded-2xl bg-[var(--go-green-50)] border border-[var(--go-line)] p-3.5">
                      <dt className="text-[11px] font-semibold uppercase tracking-wide text-[#6b7f72]">{k}</dt>
                      <dd className="mt-1 font-heading font-bold text-[var(--go-green-900)] text-[15px] leading-tight break-words">{v}</dd>
                    </div>
                  ))}
                </dl>

                {sections.map((s) => (
                  <div key={s.title} className="mt-8 break-inside-avoid">
                    <h3 className="font-serif-go text-xl font-bold text-[var(--go-ink)] border-b border-[var(--go-line)] pb-2">{s.title}</h3>
                    {s.paragraphs?.map((t) => <p key={t} className="mt-3 text-[15px] leading-relaxed text-[#34483c]">{t}</p>)}
                    {s.bullets && <ul className="mt-3 grid gap-2">{s.bullets.map((t) => <li key={t} className="flex gap-2.5 text-[15px] leading-relaxed text-[#34483c]"><span className="mt-2 w-1.5 h-1.5 rounded-full shrink-0 bg-[var(--go-gold)]" />{t}</li>)}</ul>}
                  </div>
                ))}

                <div className="mt-8 break-inside-avoid">
                  <h3 className="font-serif-go text-xl font-bold text-[var(--go-ink)] border-b border-[var(--go-line)] pb-2">Prévisions financières sur 3 ans</h3>
                  <div className="mt-3 overflow-x-auto -mx-2 px-2">
                    <table className="w-full min-w-[560px] text-sm">
                      <thead>
                        <tr className="text-left text-[#6b7f72] text-xs uppercase tracking-wide">
                          <th className="py-2 pr-3 font-semibold"> </th>
                          <th className="py-2 px-3 font-semibold text-right">Chiffre d’affaires</th>
                          <th className="py-2 px-3 font-semibold text-right">Coûts variables</th>
                          <th className="py-2 px-3 font-semibold text-right">Charges fixes</th>
                          <th className="py-2 px-3 font-semibold text-right">Résultat</th>
                          <th className="py-2 pl-3 font-semibold text-right">Trésorerie cumulée</th>
                        </tr>
                      </thead>
                      <tbody>
                        {plan.years.map((y) => (
                          <tr key={y.year} className="border-t border-[var(--go-line)]">
                            <th className="py-2.5 pr-3 text-left font-semibold text-[var(--go-ink)]">{y.year}</th>
                            <td className="py-2.5 px-3 text-right tabular-nums">{fcfa(y.revenue)}</td>
                            <td className="py-2.5 px-3 text-right tabular-nums">{fcfa(y.variable)}</td>
                            <td className="py-2.5 px-3 text-right tabular-nums">{fcfa(y.fixed)}</td>
                            <td className={`py-2.5 px-3 text-right tabular-nums font-semibold ${y.result < 0 ? 'text-[#c2553a]' : 'text-[var(--go-green-700)]'}`}>{fcfa(y.result)}</td>
                            <td className={`py-2.5 pl-3 text-right tabular-nums ${y.cumulative < 0 ? 'text-[#c2553a]' : ''}`}>{fcfa(y.cumulative)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="mt-3 text-xs text-[#7b8d82] leading-relaxed">Hypothèses : chiffre d’affaires de l’année 1 constant sur l’année, croissance annuelle appliquée ensuite, charges fixes +3 %/an, hors impôts, amortissements et frais financiers. Trésorerie cumulée = résultats cumulés moins l’investissement initial.</p>
                </div>

                <p className="mt-8 text-xs text-[#7b8d82] flex items-start gap-2"><FileText size={14} className="shrink-0 mt-0.5" />Document généré automatiquement à partir de vos hypothèses : faites-le relire par un conseiller avant de le présenter à un financeur.</p>
              </article>

              <div className="no-print mt-6 rounded-2xl bg-[var(--go-green-50)] border border-[var(--go-line)] p-5 text-sm text-[#41584a] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span>Pas encore sûr de la solidité de votre projet ?</span>
                <Link to="/creation-entreprise/maturite" className="inline-flex items-center gap-2 font-semibold text-[var(--go-green-800)]">Passer le test de maturité <ArrowRight size={15} /></Link>
              </div>
            </section>
          )
        )}
      </div>
    </SpaceShell>
  );
}
