export type AmdState =
  | 'AMD GPU VERIFIED'
  | 'AMD ENDPOINT CONFIGURED — VERIFICATION PENDING'
  | 'AMD RUNTIME NOT CONFIGURED';

export type Language = 'fr' | 'en' | 'es' | 'pt' | 'ar' | 'wo' | 'sw';

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  price: number;
  costPrice: number;
  marginPercent: number;
  stock: number;
  rating: number;
  image: string;
  description: string;
  specs: string[];
  salesVelocity: 'high' | 'medium' | 'low';
  tags: string[];
  batteryLifeHours?: number;
  warrantyYears?: number;
  travelReady?: boolean;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  avatar: string;
  segment: 'Champion' | 'Loyal' | 'At-Risk' | 'Hibernating';
  rfmScore: {
    recency: number; // 1-5
    frequency: number; // 1-5
    monetary: number; // 1-5
  };
  totalSpent: number;
  ordersCount: number;
  lastOrderDaysAgo: number;
  churnProbability: number; // 0 to 1
  preferredCategory: string;
  preferredChannel: 'WhatsApp' | 'Email' | 'SMS';
}

export interface RagEvidence {
  source: string;
  document: string;
  evidence: string;
  confidence: number;
  citation?: string;
}

export interface RagDocument {
  id: string;
  title: string;
  category: 'policy' | 'warranty' | 'margin_rules' | 'brand_voice' | 'store_ops';
  lastUpdated: string;
  content: string;
  chunks: {
    id: string;
    text: string;
    keywords: string[];
  }[];
}

export interface CameraFeed {
  id: string;
  name: string;
  location: string;
  status: 'active' | 'warning' | 'alert';
  fps: number;
  detectedObjects: {
    id: string;
    type:
      | 'empty_shelf'
      | 'misplaced_product'
      | 'merchandising_anomaly'
      | 'queue_bottleneck'
      | 'accessibility_obstruction'
      | 'customer_cluster'
      | 'normal_shelf';
    label: string;
    confidence: number;
    bbox: [number, number, number, number]; // x, y, width, height %
    alertLevel: 'low' | 'medium' | 'critical';
  }[];
  dwellTimeAvgSeconds: number;
  congestionScore: number; // 0 to 100
}

export interface AccessibilityMetric {
  overallScore: number; // 0 to 100
  physicalAisleWidthMeters: number; // e.g. 1.45m (minimum compliant 1.20m)
  rampStepFreeAccess: boolean;
  lowHeightCounterAvailable: boolean;
  wcagContrastRatio: string; // e.g. 7.2:1
  screenReaderCompliancePercent: number; // e.g. 98%
  voiceCommandsSupported: boolean;
}

export interface EvolusWorkflow {
  id: string;
  name: string;
  code: string;
  description: string;
  triggerEvent: string;
  assignedAgent: 'Shopping Agent' | 'Product Agent' | 'Customer Agent' | 'Support Agent' | 'Store Agent';
  status: 'idle' | 'running' | 'completed' | 'pending_approval' | 'failed';
  steps: {
    id: string;
    name: string;
    type: 'trigger' | 'rag_fetch' | 'ai_decision' | 'trust_gate' | 'human_approval' | 'action' | 'audit_seal';
    status: 'idle' | 'active' | 'success' | 'warning' | 'failed';
    durationMs?: number;
    details?: string;
  }[];
  currentPayload?: any;
}

export interface HumanApprovalItem {
  id: string;
  workflowId: string;
  workflowName: string;
  agentName: string;
  timestamp: string;
  riskScore: number;
  reason: string;
  requestedAction: string;
  proposedDiscount?: number;
  financialImpact: string;
  customerOrSku: string;
  status: 'pending' | 'approved' | 'rejected';
}

export interface AuditLog {
  id: string;
  timestamp: string;
  agent: string;
  action: string;
  status: 'SUCCESS' | 'FLAGGED' | 'MANUAL_OVERRIDE';
  details: string;
  sha256Hash: string;
  channelTriggered?: string;
  latencyMs: number;
  engineUsed: string;
  whyExplanation?: WhyExplanation;
}

export interface WhyExplanation {
  actionId: string;
  timestamp: string;
  agent: string;
  userRequest: string;
  retrievedData: RagEvidence[];
  summarizedReasoning: string;
  appliedRule: string;
  confidenceLevel: number;
  approvalStatus: 'AUTONOMOUS_APPROVED' | 'HUMAN_SUPERVISOR_APPROVED' | 'REJECTED';
  executedAction: string;
  sha256Hash: string;
}

export interface TrustRuleConfig {
  minimumMarginPercent: number; // default 20%
  maxAutonomousDiscount: number; // default 30%
  piiMaskingEnabled: boolean;
  promptInjectionShieldEnabled: boolean;
  autoEscalateHighRisk: boolean;
}

// ----------------------------------------------------------------------
// NEXUS CONSTITUTION RULES (V3 & V4)
// ----------------------------------------------------------------------
export interface ConstitutionRule {
  id: string; // e.g. "RULE 001"
  title: string;
  category: 'authorization' | 'privacy' | 'veracity' | 'evidence' | 'audit' | 'review' | 'constraints' | 'video_traceability' | 'vision_integrity' | 'video_privacy';
  description: string;
  enforcedBy: 'Trust Agent' | 'Human Supervisor' | 'Automated Guardrail';
  status: 'ACTIVE_ENFORCED';
}

// ----------------------------------------------------------------------
// MISSION ENGINE & MULTI-AGENT DEBATE (V3 & V4)
// ----------------------------------------------------------------------
export interface Mission {
  id: string;
  title: string;
  objective: string;
  constraints: string[];
  kpis: { name: string; target: string; current: string }[];
  requiredAgents: string[];
  plan: MissionPlanStep[];
  expectedImpact: string;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  confidenceScore: number;
  approvalState: 'PENDING_APPROVAL' | 'APPROVED' | 'REJECTED' | 'AUTO_AUTHORIZED';
  executionState: 'DRAFT' | 'DEBATING' | 'SIMULATING' | 'GOVERNED' | 'READY' | 'EXECUTING' | 'COMPLETED';
  result?: {
    summary: string;
    achievedImpact: string;
    evolusExecutionId: string;
    sha256Audit: string;
  };
}

export interface MissionPlanStep {
  id: string;
  order: number;
  assignedAgent: string;
  title: string;
  description: string;
  dependencies: string[];
  status: 'pending' | 'in_progress' | 'completed' | 'blocked';
  output?: string;
}

export interface MultiAgentDebateItem {
  id: string;
  agent:
    | 'Strategy Agent'
    | 'Sales Agent'
    | 'Marketing Agent'
    | 'Product Agent'
    | 'Customer Agent'
    | 'Pricing Agent'
    | 'Finance Agent'
    | 'Support Agent'
    | 'Store Agent'
    | 'Trust Agent'
    | 'Vision Agent';
  position: string;
  evidence: string;
  recommendation: string;
  risk: 'Low' | 'Medium' | 'High';
  decision: string;
}

// ----------------------------------------------------------------------
// COMMERCE DIGITAL TWIN & SIMULATION
// ----------------------------------------------------------------------
export interface SimulationScenario {
  id: string;
  name: string;
  description: string;
  discountPercent: number;
  bundleIncluded: boolean;
  conversionRate: number; // e.g. 0.048 (4.8%)
  revenue: number; // e.g. 52400
  marginPercent: number; // e.g. 26.5%
  profit: number; // e.g. 13886
  ordersCount: number;
  customerRetentionPercent: number;
  campaignCost: number;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  isRecommended: boolean;
  recommendationJustification: string;
}

// ----------------------------------------------------------------------
// CONTINUOUS LEARNING LOOP
// ----------------------------------------------------------------------
export interface LearningLoopRecord {
  id: string;
  timestamp: string;
  campaignName: string;
  segmentTargeted: string;
  offerApplied: string;
  channel: string;
  conversionObserved: string;
  profitGenerated: string;
  learnedInsight: string;
  nextRecommendation: string;
}

// ----------------------------------------------------------------------
// V4 VIDEO INTELLIGENCE ENGINE
// ----------------------------------------------------------------------
export interface VideoAsset {
  id: string;
  filename: string;
  title: string;
  category: 'product_demo' | 'store_aisle' | 'marketing_ad' | 'user_upload';
  url: string;
  sizeBytes: number;
  durationSeconds: number;
  fps: number;
  resolution: string;
  mimeType: string;
  uploadedAt: string;
  status: 'uploaded' | 'transcribed' | 'ocr_completed' | 'vision_analyzed' | 'rag_indexed' | 'ready';
  language: string;
  visionMode: 'DEMO' | 'REAL';
  metadata: {
    codec: string;
    aspectRatio: string;
    hasAudio: boolean;
    framesSampledCount: number;
  };
}

export interface VideoTranscriptSegment {
  id: string;
  timestampStart: string; // e.g. "00:18"
  timestampEnd: string; // e.g. "00:32"
  startSeconds: number;
  endSeconds: number;
  speaker: string;
  text: string;
  confidence: number;
  language: string;
}

export interface VideoOcrDetection {
  id: string;
  timestamp: string;
  seconds: number;
  detectedText: string;
  category: 'price' | 'brand' | 'product_sku' | 'warranty' | 'promotion' | 'shelf_label' | 'signage';
  boundingBox?: [number, number, number, number]; // [x, y, w, h] in %
  confidence: number;
}

export interface VideoFrameAnalysis {
  id: string;
  timestamp: string;
  seconds: number;
  objectsDetected: string[];
  productsIdentified: string[];
  sceneDescription: string;
  anomaliesDetected: string[];
  confidence: number;
}

export interface VideoEvidenceItem {
  id: string;
  timestamp: string;
  timestampRange: string;
  seconds: number;
  eventType:
    | 'feature_claim'
    | 'warranty_proof'
    | 'price_verification'
    | 'empty_shelf'
    | 'misplacement'
    | 'accessibility_obstruction'
    | 'customer_interest';
  title: string;
  description: string;
  source: string;
  confidence: number;
  agentOwner: string;
  status: 'verified' | 'action_pending' | 'flagged';
  evolusWorkflowTriggerable?: string;
}

export interface VideoRagChunk {
  id: string;
  videoId: string;
  timestampRange: string;
  text: string;
  visualObservation: string;
  source: string;
  relevanceScore?: number;
  metadata: {
    agent: string;
    confidence: number;
  };
}

export interface VideoQueryResponse {
  query: string;
  answer: string;
  evidence: string;
  timestampRange: string;
  source: string;
  confidence: number;
  ragCitations: RagEvidence[];
}

export type AppMode = 'merchant' | 'client' | 'split';

export interface FlashOffer {
  id: string;
  title: string;
  discountPercent: number;
  expiresSeconds: number;
  productId: string;
  originalPrice: number;
  promoPrice: number;
}

export interface ClientOrder {
  id: string;
  orderNumber: string;
  createdAt: string;
  items: {
    product: Product;
    quantity: number;
    unitPrice: number;
  }[];
  total: number;
  status: 'confirmed' | 'preparing' | 'ready_pickup' | 'out_for_delivery' | 'completed';
  fulfillmentType: 'scan_and_go' | 'click_and_collect' | 'express_delivery';
  pickupSlot?: string;
  deliveryAddress?: string;
  estimatedMinutes: number;
  carbonSavedKg: number;
  pointsEarned: number;
  paymentMethod?: 'direct_checkout' | 'paypal' | 'paypal_later' | 'card';
  paypalOrderId?: string;
}

// ----------------------------------------------------------------------
// PAYPAL DIRECT PAYMENTS & AI AGENT TYPES
// ----------------------------------------------------------------------
export type PayPalMode = 'sandbox' | 'live';

export interface PayPalConfig {
  mode: PayPalMode;
  clientId: string;
  clientSecret: string;
  currency: 'EUR' | 'USD' | 'GBP' | 'CAD' | 'XOF';
  autoCapture: boolean;
  riskGuardianActive: boolean;
  webhookUrl?: string;
  isVerified: boolean;
  lastVerifiedAt?: string;
  sandboxBuyerEmail: string;
}

export interface PayPalTransaction {
  id: string;
  orderId: string; // e.g. "PAYID-MN6837482"
  amount: number;
  currency: string;
  customerEmail: string;
  customerName: string;
  paymentMethod: 'paypal_wallet' | 'pay_later' | 'credit_card';
  status: 'COMPLETED' | 'PENDING' | 'REFUNDED' | 'HELD_BY_GUARDIAN';
  timestamp: string;
  fee: number;
  netAmount: number;
  sha256Audit: string;
  ruleValidation: string;
  riskScore: number; // 0-100 (0=safe)
  items: {
    sku: string;
    name: string;
    quantity: number;
    unitPrice: number;
  }[];
}


