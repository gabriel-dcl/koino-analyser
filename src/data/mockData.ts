import { Candidate } from '@/types';

const firstNames = ['Thomas', 'Marie', 'Alexandre', 'Sophie', 'Nicolas', 'Julie', 'Pierre', 'Camille', 'Antoine', 'Léa', 'Maxime', 'Emma', 'Lucas', 'Chloé', 'Hugo', 'Manon', 'Théo', 'Sarah', 'Louis', 'Clara'];
const lastNames = ['Martin', 'Bernard', 'Dubois', 'Thomas', 'Robert', 'Richard', 'Petit', 'Durand', 'Leroy', 'Moreau', 'Simon', 'Laurent', 'Lefebvre', 'Michel', 'Garcia', 'David', 'Bertrand', 'Roux', 'Vincent', 'Fournier'];
const titles = ['Senior Data Engineer', 'Lead Data Engineer', 'Data Engineer', 'Staff Data Engineer', 'Principal Data Engineer'];
const skillSets = [['Python', 'Spark', 'AWS', 'Airflow'], ['Python', 'SQL', 'GCP', 'dbt'], ['Scala', 'Spark', 'Kafka', 'AWS'], ['Python', 'Snowflake', 'Azure', 'Terraform'], ['Python', 'Databricks', 'AWS', 'Docker']];
const availabilities = ['Immédiate', '2 semaines', '1 mois', '2 mois'];

export function generateCandidates(count: number = 20): Candidate[] {
  const candidates: Candidate[] = [];
  for (let i = 0; i < count; i++) {
    candidates.push({
      id: `candidate-${i + 1}`,
      firstName: firstNames[i % firstNames.length],
      lastName: lastNames[i % lastNames.length],
      title: titles[i % titles.length],
      cvScore: Math.floor(Math.random() * 20) + 75,
      skills: skillSets[i % skillSets.length],
      availability: availabilities[Math.floor(Math.random() * availabilities.length)],
      tjm: Math.floor(Math.random() * 200) + 500,
      source: i % 3 === 0 ? 'linkedin' : 'community',
    });
  }
  return candidates.sort((a, b) => b.cvScore - a.cvScore);
}

export function getInterviewedCandidates(candidates: Candidate[]): Candidate[] {
  const detailedData = [
    {
      interviewDate: '15/01/2025', interviewDuration: 45, techScore: 92, communicationScore: 88, problemSolvingScore: 90, leadershipScore: 85,
      radarData: { python: 9, sql: 8, cloud: 9, dataEngineering: 9, communication: 8, problemSolving: 9 },
      aiInsights: ['Excellente maîtrise des pipelines de données à grande échelle', 'Expérience significative sur des projets similaires chez BNP Paribas', 'Capacité démontrée à mentorer des équipes junior', 'Approche pragmatique et orientée résultats'],
      vigilancePoint: 'Durée courte chez son dernier employeur (8 mois) - à clarifier',
      verbatims: [{ timestamp: '12:34', text: "Sur ce projet, j'ai géré une équipe de 5 data engineers et nous avons réduit le temps de traitement de 70%" }, { timestamp: '23:15', text: "Ma stack préférée c'est Python avec Spark sur AWS, mais je suis flexible sur les technos" }, { timestamp: '34:20', text: "Ce qui me motive c'est de résoudre des problèmes complexes et de voir l'impact business direct" }],
      recommendation: 'highly_recommended' as const, stars: 5,
    },
    {
      interviewDate: '16/01/2025', interviewDuration: 42, techScore: 88, communicationScore: 94, problemSolvingScore: 86, leadershipScore: 82,
      radarData: { python: 8, sql: 9, cloud: 7, dataEngineering: 8, communication: 9, problemSolving: 8 },
      aiInsights: ['Communication exceptionnelle et capacité à vulgariser des concepts techniques', 'Solide expérience en modélisation de données', 'Bonne connaissance du secteur bancaire', 'Profil polyvalent pouvant intervenir sur du DevOps si besoin'],
      vigilancePoint: "Moins d'expérience sur Spark que les autres candidats",
      verbatims: [{ timestamp: '08:45', text: "J'ai toujours privilégié la qualité du code et la maintenabilité sur le long terme" }, { timestamp: '19:30', text: "Chez mon précédent client, j'ai mis en place un data catalog qui a été adopté par toute l'entreprise" }, { timestamp: '31:10', text: 'Je suis très intéressé par la mission Cofidis car le secteur crédit me passionne' }],
      recommendation: 'highly_recommended' as const, stars: 4,
    },
    {
      interviewDate: '17/01/2025', interviewDuration: 38, techScore: 85, communicationScore: 82, problemSolvingScore: 88, leadershipScore: 78,
      radarData: { python: 8, sql: 7, cloud: 8, dataEngineering: 8, communication: 7, problemSolving: 9 },
      aiInsights: ['Excellentes capacités de résolution de problèmes', 'Expérience récente sur un projet de migration cloud réussie', 'Autonome et proactif', "Bonne maîtrise de l'écosystème AWS"],
      vigilancePoint: "Profil plus junior, pourrait nécessiter plus d'accompagnement initial",
      verbatims: [{ timestamp: '05:20', text: "J'aime comprendre le problème business avant de me lancer dans le code" }, { timestamp: '22:40', text: 'Mon dernier projet était une migration complète de on-premise vers AWS en 6 mois' }, { timestamp: '35:55', text: 'Je suis disponible immédiatement et très motivé par cette opportunité' }],
      recommendation: 'recommended' as const, stars: 4,
    },
  ];
  return candidates.slice(0, 3).map((candidate, index) => ({ ...candidate, ...detailedData[index] }));
}

export const linkedInResponses = [
  { name: 'Thomas M.', delay: 2000 }, { name: 'Sophie L.', delay: 3500 }, { name: 'Nicolas D.', delay: 4800 },
  { name: 'Marie B.', delay: 6200 }, { name: 'Alexandre P.', delay: 7500 }, { name: 'Julie R.', delay: 9000 },
];

export const communityArrivals = [
  { name: 'Pierre D.', score: 87, delay: 1500 }, { name: 'Camille L.', score: 92, delay: 2800 },
  { name: 'Antoine M.', score: 78, delay: 3900 }, { name: 'Léa S.', score: 85, delay: 5100 },
  { name: 'Maxime T.', score: 91, delay: 6300 }, { name: 'Emma B.', score: 80, delay: 7400 },
  { name: 'Hugo V.', score: 88, delay: 8500 }, { name: 'Manon F.', score: 83, delay: 9600 },
  { name: 'Lucas G.', score: 89, delay: 10700 }, { name: 'Chloé R.', score: 94, delay: 11800 },
  { name: 'Théo N.', score: 76, delay: 12900 }, { name: 'Sarah M.', score: 86, delay: 14000 },
];
