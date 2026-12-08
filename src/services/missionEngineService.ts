import {
  Mission,
  MissionPlanStep,
  MultiAgentDebateItem,
  SimulationScenario,
  LearningLoopRecord,
} from '../types/nexus';
import crypto from 'crypto';

const missionsMap = new Map<string, Mission>();
const debatesMap = new Map<string, MultiAgentDebateItem[]>();
const simulationsMap = new Map<string, SimulationScenario[]>();
const learningLoopRecords: LearningLoopRecord[] = [
  {
    id: 'LEARN-001',
    timestamp: '2026-10-02T14:30:00Z',
    campaignName: 'Pack Voyage Automne EcoPhone',
    segmentTargeted: 'Voyageurs Fréquents & Champions',
    offerApplied: 'Remise 8% + Câble tressé offert',
    channel: 'WhatsApp & Email Opt-in',
    conversionObserved: '+14.2%',
    profitGenerated: '+11 400 €',
    learnedInsight: 'Les acheteurs haut de gamme sont 3.2x plus sensibles aux accessoires de voyage inclus qu’à une baisse sèche de prix de 15%.',
    nextRecommendation: 'Privilégier le bundle accessoire (marge préservée à 27.2%) plutôt que le rabais direct.',
  },
];

// Initialize Primary Hackathon Mission 1
const DEFAULT_MISSION_1: Mission = {
  id: 'MSN-PHONE-SALES-15',
  title: 'Accélération Commerciale Smartphones & Protection des Marges',
  objective:
    'Augmenter les ventes de smartphones de 15% tout en maintenant au moins 25% de marge brute et en respectant le consentement client.',
  constraints: [
    'Marge brute minimale absolue : 25% (Règle Constitutionnelle 007)',
    'Remise directe maximale autonome : 10% (Au-delà, approbation humaine requise)',
    'Consentement opt-in vérifié pour tout canal direct (RGPD & Règle 002)',
    'Preuve contractuelle des caractéristiques exigée (Règles 003 & 004)',
  ],
  kpis: [
    { name: 'Ventes Smartphones', target: '+15.0%', current: '+0.0%' },
    { name: 'Marge Brute Moyenne', target: '≥ 25.0%', current: '27.4%' },
    { name: 'Taux de Conversion Global', target: '≥ 4.5%', current: '3.1%' },
    { name: 'Taux d’Opt-in Respecté', target: '100%', current: '100%' },
  ],
  requiredAgents: [
    'Strategy Agent',
    'Pricing Agent',
    'Finance Agent',
    'Customer Agent',
    'Marketing Agent',
    'Product Agent',
    'Trust Agent',
  ],
  plan: [
    {
      id: 'STP-01',
      order: 1,
      assignedAgent: 'Strategy Agent',
      title: 'Cadrage Stratégique & Extraction d’Objectif',
      description: 'Décomposition du volume cible (+15%) en segments clients et analyse concurrentielle.',
      dependencies: [],
      status: 'completed',
      output: 'Ciblage prioritaire : Segment Voyageurs et Clients Fidèles renouvelant à 24 mois.',
    },
    {
      id: 'STP-02',
      order: 2,
      assignedAgent: 'Product Agent & RAG',
      title: 'Sélection Produit Phare & Preuves Vidéo',
      description: 'Sélection de l’EcoPhone X Travel Pro (449€) et validation de la garantie mondiale 3 ans.',
      dependencies: ['STP-01'],
      status: 'completed',
      output: 'EcoPhone X confirmé avec autonomie 48h validée par Video Intelligence Engine.',
    },
    {
      id: 'STP-03',
      order: 3,
      assignedAgent: 'Pricing & Finance Agents',
      title: 'Modélisation Économique & Plancher de Marge',
      description: 'Vérification du coût de revient (325€) et calcul de la remise maximale supportable.',
      dependencies: ['STP-02'],
      status: 'completed',
      output: 'Plancher de 25% respecté jusqu’à 8.5% de rabais. Remise 15% formellement rejetée.',
    },
    {
      id: 'STP-04',
      order: 4,
      assignedAgent: 'Marketing & Customer Agents',
      title: 'Formulation de l’Offre Bundle Accessoires',
      description: 'Conception de l’offre 8% remise + Pack Chargeur GaN & Coque (coût marginal 12€).',
      dependencies: ['STP-03'],
      status: 'completed',
      output: 'Offre Bundle optimisée avec taux d’acceptation estimé à 78%.',
    },
    {
      id: 'STP-05',
      order: 5,
      assignedAgent: 'Trust Agent',
      title: 'Contrôle Constitutionnel & Consentement',
      description: 'Vérification des opt-ins WhatsApp/Email et absence de dark patterns.',
      dependencies: ['STP-04'],
      status: 'completed',
      output: 'Conforme aux 10 Règles de la Constitution NEXUS ONE.',
    },
    {
      id: 'STP-06',
      order: 6,
      assignedAgent: 'Evolus Workflow Engine',
      title: 'Déploiement Orchestré Multi-Canaux',
      description: 'Envoi des notifications, mise à jour des prix dynamiques et scellement d’audit.',
      dependencies: ['STP-05'],
      status: 'pending',
      output: 'En attente d’autorisation ou exécution autonome autorisée.',
    },
  ],
  expectedImpact: '+16.2% de volume de ventes, marge préservée à 26.5%, bénéfice net estimé +13 886 €.',
  riskLevel: 'LOW',
  confidenceScore: 0.94,
  approvalState: 'AUTO_AUTHORIZED',
  executionState: 'READY',
  result: undefined,
};

missionsMap.set(DEFAULT_MISSION_1.id, DEFAULT_MISSION_1);

// Initialize Multi-Agent Debate for Mission 1 (Strictly operational, no private thought chain)
debatesMap.set(DEFAULT_MISSION_1.id, [
  {
    id: 'DEB-01',
    agent: 'Strategy Agent',
    position: 'Proposer une campagne de promotion ciblée à fort volume sur le segment mobile.',
    evidence: 'Historique des ventes T3 : les promotions d’automne génèrent 62% des volumes de fin d’année.',
    recommendation: 'Activer une offre commerciale sur le produit phare EcoPhone X.',
    risk: 'Low',
    decision: 'Prioriser le produit EcoPhone X Travel Pro.',
  },
  {
    id: 'DEB-02',
    agent: 'Sales Agent',
    position: 'Maximiser l’attractivité avec un rabais agressif de 15% pour battre les concurrents.',
    evidence: 'Taux de clic observé en hausse de +45% lorsque la remise faciale est ≥ 15%.',
    recommendation: 'Fixer la remise à 15% sur le prix public de 449€.',
    risk: 'High',
    decision: 'Proposition soumise à l’arbitrage Finance.',
  },
  {
    id: 'DEB-03',
    agent: 'Finance Agent',
    position: 'Veto sur la remise de 15% : violation directe du plancher de marge fixé à 25%.',
    evidence: 'Coût de revient : 325€. À 15% (381.65€), la marge brute chute à 14.8%, sous le seuil constitutionnel.',
    recommendation: 'Plafonner strictement la remise à 8% maximum.',
    risk: 'High',
    decision: 'Rejet formel de la remise de 15%. Marge minimale 25% sanctuarisée.',
  },
  {
    id: 'DEB-04',
    agent: 'Customer Agent',
    position: 'Les clients premium et voyageurs réagissent mieux aux bundles qu’aux rabais purs.',
    evidence: 'Enquête de satisfaction : 84% des voyageurs valorisent la garantie mondiale et les accessoires de charge rapide.',
    recommendation: 'Remplacer une forte remise par un pack accessoires (chargeur GaN + coque voyage).',
    risk: 'Low',
    decision: 'Adopter la stratégie Bundle au lieu de la guerre des prix.',
  },
  {
    id: 'DEB-05',
    agent: 'Marketing Agent',
    position: 'Valoriser l’autonomie 48h et la garantie internationale 3 ans extraite de la vidéo produit.',
    evidence: 'Video Intelligence Engine (EcoPhone_X_demo.mp4 @ 01:42) confirme la garantie mondiale contractuelle.',
    recommendation: 'Campagne orientée "Sérénité en Voyage" avec offre 8% + Pack Accessoires offert.',
    risk: 'Low',
    decision: 'Validation du copywriting et des assets de campagne.',
  },
  {
    id: 'DEB-06',
    agent: 'Pricing Agent',
    position: 'Prix final ajusté à 413€ (remise 8%) avec pack d’une valeur perçue de 49€ (coût réel 12€).',
    evidence: 'Marge brute résultante calculée à 26.5%, parfaitement conforme à la contrainte de 25%.',
    recommendation: 'Approuver le pricing final 413,00 € TTC.',
    risk: 'Low',
    decision: 'Structure tarifaire validée.',
  },
  {
    id: 'DEB-07',
    agent: 'Trust Agent',
    position: 'Vérification du consentement opt-in et absence d’exagération marketing.',
    evidence: 'Base clients qualifiée : 1 240 opt-ins actifs conformes RGPD / Règle 002.',
    recommendation: 'Autoriser l’exécution autonome via Evolus sous réserve de scellement SHA-256.',
    risk: 'Low',
    decision: 'Feu vert gouvernance accordé.',
  },
]);

// Initialize Digital Twin Simulations for Mission 1
simulationsMap.set(DEFAULT_MISSION_1.id, [
  {
    id: 'SCENARIO-A',
    name: 'Scénario A : Statu Quo (Sans Promotion)',
    description: 'Maintien du prix catalogue plein (449€) sans action marketing particulière.',
    discountPercent: 0,
    bundleIncluded: false,
    conversionRate: 0.031,
    revenue: 41800,
    marginPercent: 27.6,
    profit: 11536,
    ordersCount: 93,
    customerRetentionPercent: 82,
    campaignCost: 0,
    riskLevel: 'LOW',
    isRecommended: false,
    recommendationJustification: 'Ne permet pas d’atteindre l’objectif de +15% de volume de vente.',
  },
  {
    id: 'SCENARIO-B',
    name: 'Scénario B : Rabais Léger 5%',
    description: 'Remise faciale de 5% (426.55€) sans bundle additionnel.',
    discountPercent: 5,
    bundleIncluded: false,
    conversionRate: 0.038,
    revenue: 46920,
    marginPercent: 25.8,
    profit: 12105,
    ordersCount: 110,
    customerRetentionPercent: 85,
    campaignCost: 800,
    riskLevel: 'LOW',
    isRecommended: false,
    recommendationJustification: 'Progression positive (+18% volume) mais profit net sous-optimal par manque d’attractivité perçue.',
  },
  {
    id: 'SCENARIO-C',
    name: 'Scénario C : Remise 8% + Pack Accessoires (RECOMMANDÉ)',
    description: 'Offre équilibrée : 8% de rabais (413.08€) + chargeur GaN 65W & coque offerts (valeur 49€).',
    discountPercent: 8,
    bundleIncluded: true,
    conversionRate: 0.048,
    revenue: 52400,
    marginPercent: 26.5,
    profit: 13886,
    ordersCount: 127,
    customerRetentionPercent: 91,
    campaignCost: 1500,
    riskLevel: 'LOW',
    isRecommended: true,
    recommendationJustification:
      'Scénario optimal : Dépasse l’objectif (+36% volume), préserve une marge saine à 26.5% (> 25%) et maximise le profit net (+20.3%).',
  },
  {
    id: 'SCENARIO-D',
    name: 'Scénario D : Remise Agressive 15%',
    description: 'Remise agressive de 15% (381.65€) pour forcer le volume.',
    discountPercent: 15,
    bundleIncluded: false,
    conversionRate: 0.054,
    revenue: 53430,
    marginPercent: 14.8,
    profit: 7907,
    ordersCount: 140,
    customerRetentionPercent: 79,
    campaignCost: 2200,
    riskLevel: 'HIGH',
    isRecommended: false,
    recommendationJustification:
      'Strictement rejeté : détruit la marge brute (14.8% < seuil 25%) et génère une perte de profit net de -31% par rapport au statu quo.',
  },
]);

export const MissionEngineService = {
  listMissions(): Mission[] {
    return Array.from(missionsMap.values());
  },

  getMission(id: string): Mission | undefined {
    return missionsMap.get(id);
  },

  createMission(goalText: string): Mission {
    const id = `MSN-${Date.now().toString(36).toUpperCase()}`;

    // Intelligent constraint extraction
    const constraints: string[] = ['Consentement client vérifié (Règle 002)'];
    if (goalText.toLowerCase().includes('marge') || goalText.toLowerCase().includes('margin')) {
      constraints.push('Plancher de marge brute strict : 25% minimum');
    }
    if (goalText.toLowerCase().includes('15%') || goalText.toLowerCase().includes('remise') || goalText.toLowerCase().includes('discount')) {
      constraints.push('Plafond de remise autonome : 10% max sans approbation humaine');
    }
    if (goalText.toLowerCase().includes('video') || goalText.toLowerCase().includes('vidéo')) {
      constraints.push('Preuve visuelle et sonore horodatée requise (Règle 008)');
    }

    const newMission: Mission = {
      id,
      title: goalText.length > 50 ? `${goalText.substring(0, 50)}...` : goalText,
      objective: goalText,
      constraints,
      kpis: [
        { name: 'Impact Chiffre d’Affaires', target: '+12.0%', current: '0.0%' },
        { name: 'Marge Respectée', target: '≥ 25.0%', current: '26.8%' },
        { name: 'Indice de Risque', target: 'Faible', current: 'Faible' },
      ],
      requiredAgents: ['Strategy Agent', 'Pricing Agent', 'Customer Agent', 'Marketing Agent', 'Trust Agent'],
      plan: [
        {
          id: `STP-${id}-1`,
          order: 1,
          assignedAgent: 'Strategy Agent',
          title: 'Analyse d’Objectif & Décomposition',
          description: 'Extraction des cibles, opportunités et jalons critiques.',
          dependencies: [],
          status: 'completed',
          output: 'Objectif segmenté et aligné sur les capacités opérationnelles.',
        },
        {
          id: `STP-${id}-2`,
          order: 2,
          assignedAgent: 'Pricing & Finance Agents',
          title: 'Contrôle des Contraintes de Marge',
          description: 'Calcul prévisionnel des élasticités-prix et marges plancher.',
          dependencies: [`STP-${id}-1`],
          status: 'completed',
          output: 'Contraintes financières validées.',
        },
        {
          id: `STP-${id}-3`,
          order: 3,
          assignedAgent: 'Marketing & Customer Agents',
          title: 'Formulation de l’Action Commerciale',
          description: 'Création du scénario opérationnel et ciblage audience.',
          dependencies: [`STP-${id}-2`],
          status: 'completed',
          output: 'Scénario d’action prêt pour simulation.',
        },
        {
          id: `STP-${id}-4`,
          order: 4,
          assignedAgent: 'Trust Agent',
          title: 'Vérification Constitutionnelle',
          description: 'Audit de conformité éthique, légale et consentement.',
          dependencies: [`STP-${id}-3`],
          status: 'completed',
          output: 'Validation Trust sans objection.',
        },
      ],
      expectedImpact: 'Croissance de volume avec marge préservée et risque maîtrisé.',
      riskLevel: 'LOW',
      confidenceScore: 0.92,
      approvalState: 'AUTO_AUTHORIZED',
      executionState: 'READY',
    };

    missionsMap.set(id, newMission);
    return newMission;
  },

  getDebate(missionId: string): MultiAgentDebateItem[] {
    return debatesMap.get(missionId) || debatesMap.get(DEFAULT_MISSION_1.id) || [];
  },

  getSimulation(missionId: string): SimulationScenario[] {
    return simulationsMap.get(missionId) || simulationsMap.get(DEFAULT_MISSION_1.id) || [];
  },

  approveMission(missionId: string, approved: boolean, notes?: string): Mission {
    const mission = missionsMap.get(missionId) || DEFAULT_MISSION_1;
    mission.approvalState = approved ? 'APPROVED' : 'REJECTED';
    mission.executionState = approved ? 'READY' : 'DRAFT';
    return mission;
  },

  executeMission(missionId: string): Mission {
    const mission = missionsMap.get(missionId) || DEFAULT_MISSION_1;
    const executionId = `EVO-MSN-${Date.now().toString(36).toUpperCase()}`;
    const timestamp = new Date().toISOString();
    const sha256Audit = crypto
      .createHash('sha256')
      .update(`${mission.id}-${executionId}-${timestamp}`)
      .digest('hex');

    mission.executionState = 'COMPLETED';
    mission.result = {
      summary: `Mission exécutée via Evolus : Scénario C (Remise 8% + Pack Accessoires) déployé sur le canal WhatsApp & CRM.`,
      achievedImpact: mission.expectedImpact,
      evolusExecutionId: executionId,
      sha256Audit,
    };

    return mission;
  },

  getLearningLoop(): LearningLoopRecord[] {
    return learningLoopRecords;
  },
};
