export type Job = {
  id: string;
  title: string;
  company: string;
  country: string;
  city: string;
  sector: string;
  contract: 'CDI' | 'CDD' | 'Stage' | 'Alternance' | 'Freelance';
  salary?: string;
  postedDaysAgo: number;
  description: string;
  skills: string[];
};

/**
 * Offres d'EXEMPLE (aucune source réelle n'est branchée pour l'instant).
 * Pour brancher de vraies offres, remplacer `jobs` par un appel à la source de données
 * en conservant le type `Job`.
 */
export const jobs: Job[] = [
  { id: 'j1', title: 'Développeur web React', company: 'Atelier Numérique Sahel (exemple)', country: 'Sénégal', city: 'Dakar', sector: 'Informatique', contract: 'CDI', salary: '650 000 – 900 000 FCFA/mois', postedDaysAgo: 2, description: "Rejoignez une équipe produit pour développer des applications web destinées aux PME. Vous participez à la conception, au développement et à la revue de code.", skills: ['React', 'TypeScript', 'API REST', 'Git'] },
  { id: 'j2', title: 'Chargé(e) de communication digitale', company: 'Agence Baobab Media (exemple)', country: "Côte d'Ivoire", city: 'Abidjan', sector: 'Marketing', contract: 'CDD', salary: '350 000 – 450 000 FCFA/mois', postedDaysAgo: 3, description: "Animation des réseaux sociaux, création de contenus, suivi des performances des campagnes pour plusieurs clients.", skills: ['Réseaux sociaux', 'Rédaction', 'Canva', 'Analytics'] },
  { id: 'j3', title: 'Comptable', company: 'Cabinet Horizon Conseil (exemple)', country: 'Cameroun', city: 'Douala', sector: 'Finance', contract: 'CDI', salary: '300 000 – 420 000 FCFA/mois', postedDaysAgo: 5, description: "Tenue de la comptabilité de plusieurs clients PME, déclarations fiscales et sociales, établissement des bilans selon le référentiel OHADA.", skills: ['SYSCOHADA', 'Excel', 'Fiscalité', 'Rigueur'] },
  { id: 'j4', title: 'Responsable des ventes terrain', company: 'Maison Kora Distribution (exemple)', country: 'Mali', city: 'Bamako', sector: 'Commerce', contract: 'CDI', salary: 'Fixe + commissions', postedDaysAgo: 1, description: "Développement du portefeuille de points de vente, négociation, suivi des objectifs mensuels et animation d'une équipe de 4 commerciaux.", skills: ['Négociation', 'Management', 'Prospection', 'Permis B'] },
  { id: 'j5', title: 'Infirmier(ère) diplômé(e) d’État', company: 'Clinique Les Palmiers (exemple)', country: 'Sénégal', city: 'Thiès', sector: 'Santé', contract: 'CDI', postedDaysAgo: 7, description: "Soins infirmiers, suivi des patients hospitalisés, travail en équipe avec les médecins. Roulement jour/nuit.", skills: ['Soins infirmiers', 'Hygiène hospitalière', 'Travail en équipe'] },
  { id: 'j6', title: 'Technicien agronome', company: 'Coopérative Terre Verte (exemple)', country: 'Guinée', city: 'Kindia', sector: 'Agriculture', contract: 'CDD', salary: '280 000 – 360 000 FCFA/mois', postedDaysAgo: 4, description: "Appui technique aux producteurs, suivi des parcelles, collecte de données de rendement et formation aux bonnes pratiques.", skills: ['Agronomie', 'Collecte de données', 'Pédagogie'] },
  { id: 'j7', title: 'Stagiaire en marketing', company: 'Studio Teranga (exemple)', country: 'Sénégal', city: 'Dakar', sector: 'Marketing', contract: 'Stage', salary: 'Indemnité de stage', postedDaysAgo: 6, description: "Appui à l'équipe marketing : veille concurrentielle, rédaction de contenus, préparation d'événements. Stage de 6 mois.", skills: ['Curiosité', 'Rédaction', 'Pack Office'] },
  { id: 'j8', title: 'Professeur de mathématiques (lycée)', company: 'Groupe scolaire Excellence (exemple)', country: "Côte d'Ivoire", city: 'Yamoussoukro', sector: 'Enseignement', contract: 'CDI', salary: '250 000 – 350 000 FCFA/mois', postedDaysAgo: 9, description: "Enseignement des mathématiques en classes de seconde à terminale, préparation aux examens nationaux.", skills: ['Pédagogie', 'Mathématiques', 'Évaluation'] },
  { id: 'j9', title: 'Assistant(e) juridique', company: 'Étude Maître Diarra (exemple)', country: 'Mali', city: 'Bamako', sector: 'Droit', contract: 'CDD', postedDaysAgo: 8, description: "Rédaction d'actes, suivi de dossiers, veille juridique OHADA et accueil des clients.", skills: ['Droit des affaires', 'Rédaction', 'Discrétion'] },
  { id: 'j10', title: 'Data analyst junior', company: 'Fintech Mansa (exemple)', country: 'Cameroun', city: 'Yaoundé', sector: 'Informatique', contract: 'CDI', salary: '450 000 – 600 000 FCFA/mois', postedDaysAgo: 2, description: "Construction de tableaux de bord, analyse des parcours clients et production de rapports pour la direction.", skills: ['SQL', 'Excel', 'Power BI', 'Statistiques'] },
  { id: 'j11', title: 'Graphiste freelance', company: 'Collectif Kalam (exemple)', country: 'Guinée', city: 'Conakry', sector: 'Marketing', contract: 'Freelance', salary: 'À la mission', postedDaysAgo: 10, description: "Création d'identités visuelles, supports imprimés et visuels pour réseaux sociaux. Missions ponctuelles, possibilité de télétravail.", skills: ['Illustrator', 'Photoshop', 'Identité visuelle'] },
  { id: 'j12', title: 'Gestionnaire de stock', company: 'Entrepôts Lagune (exemple)', country: "Côte d'Ivoire", city: 'Abidjan', sector: 'Commerce', contract: 'CDI', salary: '280 000 – 380 000 FCFA/mois', postedDaysAgo: 3, description: "Réception, rangement et inventaire des marchandises, suivi des niveaux de stock et des commandes fournisseurs.", skills: ['Gestion de stock', 'Excel', 'Organisation'] },
];

export const contractTypes: Job['contract'][] = ['CDI', 'CDD', 'Stage', 'Alternance', 'Freelance'];
