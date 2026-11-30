import { useMemo, useState } from 'react';
import { Bookmark, BookmarkCheck, Briefcase, ChevronDown, Clock, Info, MapPin, Search, X } from 'lucide-react';
import SpaceShell from '@/components/space/SpaceShell';
import { contractTypes, jobs, type Job } from '@/data/jobs';

const STORAGE_KEY = 'golleo.savedjobs.v1';

function loadSaved(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed.filter((x): x is string => typeof x === 'string');
    }
  } catch {
    /* stockage indisponible */
  }
  return [];
}

const unique = (values: string[]) => Array.from(new Set(values)).sort((a, b) => a.localeCompare(b, 'fr'));
const countries = unique(jobs.map((j) => j.country));
const sectors = unique(jobs.map((j) => j.sector));

const selectCls = 'w-full rounded-xl border border-[var(--go-line)] bg-white px-3 min-h-12 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--go-green-500)]/40';

function ago(days: number) {
  if (days <= 1) return "Aujourd'hui / hier";
  return `Il y a ${days} jours`;
}

export default function Offres() {
  const [query, setQuery] = useState('');
  const [country, setCountry] = useState('');
  const [sector, setSector] = useState('');
  const [contract, setContract] = useState('');
  const [onlySaved, setOnlySaved] = useState(false);
  const [saved, setSaved] = useState<string[]>(loadSaved);
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleSave = (id: string) => {
    setSaved((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* ignoré */
      }
      return next;
    });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobs
      .filter((j) => (!country || j.country === country) && (!sector || j.sector === sector) && (!contract || j.contract === contract))
      .filter((j) => !onlySaved || saved.includes(j.id))
      .filter((j) => !q || [j.title, j.company, j.city, j.sector, ...j.skills].join(' ').toLowerCase().includes(q))
      .sort((a, b) => a.postedDaysAgo - b.postedDaysAgo);
  }, [query, country, sector, contract, onlySaved, saved]);

  const hasFilters = Boolean(query || country || sector || contract || onlySaved);
  const reset = () => {
    setQuery('');
    setCountry('');
    setSector('');
    setContract('');
    setOnlySaved(false);
  };

  return (
    <SpaceShell space="candidat">
      <header>
        <p className="text-xs font-bold tracking-[0.16em] uppercase text-[var(--go-gold)]">Emploi</p>
        <h1 className="font-serif-go text-3xl sm:text-4xl font-bold text-[var(--go-ink)] mt-1">Offres d’emploi</h1>
        <p className="mt-2 text-[15px] text-[#4b6254]">Trouvez les opportunités qui vous correspondent en Afrique francophone.</p>
      </header>

      <div role="note" className="mt-5 flex gap-3 rounded-2xl border border-[#ecdcb9] bg-[var(--go-gold-soft)] p-4 text-sm text-[#7a5416]">
        <Info size={18} className="shrink-0 mt-0.5" />
        <p>Les offres affichées sont des <strong>exemples de démonstration</strong> : aucune source de recrutement réelle n’est encore connectée.</p>
      </div>

      <section aria-label="Recherche" className="mt-5 rounded-2xl bg-white border border-[var(--go-line)] p-4 sm:p-5 shadow-sm">
        <div className="relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7b8d82]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Métier, entreprise, ville, compétence…"
            aria-label="Rechercher une offre"
            className="w-full rounded-xl border border-[var(--go-line)] pl-11 pr-4 min-h-12 text-[15px] focus:outline-none focus:ring-2 focus:ring-[var(--go-green-500)]/40"
          />
        </div>
        <div className="mt-3 grid grid-cols-2 lg:grid-cols-3 gap-3">
          <select aria-label="Pays" className={selectCls} value={country} onChange={(e) => setCountry(e.target.value)}>
            <option value="">Tous les pays</option>
            {countries.map((c) => <option key={c}>{c}</option>)}
          </select>
          <select aria-label="Secteur" className={selectCls} value={sector} onChange={(e) => setSector(e.target.value)}>
            <option value="">Tous les secteurs</option>
            {sectors.map((c) => <option key={c}>{c}</option>)}
          </select>
          <select aria-label="Type de contrat" className={`${selectCls} col-span-2 lg:col-span-1`} value={contract} onChange={(e) => setContract(e.target.value)}>
            <option value="">Tous les contrats</option>
            {contractTypes.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <button onClick={() => setOnlySaved(!onlySaved)} aria-pressed={onlySaved} className={`inline-flex items-center gap-2 rounded-full border px-4 min-h-11 text-sm font-medium touch-manipulation ${onlySaved ? 'bg-[var(--go-green-700)] text-white border-transparent' : 'bg-white border-[var(--go-line)] text-[#42564a]'}`}>
            <Bookmark size={15} /> Mes offres enregistrées ({saved.length})
          </button>
          {hasFilters && (
            <button onClick={reset} className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--go-green-800)] min-h-11"><X size={15} /> Réinitialiser</button>
          )}
        </div>
      </section>

      <p className="mt-5 mb-3 text-sm font-medium text-[#5b6f62]" aria-live="polite">
        {filtered.length} offre{filtered.length > 1 ? 's' : ''} {hasFilters ? 'correspondante' + (filtered.length > 1 ? 's' : '') : 'disponible' + (filtered.length > 1 ? 's' : '')}
      </p>

      <ul className="grid gap-3">
        {filtered.map((job: Job) => {
          const open = openId === job.id;
          const isSaved = saved.includes(job.id);
          return (
            <li key={job.id} className="rounded-2xl bg-white border border-[var(--go-line)] shadow-sm overflow-hidden">
              <div className="p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <span className="hidden sm:flex w-11 h-11 shrink-0 rounded-xl bg-[var(--go-green-100)] text-[var(--go-green-700)] items-center justify-center"><Briefcase size={20} /></span>
                  <div className="min-w-0 flex-1">
                    <h2 className="font-heading font-bold text-[17px] text-[var(--go-ink)] leading-snug">{job.title}</h2>
                    <p className="text-sm text-[#5b6f62] mt-0.5">{job.company}</p>
                    <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5 text-[13px] text-[#6b7f72]">
                      <span className="inline-flex items-center gap-1"><MapPin size={14} />{job.city}, {job.country}</span>
                      <span className="inline-flex items-center gap-1"><Clock size={14} />{ago(job.postedDaysAgo)}</span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <span className="text-xs font-bold rounded-full px-2.5 py-1 bg-[var(--go-green-100)] text-[var(--go-green-800)]">{job.contract}</span>
                      <span className="text-xs font-medium rounded-full px-2.5 py-1 bg-[#f1f4f2] text-[#52665a]">{job.sector}</span>
                      {job.salary && <span className="text-xs font-medium rounded-full px-2.5 py-1 bg-[var(--go-gold-soft)] text-[#8a5f17]">{job.salary}</span>}
                    </div>
                  </div>
                  <button
                    onClick={() => toggleSave(job.id)}
                    aria-pressed={isSaved}
                    aria-label={isSaved ? `Retirer « ${job.title} » des offres enregistrées` : `Enregistrer « ${job.title} »`}
                    className={`shrink-0 w-11 h-11 rounded-xl flex items-center justify-center border touch-manipulation ${isSaved ? 'bg-[var(--go-green-700)] text-white border-transparent' : 'bg-white text-[#52665a] border-[var(--go-line)] hover:bg-[var(--go-green-50)]'}`}
                  >
                    {isSaved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
                  </button>
                </div>
                <button onClick={() => setOpenId(open ? null : job.id)} aria-expanded={open} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--go-green-800)] min-h-11">
                  {open ? 'Masquer le détail' : 'Voir le détail'} <ChevronDown size={16} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
                </button>
              </div>
              {open && (
                <div className="border-t border-[var(--go-line)] bg-[var(--go-green-50)] p-4 sm:p-5">
                  <p className="text-[15px] leading-relaxed text-[#34483c]">{job.description}</p>
                  <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#6b7f72]">Compétences recherchées</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {job.skills.map((s) => <span key={s} className="text-xs font-medium rounded-full px-3 py-1.5 bg-white border border-[var(--go-line)] text-[#34483c]">{s}</span>)}
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>

      {filtered.length === 0 && (
        <div className="rounded-2xl border border-dashed border-[#c5d6ca] bg-white/70 p-8 text-center">
          <p className="font-heading font-semibold text-[var(--go-ink)]">Aucune offre ne correspond à votre recherche</p>
          <p className="text-sm text-[#5b6f62] mt-1">Essayez d’élargir vos critères.</p>
          <button onClick={reset} className="mt-4 text-sm font-semibold text-[var(--go-green-800)] min-h-11">Réinitialiser les filtres</button>
        </div>
      )}
    </SpaceShell>
  );
}
