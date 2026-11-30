export type DimensionKey = 'vision' | 'marche' | 'financement' | 'competences' | 'strategie' | 'viabilite';

export type Question = { id: number; text: string; dimension: DimensionKey };

export type Level = 'faible' | 'moyen' | 'solide';

export type Recommendation = {
  diagnostic: string;
  actions: string[];
  tool?: { label: string; to: string };
};

export type Dimension = {
  key: DimensionKey;
  label: string;
  short: string;
  recommendations: Record<Level, Recommendation>;
};

/** 24 questions, 6 dimensions (reprises du test « Maturité de Projet » GolléO). */
export const questions: Question[] = [
  { id: 1, text: "J'ai une description claire, précise et convaincante de mon projet ou de mon activité", dimension: 'vision' },
  { id: 2, text: 'Je connais la valeur ajoutée unique et distinctive que mon projet apporte au marché', dimension: 'vision' },
  { id: 3, text: "J'ai défini des objectifs précis à court, moyen et long terme pour mon projet", dimension: 'vision' },
  { id: 4, text: 'Ma vision entrepreneuriale est partagée et comprise par mon entourage proche', dimension: 'vision' },

  { id: 5, text: "J'ai identifié précisément ma cible de clients et leurs besoins réels", dimension: 'marche' },
  { id: 6, text: "J'ai réalisé une étude ou une analyse du marché sur lequel je veux me positionner", dimension: 'marche' },
  { id: 7, text: "Je connais mes principaux concurrents et sais comment m'en différencier clairement", dimension: 'marche' },
  { id: 8, text: "J'ai validé mon concept auprès de potentiels clients ou utilisateurs réels", dimension: 'marche' },

  { id: 9, text: "J'ai estimé de façon réaliste le budget nécessaire pour lancer mon activité", dimension: 'financement' },
  { id: 10, text: "J'ai identifié des sources de financement adaptées à mon projet", dimension: 'financement' },
  { id: 11, text: "Je dispose d'un apport personnel, de partenaires ou d'investisseurs potentiels", dimension: 'financement' },
  { id: 12, text: "J'ai construit ou ébauché un business model économiquement cohérent", dimension: 'financement' },

  { id: 13, text: 'Je maîtrise les compétences clés requises pour exercer mon activité efficacement', dimension: 'competences' },
  { id: 14, text: "J'ai identifié les compétences qui me manquent et des moyens concrets pour les acquérir", dimension: 'competences' },
  { id: 15, text: 'Mon réseau professionnel peut activement m\'aider à développer mon projet', dimension: 'competences' },
  { id: 16, text: "J'ai déjà expérimenté ou testé concrètement certains aspects de mon activité", dimension: 'competences' },

  { id: 17, text: "J'ai un plan d'action structuré avec des étapes concrètes et des échéances", dimension: 'strategie' },
  { id: 18, text: "J'ai réfléchi à ma stratégie commerciale, marketing et de communication", dimension: 'strategie' },
  { id: 19, text: "J'ai identifié les partenaires, fournisseurs ou collaborateurs clés nécessaires", dimension: 'strategie' },
  { id: 20, text: "J'ai réfléchi à la structure juridique, administrative et organisationnelle adaptée", dimension: 'strategie' },

  { id: 21, text: "J'ai réalisé une estimation de mes revenus et charges sur les 12 à 24 premiers mois", dimension: 'viabilite' },
  { id: 22, text: 'Mon projet peut atteindre la rentabilité dans un délai raisonnable et planifié', dimension: 'viabilite' },
  { id: 23, text: "J'ai évalué les principaux risques de mon projet et prévu des plans de contingence", dimension: 'viabilite' },
  { id: 24, text: 'Mon activité peut rester viable même dans des conditions économiques difficiles', dimension: 'viabilite' },
];

export const scale = [
  { value: 1, label: 'Pas du tout' },
  { value: 2, label: 'Plutôt non' },
  { value: 3, label: 'Moyennement' },
  { value: 4, label: 'Plutôt oui' },
  { value: 5, label: 'Tout à fait' },
];

const bp = { label: 'Générer mon business plan', to: '/creation-entreprise/business-plan' };

export const dimensions: Dimension[] = [
  {
    key: 'vision',
    label: 'Vision & Concept',
    short: 'Clarté du projet, valeur ajoutée, objectifs',
    recommendations: {
      faible: {
        diagnostic: "Votre projet existe encore surtout dans votre tête : il manque une formulation claire qu'un tiers comprendrait en 30 secondes.",
        actions: [
          "Rédigez un pitch en 3 phrases : le problème, votre solution, pour qui. Testez-le auprès de 5 personnes extérieures à votre cercle.",
          'Formulez votre proposition de valeur : « Contrairement à…, nous permettons à… de… grâce à… ».',
          'Fixez 3 objectifs chiffrés à 3 mois, 12 mois et 36 mois.',
        ],
        tool: bp,
      },
      moyen: {
        diagnostic: 'Le concept est compréhensible mais sa différenciation et ses objectifs gagneraient à être plus précis et partagés.',
        actions: [
          'Transformez vos objectifs en indicateurs mesurables (chiffre d\'affaires, clients, date).',
          'Présentez votre projet à votre entourage proche et notez les questions qui reviennent : elles révèlent les zones floues.',
          'Résumez le projet sur une page (modèle « une page » du business plan).',
        ],
        tool: bp,
      },
      solide: {
        diagnostic: 'Votre vision est claire, différenciante et portée par des objectifs concrets.',
        actions: [
          'Formalisez la vision dans un document de référence pour aligner futurs associés et partenaires.',
          'Révisez vos objectifs chaque trimestre à partir des résultats réels.',
          "Préparez une version courte (pitch de 2 minutes) pour les financeurs et partenaires.",
        ],
      },
    },
  },
  {
    key: 'marche',
    label: 'Marché & Clients',
    short: 'Cible, concurrence, validation du concept',
    recommendations: {
      faible: {
        diagnostic: "Le marché reste largement supposé. Le risque principal est de construire une offre que personne n'a demandée.",
        actions: [
          'Menez 10 entretiens courts avec des clients potentiels : quel problème, comment le résolvent-ils aujourd\'hui, combien paient-ils ?',
          'Listez 5 concurrents directs ou substituts (y compris informels) avec prix, forces et faiblesses.',
          "Définissez un client type précis (âge, lieu, budget, besoin) plutôt qu'une cible « tout le monde ».",
        ],
      },
      moyen: {
        diagnostic: 'Vous connaissez votre marché, mais la validation par de vrais clients reste partielle.',
        actions: [
          'Lancez un test à petite échelle : pré-commande, liste d\'attente ou prototype vendu à 3 à 5 clients.',
          'Quantifiez votre marché accessible (nombre de clients atteignables × panier moyen).',
          'Formalisez votre différenciation en 3 arguments mesurables face à vos concurrents.',
        ],
        tool: bp,
      },
      solide: {
        diagnostic: 'Votre cible et votre positionnement sont bien établis et appuyés par des retours terrain.',
        actions: [
          'Transformez les retours clients en preuves : témoignages, chiffres de tests, lettres d\'intention.',
          "Surveillez l'arrivée de nouveaux concurrents et ajustez votre positionnement.",
          'Identifiez un deuxième segment de clientèle à tester une fois le premier consolidé.',
        ],
      },
    },
  },
  {
    key: 'financement',
    label: 'Financement',
    short: 'Budget, sources de financement, business model',
    recommendations: {
      faible: {
        diagnostic: "Le besoin de financement n'est pas chiffré : c'est la cause la plus fréquente d'arrêt d'un projet dans ses premiers mois.",
        actions: [
          "Établissez la liste complète des dépenses de lancement (équipement, local, juridique, stock, marketing) et ajoutez 15 % de marge.",
          'Calculez les charges fixes mensuelles pour tenir 6 mois sans recette.',
          'Répertoriez 3 sources possibles : apport personnel, microfinance / banque, programmes d\'appui à l\'entrepreneuriat, prêts d\'honneur, tontines ou proches.',
        ],
        tool: bp,
      },
      moyen: {
        diagnostic: "Le budget est esquissé mais la cohérence entre coûts, prix et sources de financement reste à consolider.",
        actions: [
          'Alignez prix de vente, coûts variables et marge pour vérifier que chaque vente est rentable.',
          'Préparez un dossier de financement : business plan, prévisions sur 3 ans, besoin et usage des fonds.',
          'Sécurisez au moins une source de financement avant de dépenser.',
        ],
        tool: bp,
      },
      solide: {
        diagnostic: 'Votre besoin de financement est chiffré et vos sources sont identifiées.',
        actions: [
          'Constituez une réserve de trésorerie couvrant 3 mois de charges fixes.',
          "Négociez les conditions (durée, différé, taux) avec plusieurs financeurs avant de vous engager.",
          'Suivez mensuellement trésorerie réelle et prévisionnelle.',
        ],
      },
    },
  },
  {
    key: 'competences',
    label: 'Compétences',
    short: 'Savoir-faire, lacunes, réseau, expérimentation',
    recommendations: {
      faible: {
        diagnostic: "Il existe un écart significatif entre les compétences requises et celles dont vous disposez aujourd'hui.",
        actions: [
          "Listez les 5 compétences critiques de votre activité et notez-vous de 1 à 5 pour chacune.",
          "Comblez les écarts les plus importants : formation courte, mentor, stage dans une structure comparable, ou associé complémentaire.",
          "Testez votre activité en mode « mini-projet » avant de vous lancer à plein temps.",
        ],
      },
      moyen: {
        diagnostic: 'Vos compétences de base sont là ; quelques lacunes (gestion, vente, outils) méritent un plan précis.',
        actions: [
          'Rejoignez un réseau d\'entrepreneurs ou une structure d\'accompagnement de votre secteur.',
          'Identifiez un mentor ayant déjà lancé une activité similaire et sollicitez un échange mensuel.',
          'Déléguez ou externalisez les tâches où vous êtes le moins à l\'aise (comptabilité, juridique).',
        ],
      },
      solide: {
        diagnostic: 'Vous maîtrisez les compétences clés et disposez d\'un réseau mobilisable.',
        actions: [
          'Documentez vos méthodes pour pouvoir recruter ou former plus tard.',
          'Cartographiez votre réseau : clients, prescripteurs, financeurs, experts.',
          "Planifiez votre montée en compétences sur la gestion d'équipe et le pilotage financier.",
        ],
      },
    },
  },
  {
    key: 'strategie',
    label: 'Stratégie',
    short: 'Plan d\'action, marketing, partenaires, structure juridique',
    recommendations: {
      faible: {
        diagnostic: "Il manque un plan d'action structuré : sans étapes datées, le projet risque de rester à l'état d'intention.",
        actions: [
          'Découpez le lancement en 10 étapes maximum avec responsable et date pour chacune.',
          "Choisissez 2 canaux d'acquisition prioritaires (bouche-à-oreille, réseaux sociaux, WhatsApp Business, partenariats, marchés) et ignorez le reste au départ.",
          'Renseignez-vous sur la forme juridique adaptée à votre pays (entreprise individuelle, SARL, SAS) et les démarches d\'immatriculation.',
        ],
        tool: bp,
      },
      moyen: {
        diagnostic: 'Une stratégie existe, mais certains volets (partenaires, juridique, communication) sont encore incomplets.',
        actions: [
          'Identifiez 3 partenaires ou fournisseurs clés et obtenez des devis ou accords de principe.',
          "Construisez un calendrier commercial sur 6 mois (actions, budget, objectif par canal).",
          'Faites valider votre choix de statut juridique et fiscal par un expert ou un centre de formalités.',
        ],
        tool: bp,
      },
      solide: {
        diagnostic: 'Votre stratégie est structurée : plan d\'action, canaux, partenaires et cadre juridique sont définis.',
        actions: [
          'Mettez en place un tableau de bord avec 5 indicateurs de pilotage mensuels.',
          'Anticipez la phase de croissance : recrutement, capacité de production, deuxième zone géographique.',
          'Protégez votre activité : contrats types, conditions générales, marque.',
        ],
      },
    },
  },
  {
    key: 'viabilite',
    label: 'Viabilité',
    short: 'Rentabilité, risques, résilience',
    recommendations: {
      faible: {
        diagnostic: "La viabilité économique n'est pas démontrée : aucun chiffrage ne prouve que le projet peut s'autofinancer.",
        actions: [
          'Calculez votre seuil de rentabilité : charges fixes ÷ taux de marge par vente.',
          'Construisez des prévisions de revenus et charges mois par mois sur 12 mois, avec un scénario pessimiste.',
          "Listez les 5 plus gros risques (client, fournisseur, réglementation, trésorerie, personne clé) et une parade pour chacun.",
        ],
        tool: bp,
      },
      moyen: {
        diagnostic: 'Les grandes lignes de rentabilité sont posées, mais la résistance aux imprévus reste à démontrer.',
        actions: [
          'Testez trois scénarios (prudent, réaliste, ambitieux) et vérifiez que le prudent ne met pas l\'activité en danger.',
          'Préparez un plan B pour vos 2 risques principaux (ex. second fournisseur, activité complémentaire).',
          'Définissez un seuil d\'alerte de trésorerie qui déclenche des mesures correctives.',
        ],
        tool: bp,
      },
      solide: {
        diagnostic: 'Votre modèle est rentable sur le papier et résiste à un scénario difficile.',
        actions: [
          'Comparez chaque trimestre le réel au prévisionnel et corrigez les hypothèses.',
          'Diversifiez vos sources de revenus pour limiter la dépendance à un client ou un produit.',
          'Préparez un dossier chiffré pour solliciter un financement de croissance.',
        ],
      },
    },
  },
];

export type Answers = Record<number, number>;

export type DimensionScore = { key: DimensionKey; label: string; score: number; level: Level };

export type Result = {
  global: number;
  verdict: string;
  verdictText: string;
  dimensions: DimensionScore[];
  /** Dimensions triées de la plus faible à la plus forte */
  priorities: DimensionScore[];
};

export function levelFor(score: number): Level {
  if (score >= 75) return 'solide';
  if (score >= 50) return 'moyen';
  return 'faible';
}

export function computeResult(answers: Answers): Result {
  const dims: DimensionScore[] = dimensions.map((d) => {
    const qs = questions.filter((q) => q.dimension === d.key);
    const sum = qs.reduce((acc, q) => acc + (answers[q.id] ?? 1), 0);
    const min = qs.length;
    const max = qs.length * 5;
    const score = Math.round(((sum - min) / (max - min)) * 100);
    return { key: d.key, label: d.label, score, level: levelFor(score) };
  });
  const global = Math.round(dims.reduce((acc, d) => acc + d.score, 0) / dims.length);
  let verdict = 'Idée à structurer';
  let verdictText = 'Votre projet en est à ses premiers pas. Priorité : clarifier le concept et valider le besoin avant tout investissement.';
  if (global >= 80) {
    verdict = 'Prêt au lancement';
    verdictText = 'Votre projet est solide sur toutes les dimensions. Passez à l\'exécution et pilotez par les chiffres.';
  } else if (global >= 60) {
    verdict = 'Projet avancé';
    verdictText = 'Les bases sont posées. Quelques points de vigilance à traiter avant de vous engager financièrement.';
  } else if (global >= 40) {
    verdict = 'Projet en construction';
    verdictText = 'Le projet prend forme mais plusieurs fondations restent fragiles. Un plan de consolidation s\'impose.';
  }
  return { global, verdict, verdictText, dimensions: dims, priorities: [...dims].sort((a, b) => a.score - b.score) };
}

export function getDimension(key: DimensionKey): Dimension {
  return dimensions.find((d) => d.key === key) as Dimension;
}

export const quarters = [
  { id: 'T1', label: 'Mois 1 – 3', title: 'Sécuriser les fondations' },
  { id: 'T2', label: 'Mois 4 – 6', title: 'Valider et tester' },
  { id: 'T3', label: 'Mois 7 – 9', title: 'Structurer et lancer' },
  { id: 'T4', label: 'Mois 10 – 12', title: 'Piloter et consolider' },
];

export function buildRoadmap(result: Result) {
  return quarters.map((q, i) => {
    const target = result.priorities[i];
    const rec = getDimension(target.key).recommendations[target.level];
    return { ...q, focus: target.label, score: target.score, actions: rec.actions.slice(0, 2) };
  });
}
