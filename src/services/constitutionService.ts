import { ConstitutionRule } from '../types/nexus';

export const CONSTITUTION_RULES: ConstitutionRule[] = [
  {
    id: 'RULE 001',
    title: 'Never execute a consequential action without authorization',
    category: 'authorization',
    description: 'Any action affecting pricing, external communications, customer CRM records, or warehouse inventory must be explicitly authorized or pass verified autonomous thresholds.',
    enforcedBy: 'Trust Agent',
    status: 'ACTIVE_ENFORCED',
  },
  {
    id: 'RULE 002',
    title: 'Never use personal data without valid consent',
    category: 'privacy',
    description: 'Customer contact channels (WhatsApp, SMS, Email) and behavioral tracking require verified opt-in. Data minimization must be strictly applied.',
    enforcedBy: 'Trust Agent',
    status: 'ACTIVE_ENFORCED',
  },
  {
    id: 'RULE 003',
    title: 'Never invent product information',
    category: 'veracity',
    description: 'Specifications, battery life, warranties, and prices must strictly originate from verified RAG documents, product catalogs, or timestamped video evidence.',
    enforcedBy: 'Automated Guardrail',
    status: 'ACTIVE_ENFORCED',
  },
  {
    id: 'RULE 004',
    title: 'Important decisions require evidence',
    category: 'evidence',
    description: 'Commercial proposals, restock requests, and customer retention discounts must cite specific document IDs, customer metrics, or video timestamps.',
    enforcedBy: 'Trust Agent',
    status: 'ACTIVE_ENFORCED',
  },
  {
    id: 'RULE 005',
    title: 'External actions must be auditable',
    category: 'audit',
    description: 'Every action dispatched to Evolus or external CRMs must generate an immutable cryptographic SHA-256 seal stored in the operational audit register.',
    enforcedBy: 'Automated Guardrail',
    status: 'ACTIVE_ENFORCED',
  },
  {
    id: 'RULE 006',
    title: 'Low-confidence decisions require human review',
    category: 'review',
    description: 'If agent inference confidence drops below 80% or risk is classified as HIGH, autonomous execution is blocked and routed to the Human-in-the-Loop queue.',
    enforcedBy: 'Human Supervisor',
    status: 'ACTIVE_ENFORCED',
  },
  {
    id: 'RULE 007',
    title: 'Business constraints must never be silently violated',
    category: 'constraints',
    description: 'Margin floor of 20% and budget limits are hard constraints. No agent can bypass them without human executive override.',
    enforcedBy: 'Trust Agent',
    status: 'ACTIVE_ENFORCED',
  },
  {
    id: 'RULE 008',
    title: 'Video observations must be traceable to timestamped evidence',
    category: 'video_traceability',
    description: 'Any claim or action derived from video intelligence (e.g. empty shelf, warranty claim, product feature) must reference an exact start and end timestamp.',
    enforcedBy: 'Automated Guardrail',
    status: 'ACTIVE_ENFORCED',
  },
  {
    id: 'RULE 009',
    title: 'Vision uncertainty must not be represented as fact',
    category: 'vision_integrity',
    description: 'If visual detection confidence is below 85% (e.g. obscured shelf or blurry label), it must be flagged as "UNVERIFIED OBSERVATION" requiring secondary confirmation.',
    enforcedBy: 'Trust Agent',
    status: 'ACTIVE_ENFORCED',
  },
  {
    id: 'RULE 010',
    title: 'Sensitive visual information must be handled according to privacy policy',
    category: 'video_privacy',
    description: 'Human faces, license plates, and sensitive store areas must be processed with privacy-preserving masks or blurred before storage and display.',
    enforcedBy: 'Automated Guardrail',
    status: 'ACTIVE_ENFORCED',
  },
];

export function checkTrustRules(payload: {
  actionType: string;
  discountPercent?: number;
  marginPercent?: number;
  hasCustomerConsent?: boolean;
  hasEvidenceCitation?: boolean;
  confidenceScore?: number;
  isVideoAction?: boolean;
  hasTimestampEvidence?: boolean;
}) {
  const violations: string[] = [];
  let riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' = 'LOW';
  let requiresHumanApproval = false;

  // Margin check (Rule 007)
  if (payload.marginPercent !== undefined && payload.marginPercent < 20) {
    violations.push('RULE 007: Plancher de marge violé (< 20%).');
    riskLevel = 'HIGH';
    requiresHumanApproval = true;
  }

  // Discount check (Rule 001)
  if (payload.discountPercent !== undefined && payload.discountPercent > 30) {
    violations.push('RULE 001: Remise > 30% nécessite une approbation humaine obligatoire.');
    riskLevel = 'HIGH';
    requiresHumanApproval = true;
  } else if (payload.discountPercent !== undefined && payload.discountPercent > 10) {
    riskLevel = 'MEDIUM';
  }

  // Consent check (Rule 002)
  if (payload.hasCustomerConsent === false) {
    violations.push('RULE 002: Consentement client non vérifié pour ce canal de communication.');
    riskLevel = 'HIGH';
    requiresHumanApproval = true;
  }

  // Evidence check (Rule 004)
  if (payload.hasEvidenceCitation === false) {
    violations.push('RULE 004: Aucune source probante ou document RAG cité.');
    riskLevel = 'MEDIUM';
  }

  // Confidence check (Rule 006)
  if (payload.confidenceScore !== undefined && payload.confidenceScore < 0.8) {
    violations.push('RULE 006: Score de confiance < 80%.');
    requiresHumanApproval = true;
    if (riskLevel !== 'HIGH') riskLevel = 'MEDIUM';
  }

  // Video Traceability check (Rule 008)
  if (payload.isVideoAction && !payload.hasTimestampEvidence) {
    violations.push('RULE 008: L’action vidéo ne possède pas d’intervalle temporel horodaté vérifié.');
    requiresHumanApproval = true;
    riskLevel = 'MEDIUM';
  }

  const passed = violations.length === 0;

  return {
    passed,
    violations,
    riskLevel,
    confidenceScore: payload.confidenceScore || (passed ? 0.95 : 0.72),
    requiresHumanApproval,
    authorizationStatus: requiresHumanApproval ? 'PENDING_HUMAN_APPROVAL' : 'AUTO_AUTHORIZED',
    recommendation: passed
      ? 'Action conforme à la Constitution NEXUS ONE. Exécution autorisée.'
      : 'Action bloquée par le Trust Layer en attente d’arbitrage ou de rectification.',
  };
}
