import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ChevronDown, ChevronUp } from 'lucide-react';

type Section = { id: string; label: string };

/**
 * Aide au défilement :
 *  - barre de progression fixe en haut de l'écran ;
 *  - boutons flottants « section suivante » / « retour en haut » avec anneau de progression ;
 *  - rail de points (grands écrans) pour sauter directement à une section.
 * Les sections sont déclarées dans les pages via data-section="id" data-label="Titre".
 */
export default function ScrollAssist() {
  const { pathname } = useLocation();
  const [progress, setProgress] = useState(0);
  const [sections, setSections] = useState<Section[]>([]);
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
      const marks = Array.from(document.querySelectorAll<HTMLElement>('[data-section]'));
      let current = '';
      for (const el of marks) {
        if (el.getBoundingClientRect().top <= window.innerHeight * 0.35) current = el.dataset.section ?? '';
      }
      setActiveId(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const scan = requestAnimationFrame(() => {
      const found = Array.from(document.querySelectorAll<HTMLElement>('[data-section]')).map((el) => ({
        id: el.dataset.section ?? '',
        label: el.dataset.label ?? '',
      }));
      setSections(found);
      update();
    });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(scan);
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  const atBottom = progress > 0.97;
  const showUp = progress > 0.04 || atBottom;

  const goTo = (id: string) => document.querySelector(`[data-section="${id}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const goNext = () => {
    const marks = Array.from(document.querySelectorAll<HTMLElement>('[data-section]'));
    const next = marks.find((el) => el.getBoundingClientRect().top > 120);
    if (next) next.scrollIntoView({ behavior: 'smooth', block: 'start' });
    else window.scrollBy({ top: window.innerHeight * 0.8, behavior: 'smooth' });
  };

  const goTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const radius = 22;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="go-scroll-assist no-print">
      <div className="fixed top-0 inset-x-0 z-[1100] h-[3px] bg-transparent pointer-events-none" aria-hidden="true">
        <div
          className="h-full origin-left"
          style={{ transform: `scaleX(${progress})`, background: 'linear-gradient(90deg, var(--go-green-500), var(--go-gold))' }}
        />
      </div>

      {sections.length >= 3 && (
        <nav aria-label="Sections de la page" className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-[900] flex-col gap-3">
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => goTo(s.id)}
              aria-label={`Aller à : ${s.label}`}
              aria-current={activeId === s.id ? 'true' : undefined}
              className="group relative flex items-center justify-end h-5"
            >
              <span className="absolute right-6 whitespace-nowrap rounded-md bg-[var(--go-ink)] text-white text-xs px-2.5 py-1 opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 transition pointer-events-none">
                {s.label}
              </span>
              <span
                className={`block rounded-full transition-all ${activeId === s.id ? 'w-3.5 h-3.5 bg-[var(--go-green-600)] ring-4 ring-[var(--go-green-100)]' : 'w-2.5 h-2.5 bg-[#b9c9be] group-hover:bg-[var(--go-green-500)]'}`}
              />
            </button>
          ))}
        </nav>
      )}

      <div className="fixed right-4 sm:right-6 bottom-[88px] lg:bottom-6 z-[950] flex flex-col items-center gap-3">
        {showUp && (
          <button
            onClick={goTop}
            aria-label="Retour en haut de la page"
            className="w-11 h-11 rounded-full bg-white text-[var(--go-green-800)] border border-[var(--go-line)] shadow-lg hover:bg-[var(--go-green-50)] flex items-center justify-center touch-manipulation"
          >
            <ChevronUp size={20} />
          </button>
        )}
        {!atBottom && (
          <button
            onClick={goNext}
            aria-label="Descendre à la section suivante"
            className="relative w-[52px] h-[52px] rounded-full bg-[var(--go-green-700)] text-white shadow-xl hover:bg-[var(--go-green-800)] flex items-center justify-center touch-manipulation"
          >
            <svg className="absolute inset-0 -rotate-90" width="52" height="52" viewBox="0 0 52 52" aria-hidden="true">
              <circle cx="26" cy="26" r={radius} fill="none" stroke="rgba(255,255,255,.25)" strokeWidth="3" />
              <circle
                cx="26"
                cy="26"
                r={radius}
                fill="none"
                stroke="var(--go-gold)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={circumference * (1 - progress)}
              />
            </svg>
            <ChevronDown size={22} />
          </button>
        )}
      </div>
    </div>
  );
}
