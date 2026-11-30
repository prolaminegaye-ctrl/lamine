export type PlanInput = {
  name: string;
  sector: string;
  country: string;
  city: string;
  legalForm: string;
  description: string;
  problem: string;
  solution: string;
  target: string;
  marketSize: number;
  competitors: string;
  advantage: string;
  price: number;
  clientsPerMonth: number;
  growth: number;
  channels: string[];
  investment: number;
  ownFunds: number;
  fixedMonthly: number;
  variablePct: number;
};

export const emptyPlan: PlanInput = {
  name: '',
  sector: '',
  country: '',
  city: '',
  legalForm: '',
  description: '',
  problem: '',
  solution: '',
  target: '',
  marketSize: 0,
  competitors: '',
  advantage: '',
  price: 0,
  clientsPerMonth: 0,
  growth: 20,
  channels: [],
  investment: 0,
  ownFunds: 0,
  fixedMonthly: 0,
  variablePct: 40,
};

export const sectors = ['Commerce & distribution', 'Agriculture & agroalimentaire', 'Numérique & services IT', 'Restauration & hôtellerie', 'Mode, beauté & artisanat', 'Éducation & formation', 'Santé & bien-être', 'Transport & logistique', 'BTP & immobilier', 'Services aux entreprises', 'Énergie & environnement', 'Autre'];
export const legalForms = ['Entreprise individuelle', 'SARL / SARLU', 'SAS / SASU', 'Coopérative / GIE', 'Association', 'Je ne sais pas encore'];
export const channelOptions = ['Bouche-à-oreille', 'Réseaux sociaux', 'WhatsApp Business', 'Partenariats', 'Vente directe / terrain', 'Site web / e-commerce', 'Marchés & événements', 'Publicité locale'];

export type YearRow = { year: string; revenue: number; variable: number; fixed: number; result: number; cumulative: number };

export type Plan = {
  years: YearRow[];
  grossMarginPct: number;
  breakEvenMonthlyRevenue: number | null;
  breakEvenClientsPerMonth: number | null;
  paybackMonths: number | null;
  externalFunding: number;
  marketShareYear1Pct: number | null;
  warnings: string[];
};

export function validate(p: PlanInput): string[] {
  const e: string[] = [];
  if (p.name.trim().length < 2) e.push('Indiquez le nom du projet.');
  if (!p.sector) e.push('Choisissez un secteur.');
  if (p.description.trim().length < 20) e.push('Décrivez votre activité en quelques phrases (20 caractères minimum).');
  if (p.price <= 0) e.push('Le prix moyen par vente doit être supérieur à 0.');
  if (p.clientsPerMonth <= 0) e.push('Le nombre de ventes par mois doit être supérieur à 0.');
  if (p.variablePct < 0 || p.variablePct > 95) e.push('Le coût variable doit être compris entre 0 et 95 % du chiffre d’affaires.');
  if (p.investment < 0 || p.ownFunds < 0 || p.fixedMonthly < 0) e.push('Les montants ne peuvent pas être négatifs.');
  return e;
}

export function compute(p: PlanInput): Plan {
  const g = p.growth / 100;
  const margin = 1 - p.variablePct / 100;
  const years: YearRow[] = [];
  let cumulative = -p.investment;
  let revenue = p.price * p.clientsPerMonth * 12;
  let paybackMonths: number | null = null;

  for (let i = 0; i < 3; i++) {
    if (i > 0) revenue = revenue * (1 + g);
    const variable = revenue * (p.variablePct / 100);
    const fixed = p.fixedMonthly * 12 * Math.pow(1.03, i); // inflation des charges fixes : 3 %/an
    const result = revenue - variable - fixed;
    const before = cumulative;
    cumulative += result;
    if (paybackMonths === null && cumulative >= 0 && result > 0) {
      paybackMonths = Math.round(i * 12 + ((-before) / result) * 12);
      if (before >= 0) paybackMonths = 0;
    }
    years.push({ year: `Année ${i + 1}`, revenue, variable, fixed, result, cumulative });
  }

  const breakEvenMonthlyRevenue = margin > 0 ? p.fixedMonthly / margin : null;
  const breakEvenClientsPerMonth = breakEvenMonthlyRevenue !== null && p.price > 0 ? breakEvenMonthlyRevenue / p.price : null;
  const warnings: string[] = [];
  if (years[0].result < 0) warnings.push("L'année 1 est déficitaire : prévoyez une trésorerie de départ suffisante pour absorber les pertes.");
  if (breakEvenClientsPerMonth !== null && breakEvenClientsPerMonth > p.clientsPerMonth) warnings.push(`Votre objectif de ${p.clientsPerMonth} ventes/mois est inférieur au seuil de rentabilité (${Math.ceil(breakEvenClientsPerMonth)} ventes/mois).`);
  if (p.ownFunds < p.investment * 0.2 && p.investment > 0) warnings.push("Votre apport personnel couvre moins de 20 % de l'investissement : les financeurs demandent généralement un apport significatif.");
  if (p.growth > 60) warnings.push('Une croissance supérieure à 60 %/an est très ambitieuse : justifiez-la par des éléments concrets.');
  if (paybackMonths === null) warnings.push("L'investissement n'est pas récupéré sur 3 ans avec ces hypothèses.");

  return {
    years,
    grossMarginPct: Math.round(margin * 100),
    breakEvenMonthlyRevenue,
    breakEvenClientsPerMonth,
    paybackMonths,
    externalFunding: Math.max(0, p.investment - p.ownFunds),
    marketShareYear1Pct: p.marketSize > 0 ? Math.round(((p.clientsPerMonth * 12) / p.marketSize) * 1000) / 10 : null,
    warnings,
  };
}

export const fcfa = (n: number) => `${Math.round(n).toLocaleString('fr-FR')} FCFA`;

export type Section = { title: string; paragraphs?: string[]; bullets?: string[] };

const orNA = (s: string, fallback = 'À préciser') => (s.trim() ? s.trim() : fallback);

export function buildSections(p: PlanInput, plan: Plan): Section[] {
  const place = [p.city, p.country].filter(Boolean).join(', ') || 'zone à préciser';
  const y1 = plan.years[0];
  const y3 = plan.years[2];
  return [
    {
      title: 'Résumé exécutif',
      paragraphs: [
        `${p.name} est un projet du secteur « ${p.sector} » basé à ${place}, envisagé sous la forme : ${p.legalForm || 'à définir'}. ${p.description.trim()}`,
        `Objectif commercial : ${p.clientsPerMonth.toLocaleString('fr-FR')} ventes par mois à un prix moyen de ${fcfa(p.price)}, soit un chiffre d'affaires de ${fcfa(y1.revenue)} en année 1 et ${fcfa(y3.revenue)} en année 3. Résultat prévisionnel année 3 : ${fcfa(y3.result)}.`,
        `Besoin de financement : investissement initial de ${fcfa(p.investment)}, dont ${fcfa(p.ownFunds)} d'apport personnel et ${fcfa(plan.externalFunding)} à financer.`,
      ],
    },
    {
      title: 'Problème et solution',
      bullets: [`Problème adressé : ${orNA(p.problem)}`, `Solution proposée : ${orNA(p.solution)}`, `Avantage concurrentiel : ${orNA(p.advantage)}`],
    },
    {
      title: 'Analyse du marché',
      bullets: [
        `Clientèle cible : ${orNA(p.target)}`,
        p.marketSize > 0 ? `Marché accessible estimé : ${p.marketSize.toLocaleString('fr-FR')} clients potentiels par an ; part visée en année 1 : ${plan.marketShareYear1Pct} %.` : 'Taille du marché accessible : à estimer (nombre de clients atteignables × fréquence d’achat).',
        `Concurrence identifiée : ${orNA(p.competitors)}`,
      ],
    },
    {
      title: 'Stratégie commerciale et marketing',
      paragraphs: [p.channels.length ? `Canaux d'acquisition prioritaires : ${p.channels.join(', ')}.` : "Canaux d'acquisition : à définir (limitez-vous à deux canaux au démarrage)."],
      bullets: ['Mois 1–3 : lancement auprès du réseau proche, collecte des premiers avis clients.', 'Mois 4–6 : activation des canaux prioritaires, suivi du coût d’acquisition par canal.', 'Mois 7–12 : fidélisation, offres de recommandation, élargissement progressif de la zone.'],
    },
    {
      title: 'Organisation et ressources',
      bullets: [`Forme juridique envisagée : ${p.legalForm || 'à définir'}`, `Charges fixes mensuelles : ${fcfa(p.fixedMonthly)} (loyer, salaires, abonnements, assurances, transport…)`, `Coûts variables : ${p.variablePct} % du chiffre d'affaires (marge brute ${plan.grossMarginPct} %)`],
    },
    {
      title: 'Seuil de rentabilité et retour sur investissement',
      bullets: [
        plan.breakEvenMonthlyRevenue !== null ? `Seuil de rentabilité : ${fcfa(plan.breakEvenMonthlyRevenue)} de chiffre d'affaires par mois, soit environ ${Math.ceil(plan.breakEvenClientsPerMonth ?? 0).toLocaleString('fr-FR')} ventes par mois.` : 'Seuil de rentabilité non calculable (marge nulle).',
        plan.paybackMonths !== null ? `Investissement récupéré en ${plan.paybackMonths} mois environ.` : "Investissement non récupéré sur 3 ans avec ces hypothèses.",
      ],
    },
    {
      title: 'Risques et points de vigilance',
      bullets: plan.warnings.length ? plan.warnings : ['Aucun point d’alerte majeur détecté par le calcul ; validez néanmoins vos hypothèses auprès de clients réels.'],
    },
  ];
}

export function toMarkdown(p: PlanInput, plan: Plan): string {
  const lines: string[] = [`# Business plan — ${p.name}`, ''];
  for (const s of buildSections(p, plan)) {
    lines.push(`## ${s.title}`, '');
    s.paragraphs?.forEach((t) => lines.push(t, ''));
    s.bullets?.forEach((t) => lines.push(`- ${t}`));
    if (s.bullets) lines.push('');
  }
  lines.push('## Prévisions financières sur 3 ans', '', '| | Chiffre d\'affaires | Coûts variables | Charges fixes | Résultat | Trésorerie cumulée |', '|---|---|---|---|---|---|');
  plan.years.forEach((y) => lines.push(`| ${y.year} | ${fcfa(y.revenue)} | ${fcfa(y.variable)} | ${fcfa(y.fixed)} | ${fcfa(y.result)} | ${fcfa(y.cumulative)} |`));
  lines.push('', '_Hypothèses : chiffre d\'affaires de l\'année 1 constant sur l\'année, croissance annuelle appliquée ensuite, charges fixes +3 %/an, hors impôts, amortissements et frais financiers. Document généré automatiquement : à valider avec un conseiller._');
  return lines.join('\n');
}
