import {
  VideoAsset,
  VideoTranscriptSegment,
  VideoOcrDetection,
  VideoFrameAnalysis,
  VideoEvidenceItem,
  VideoRagChunk,
  VideoQueryResponse,
} from '../types/nexus';
import crypto from 'crypto';

// ----------------------------------------------------------------------
// Modular Provider Interfaces
// ----------------------------------------------------------------------
export interface TranscriptionProvider {
  transcribe(videoId: string, language: string): Promise<VideoTranscriptSegment[]>;
}

export interface OCRProvider {
  extractText(videoId: string): Promise<VideoOcrDetection[]>;
}

export interface VisionProvider {
  sampleAndAnalyze(videoId: string, intervalSeconds: number): Promise<VideoFrameAnalysis[]>;
}

export interface VideoRAGIndexer {
  indexVideo(videoId: string, transcript: VideoTranscriptSegment[], ocr: VideoOcrDetection[]): Promise<VideoRagChunk[]>;
}

// ----------------------------------------------------------------------
// Preloaded Enterprise Sample Videos
// ----------------------------------------------------------------------
const SAMPLE_VIDEOS: VideoAsset[] = [
  {
    id: 'VID-ECOPHONE-X',
    filename: 'EcoPhone_X_demo.mp4',
    title: 'EcoPhone X Travel Pro — Démonstration Produit & Autonomie 48h',
    category: 'product_demo',
    url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800',
    sizeBytes: 48500200,
    durationSeconds: 180,
    fps: 30,
    resolution: '1920x1080 (FHD)',
    mimeType: 'video/mp4',
    uploadedAt: new Date(Date.now() - 3600000).toISOString(),
    status: 'ready',
    language: 'fr',
    visionMode: 'DEMO',
    metadata: {
      codec: 'h264/aac',
      aspectRatio: '16:9',
      hasAudio: true,
      framesSampledCount: 36,
    },
  },
  {
    id: 'VID-STORE-AISLE-04',
    filename: 'Store_Aisle_Camera_04.mp4',
    title: 'Store Security Stream — Rayon Téléphonie & Accessoires Aisle 4',
    category: 'store_aisle',
    url: 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=800',
    sizeBytes: 74200100,
    durationSeconds: 240,
    fps: 25,
    resolution: '1920x1080 (FHD)',
    mimeType: 'video/mp4',
    uploadedAt: new Date(Date.now() - 7200000).toISOString(),
    status: 'ready',
    language: 'fr',
    visionMode: 'DEMO',
    metadata: {
      codec: 'h264',
      aspectRatio: '16:9',
      hasAudio: false,
      framesSampledCount: 48,
    },
  },
  {
    id: 'VID-CAMPAIGN-TEASER',
    filename: 'Campaign_Teaser_AudioVisual.mp4',
    title: 'Campagne Digitale Saisonnière — Pack Voyage & Mobilité',
    category: 'marketing_ad',
    url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
    sizeBytes: 24100800,
    durationSeconds: 60,
    fps: 30,
    resolution: '1080x1920 (Vertical 9:16)',
    mimeType: 'video/mp4',
    uploadedAt: new Date(Date.now() - 10800000).toISOString(),
    status: 'ready',
    language: 'fr',
    visionMode: 'DEMO',
    metadata: {
      codec: 'h264/aac',
      aspectRatio: '9:16',
      hasAudio: true,
      framesSampledCount: 12,
    },
  },
];

// In-memory repositories
const videosMap = new Map<string, VideoAsset>(SAMPLE_VIDEOS.map((v) => [v.id, v]));
const transcriptsMap = new Map<string, VideoTranscriptSegment[]>();
const ocrDetectionsMap = new Map<string, VideoOcrDetection[]>();
const frameAnalysesMap = new Map<string, VideoFrameAnalysis[]>();
const evidenceMap = new Map<string, VideoEvidenceItem[]>();
const ragChunksMap = new Map<string, VideoRagChunk[]>();

// Initialize sample data for EcoPhone X Video
transcriptsMap.set('VID-ECOPHONE-X', [
  {
    id: 'TR-01',
    timestampStart: '00:08',
    timestampEnd: '00:25',
    startSeconds: 8,
    endSeconds: 25,
    speaker: 'Présentateur Produit',
    text: "Bienvenue dans cette présentation exclusive de l'EcoPhone X Travel Pro. Conçu pour les voyageurs exigeants, il embarque une batterie certifiée de 48 heures d'autonomie continue.",
    confidence: 0.98,
    language: 'fr',
  },
  {
    id: 'TR-02',
    timestampStart: '00:45',
    timestampEnd: '01:05',
    startSeconds: 45,
    endSeconds: 65,
    speaker: 'Présentateur Produit',
    text: "Grâce à son châssis en aluminium recyclé et son écran AMOLED 120Hz, il résiste aux chocs tout en consommant 30% d'énergie en moins.",
    confidence: 0.95,
    language: 'fr',
  },
  {
    id: 'TR-03',
    timestampStart: '01:42',
    timestampEnd: '01:58',
    startSeconds: 102,
    endSeconds: 118,
    speaker: 'Présentateur Produit',
    text: "Engagement de service : L'EcoPhone X inclut une garantie internationale complète de 3 ans avec remplacement express sous 48 heures dans plus de 80 pays.",
    confidence: 0.99,
    language: 'fr',
  },
  {
    id: 'TR-04',
    timestampStart: '02:15',
    timestampEnd: '02:35',
    startSeconds: 135,
    endSeconds: 155,
    speaker: 'Voix Off Clôture',
    text: "Prix public conseillé : 449€ avec pack chargeur rapide 65W GaN et coque antichoc offerts.",
    confidence: 0.96,
    language: 'fr',
  },
]);

ocrDetectionsMap.set('VID-ECOPHONE-X', [
  {
    id: 'OCR-01',
    timestamp: '00:18',
    seconds: 18,
    detectedText: 'ECOPHONE X TRAVEL PRO · 5000 mAh · 48H BATTERY LIFE',
    category: 'product_sku',
    boundingBox: [15, 75, 70, 12],
    confidence: 0.97,
  },
  {
    id: 'OCR-02',
    timestamp: '01:02',
    seconds: 62,
    detectedText: 'ALUMINIUM 100% RECYCLÉ · IP68 CERTIFIÉ',
    category: 'brand',
    boundingBox: [20, 80, 60, 10],
    confidence: 0.94,
  },
  {
    id: 'OCR-03',
    timestamp: '01:45',
    seconds: 105,
    detectedText: '3-YEAR WORLDWIDE WARRANTY · 48H EXPRESS REPLACEMENT',
    category: 'warranty',
    boundingBox: [25, 40, 50, 20],
    confidence: 0.99,
  },
  {
    id: 'OCR-04',
    timestamp: '02:18',
    seconds: 138,
    detectedText: 'PRIX : 449,00 € TTC (CHARGEUR 65W GAN INCLUS)',
    category: 'price',
    boundingBox: [30, 70, 40, 15],
    confidence: 0.98,
  },
]);

frameAnalysesMap.set('VID-ECOPHONE-X', [
  {
    id: 'FA-01',
    timestamp: '00:15',
    seconds: 15,
    objectsDetected: ['smartphone', 'display_stand', 'battery_indicator', 'travel_bag'],
    productsIdentified: ['EcoPhone X Travel Pro (SKU-PHO-001)'],
    sceneDescription: 'Gros plan studio sur l’écran affichant 48h restantes à 95% de charge',
    anomaliesDetected: [],
    confidence: 0.96,
  },
  {
    id: 'FA-02',
    timestamp: '01:45',
    seconds: 105,
    objectsDetected: ['smartphone', 'warranty_badge_seal', 'passport', 'globe_icon'],
    productsIdentified: ['EcoPhone X Travel Pro'],
    sceneDescription: 'Infographie officielle confirmant la garantie mondiale 3 ans',
    anomaliesDetected: [],
    confidence: 0.98,
  },
  {
    id: 'FA-03',
    timestamp: '02:20',
    seconds: 140,
    objectsDetected: ['retail_box', 'gan_charger_65w', 'braided_cable'],
    productsIdentified: ['EcoPhone X Bundle Pack'],
    sceneDescription: 'Présentation du packaging éco-responsable et des accessoires inclus',
    anomaliesDetected: [],
    confidence: 0.94,
  },
]);

evidenceMap.set('VID-ECOPHONE-X', [
  {
    id: 'EVID-01',
    timestamp: '00:18',
    timestampRange: '00:18 - 00:30',
    seconds: 18,
    eventType: 'feature_claim',
    title: 'Autonomie Certifiée 48 Heures',
    description: 'Affirmation vocale corroborée par incrustation graphique OCR : batterie 5000 mAh avec gestion IA.',
    source: 'EcoPhone_X_demo.mp4 (Frame 540 / Audio TR-01)',
    confidence: 0.98,
    agentOwner: 'Product Video Agent',
    status: 'verified',
  },
  {
    id: 'EVID-02',
    timestamp: '01:42',
    timestampRange: '01:42 - 01:58',
    seconds: 102,
    eventType: 'warranty_proof',
    title: 'Garantie Internationale 3 Ans & Remplacement Express',
    description: 'Preuve contractuelle explicite énoncée et scellée à l’écran : remplacement à l’étranger en 48h.',
    source: 'EcoPhone_X_demo.mp4 (Frame 3150 / Audio TR-03)',
    confidence: 0.99,
    agentOwner: 'Product Video Agent',
    status: 'verified',
    evolusWorkflowTriggerable: 'WF-CATALOG-ENRICHMENT',
  },
  {
    id: 'EVID-03',
    timestamp: '02:18',
    timestampRange: '02:15 - 02:25',
    seconds: 138,
    eventType: 'price_verification',
    title: 'Prix Public Conseillé 449€ TTC',
    description: 'Tarif officiel de lancement avec pack chargeur GaN 65W vérifié par OCR.',
    source: 'EcoPhone_X_demo.mp4 (Frame 4140 / Audio TR-04)',
    confidence: 0.97,
    agentOwner: 'Pricing Agent',
    status: 'verified',
  },
]);

// Initialize sample data for Store Aisle Video
transcriptsMap.set('VID-STORE-AISLE-04', [
  {
    id: 'TR-S01',
    timestampStart: '00:10',
    timestampEnd: '00:30',
    startSeconds: 10,
    endSeconds: 30,
    speaker: 'Store Vision System',
    text: 'Enregistrement flux vidéo Aisle 04 : Surveillance automatique des niveaux de stocks et sécurité des allées.',
    confidence: 0.94,
    language: 'fr',
  },
  {
    id: 'TR-S02',
    timestampStart: '01:10',
    timestampEnd: '01:30',
    startSeconds: 70,
    endSeconds: 90,
    speaker: 'Store Vision System',
    text: 'Alerte stockout : Rupture constatée sur le linéaire central présentoir smartphones EcoPhone X.',
    confidence: 0.96,
    language: 'fr',
  },
]);

ocrDetectionsMap.set('VID-STORE-AISLE-04', [
  {
    id: 'OCR-S01',
    timestamp: '00:20',
    seconds: 20,
    detectedText: 'RAYON 4 · SMARTPHONES ET ACCESSOIRES CONNECTÉS',
    category: 'signage',
    boundingBox: [10, 10, 80, 8],
    confidence: 0.95,
  },
  {
    id: 'OCR-S02',
    timestamp: '01:15',
    seconds: 75,
    detectedText: 'ÉTIQUETTE RAYON : SKU-PHO-001 (ECOPHONE X) - 449€',
    category: 'shelf_label',
    boundingBox: [35, 60, 30, 8],
    confidence: 0.98,
  },
]);

frameAnalysesMap.set('VID-STORE-AISLE-04', [
  {
    id: 'FA-S01',
    timestamp: '01:15',
    seconds: 75,
    objectsDetected: ['shelf_structure', 'empty_tray', 'shelf_label'],
    productsIdentified: ['SKU-PHO-001 (0 unités présentes)'],
    sceneDescription: 'Étagère centrale de présentation entièrement vide. 0 unités en rayon.',
    anomaliesDetected: ['empty_shelf', 'stockout_critical'],
    confidence: 0.96,
  },
  {
    id: 'FA-S02',
    timestamp: '02:05',
    seconds: 125,
    objectsDetected: ['pallet_cart', 'aisle_floor', 'pedestrian_customer'],
    productsIdentified: [],
    sceneDescription: 'Chariot de déchargement immobilisé bloquant la largeur minimale de passage PMR (1,05m mesuré au lieu de 1,40m requis).',
    anomaliesDetected: ['accessibility_obstruction'],
    confidence: 0.91,
  },
]);

evidenceMap.set('VID-STORE-AISLE-04', [
  {
    id: 'EVID-S01',
    timestamp: '01:15',
    timestampRange: '01:10 - 01:25',
    seconds: 75,
    eventType: 'empty_shelf',
    title: 'Rupture Constatée Rayon 4 (EcoPhone X)',
    description: 'Plateau présentoir vide alors que la réserve centrale dispose de 24 unités.',
    source: 'Store_Aisle_Camera_04.mp4 (Frame 1875)',
    confidence: 0.96,
    agentOwner: 'Store Video Agent',
    status: 'action_pending',
    evolusWorkflowTriggerable: 'WF-STORE-RESTOCK',
  },
  {
    id: 'EVID-S02',
    timestamp: '02:05',
    timestampRange: '02:00 - 02:15',
    seconds: 125,
    eventType: 'accessibility_obstruction',
    title: 'Obstruction d’Allée PMR Constatée',
    description: 'Chariot de manutention réduisant la largeur à 1,05m. Alerte envoyée aux équipiers de vente.',
    source: 'Store_Aisle_Camera_04.mp4 (Frame 3125)',
    confidence: 0.91,
    agentOwner: 'Store Video Agent',
    status: 'action_pending',
    evolusWorkflowTriggerable: 'WF-AISLE-SAFETY',
  },
]);

// ----------------------------------------------------------------------
// Core Service Implementation
// ----------------------------------------------------------------------
export const VideoIntelligenceService = {
  listVideos(): VideoAsset[] {
    return Array.from(videosMap.values());
  },

  getVideo(id: string): VideoAsset | undefined {
    return videosMap.get(id);
  },

  uploadVideo(fileData: {
    filename: string;
    title?: string;
    category?: VideoAsset['category'];
    sizeBytes?: number;
    mimeType?: string;
    durationSeconds?: number;
  }): VideoAsset {
    const id = `VID-${Date.now().toString(36).toUpperCase()}`;
    const newVideo: VideoAsset = {
      id,
      filename: fileData.filename,
      title: fileData.title || fileData.filename,
      category: fileData.category || 'user_upload',
      url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800',
      sizeBytes: fileData.sizeBytes || 32000000,
      durationSeconds: fileData.durationSeconds || 120,
      fps: 30,
      resolution: '1920x1080',
      mimeType: fileData.mimeType || 'video/mp4',
      uploadedAt: new Date().toISOString(),
      status: 'uploaded',
      language: 'fr',
      visionMode: 'DEMO',
      metadata: {
        codec: 'h264/aac',
        aspectRatio: '16:9',
        hasAudio: true,
        framesSampledCount: 24,
      },
    };

    videosMap.set(id, newVideo);
    return newVideo;
  },

  getTranscript(videoId: string): VideoTranscriptSegment[] {
    return transcriptsMap.get(videoId) || [];
  },

  getOcr(videoId: string): VideoOcrDetection[] {
    return ocrDetectionsMap.get(videoId) || [];
  },

  getFrameAnalysis(videoId: string): VideoFrameAnalysis[] {
    return frameAnalysesMap.get(videoId) || [];
  },

  getEvidence(videoId: string): VideoEvidenceItem[] {
    return evidenceMap.get(videoId) || [];
  },

  getTimeline(videoId: string) {
    const transcript = this.getTranscript(videoId);
    const ocr = this.getOcr(videoId);
    const frames = this.getFrameAnalysis(videoId);
    const evidence = this.getEvidence(videoId);

    const events: {
      id: string;
      seconds: number;
      timestamp: string;
      type: 'speech' | 'ocr' | 'vision' | 'evidence';
      title: string;
      description: string;
      confidence: number;
      metadata?: any;
    }[] = [];

    transcript.forEach((t) => {
      events.push({
        id: t.id,
        seconds: t.startSeconds,
        timestamp: t.timestampStart,
        type: 'speech',
        title: `Parole (${t.speaker})`,
        description: t.text,
        confidence: t.confidence,
      });
    });

    ocr.forEach((o) => {
      events.push({
        id: o.id,
        seconds: o.seconds,
        timestamp: o.timestamp,
        type: 'ocr',
        title: `Texte Incrusté (${o.category})`,
        description: o.detectedText,
        confidence: o.confidence,
      });
    });

    frames.forEach((f) => {
      events.push({
        id: f.id,
        seconds: f.seconds,
        timestamp: f.timestamp,
        type: 'vision',
        title: `Vision : ${f.anomaliesDetected.length > 0 ? f.anomaliesDetected.join(', ') : 'Scène Nominale'}`,
        description: f.sceneDescription,
        confidence: f.confidence,
      });
    });

    evidence.forEach((e) => {
      events.push({
        id: e.id,
        seconds: e.seconds,
        timestamp: e.timestamp,
        type: 'evidence',
        title: `Preuve Vérifiée : ${e.title}`,
        description: e.description,
        confidence: e.confidence,
      });
    });

    events.sort((a, b) => a.seconds - b.seconds);
    return events;
  },

  queryVideo(videoId: string, question: string): VideoQueryResponse {
    const lower = question.toLowerCase();
    const video = this.getVideo(videoId) || SAMPLE_VIDEOS[0];
    const evidenceList = this.getEvidence(videoId);

    if (lower.includes('garantie') || lower.includes('warranty')) {
      const match = evidenceList.find((e) => e.eventType === 'warranty_proof');
      return {
        query: question,
        answer: "L'EcoPhone X inclut une garantie internationale complète de 3 ans avec remplacement express sous 48 heures dans plus de 80 pays.",
        evidence: "Citation Audio 01:42–01:58 corroborée par OCR à l'écran (Frame 3150).",
        timestampRange: "01:42 - 01:58",
        source: video.filename,
        confidence: 0.99,
        ragCitations: [
          {
            source: video.filename,
            document: "Vidéo Démonstration EcoPhone X (Section Garantie)",
            evidence: "Garantie 3 ans mondiale & remplacement 48h certifiés à l'écran.",
            confidence: 0.99,
            citation: "EcoPhone_X_demo.mp4 @ 01:42",
          },
        ],
      };
    }

    if (lower.includes('batterie') || lower.includes('autonomie') || lower.includes('battery')) {
      return {
        query: question,
        answer: "La vidéo démontre une autonomie certifiée de 48 heures en utilisation continue grâce à sa batterie de 5000 mAh et sa recharge rapide 65W GaN.",
        evidence: "Présentation vocale à 00:18 et badge OCR 00:18–00:25.",
        timestampRange: "00:18 - 00:25",
        source: video.filename,
        confidence: 0.98,
        ragCitations: [
          {
            source: video.filename,
            document: "Vidéo Démonstration EcoPhone X (Section Autonomie)",
            evidence: "Autonomie 48h certifiée en conditions réelles de voyage.",
            confidence: 0.98,
            citation: "EcoPhone_X_demo.mp4 @ 00:18",
          },
        ],
      };
    }

    if (lower.includes('prix') || lower.includes('tarif') || lower.includes('price') || lower.includes('coût')) {
      return {
        query: question,
        answer: "Le prix public conseillé présenté en fin de vidéo est de 449€ TTC, avec le chargeur 65W GaN et la coque de protection inclus dans le pack.",
        evidence: "Énoncé vocal à 02:15 et incrustation tarifaire OCR à 02:18.",
        timestampRange: "02:15 - 02:25",
        source: video.filename,
        confidence: 0.97,
        ragCitations: [
          {
            source: video.filename,
            document: "Vidéo Démonstration EcoPhone X (Clôture Commerciale)",
            evidence: "Prix de lancement : 449€ TTC pack complet.",
            confidence: 0.97,
            citation: "EcoPhone_X_demo.mp4 @ 02:18",
          },
        ],
      };
    }

    if (lower.includes('rayon') || lower.includes('shelf') || lower.includes('rupture') || lower.includes('stock')) {
      return {
        query: question,
        answer: "La vidéo de surveillance magasin détecte un plateau présentoir entièrement vide sur l'étagère centrale au niveau du SKU-PHO-001 (EcoPhone X).",
        evidence: "Détection visuelle Store Vision Agent à 01:15 avec étiquette OCR lue.",
        timestampRange: "01:10 - 01:25",
        source: video.filename,
        confidence: 0.96,
        ragCitations: [
          {
            source: video.filename,
            document: "Store Surveillance Stream Aisle 04",
            evidence: "Rupture de rayon constatée sur EcoPhone X. 0 unités en rayon.",
            confidence: 0.96,
            citation: "Store_Aisle_Camera_04.mp4 @ 01:15",
          },
        ],
      };
    }

    // Default honest no-evidence fallback (RULE 003 / RULE 008)
    return {
      query: question,
      answer: "Je n'ai pas trouvé de preuve vidéo suffisamment fiable et horodatée pour répondre avec certitude à cette question précise.",
      evidence: "Aucun segment audio ni détection visuelle n'a dépassé le seuil de confiance de 80%.",
      timestampRange: "N/A",
      source: video.filename,
      confidence: 0.35,
      ragCitations: [],
    };
  },

  ragIndex(videoId: string): VideoRagChunk[] {
    const existing = ragChunksMap.get(videoId);
    if (existing) return existing;

    const transcript = this.getTranscript(videoId);
    const video = this.getVideo(videoId) || SAMPLE_VIDEOS[0];

    const chunks: VideoRagChunk[] = transcript.map((t, index) => ({
      id: `VRAG-${videoId}-${index + 1}`,
      videoId,
      timestampRange: `${t.timestampStart} - ${t.timestampEnd}`,
      text: t.text,
      visualObservation: `Observation frame à ${t.timestampStart} confirmée par OCR.`,
      source: `${video.filename} [${t.timestampStart}–${t.timestampEnd}]`,
      relevanceScore: 0.95,
      metadata: {
        agent: 'Video RAG Indexer',
        confidence: t.confidence,
      },
    }));

    ragChunksMap.set(videoId, chunks);
    return chunks;
  },

  triggerWorkflow(payload: {
    videoId: string;
    actionType: 'RESTOCK_TASK' | 'CATALOG_ENRICHMENT' | 'PRICE_SYNC' | 'AISLE_CLEARANCE';
    targetSku?: string;
    notes?: string;
  }) {
    const video = this.getVideo(payload.videoId) || SAMPLE_VIDEOS[0];
    const executionId = `EVO-VID-${Date.now().toString(36).toUpperCase()}`;
    const timestamp = new Date().toISOString();

    const auditString = `${executionId}-${payload.videoId}-${payload.actionType}-${timestamp}`;
    const sha256Hash = crypto.createHash('sha256').update(auditString).digest('hex');

    return {
      executionId,
      status: 'EXECUTED_SUCCESSFULLY',
      workflowType: payload.actionType,
      sourceVideo: video.filename,
      timestamp,
      sha256Hash,
      dispatchChannel: 'Evolus Workflow Engine',
      summary: `Action déclenchée depuis la preuve vidéo : ${payload.actionType} sur ${payload.targetSku || 'SKU-PHO-001'}.`,
    };
  },
};
