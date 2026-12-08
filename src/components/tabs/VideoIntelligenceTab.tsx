import React, { useState, useEffect } from 'react';
import { useNexus } from '../../context/NexusContext';
import {
  VideoAsset,
  VideoTranscriptSegment,
  VideoOcrDetection,
  VideoFrameAnalysis,
  VideoEvidenceItem,
  VideoRagChunk,
  VideoQueryResponse,
} from '../../types/nexus';
import {
  Video,
  Play,
  Upload,
  Clock,
  Search,
  Eye,
  FileText,
  ShieldCheck,
  Zap,
  Sparkles,
  Layers,
  Activity,
  AlertTriangle,
  CheckCircle2,
  Send,
  Sliders,
  Maximize2,
  Lock,
  ArrowRight,
  Database,
  Radio,
} from 'lucide-react';

export const VideoIntelligenceTab: React.FC = () => {
  const { amdInfo, demoMode, openWhyModal } = useNexus();

  const [videos, setVideos] = useState<VideoAsset[]>([]);
  const [selectedVideoId, setSelectedVideoId] = useState<string>('VID-ECOPHONE-X');
  const [activeSubTab, setActiveSubTab] = useState<
    'overview' | 'transcript' | 'ocr' | 'vision' | 'timeline' | 'qa' | 'rag' | 'agents' | 'workflow' | 'privacy'
  >('overview');

  const [transcript, setTranscript] = useState<VideoTranscriptSegment[]>([]);
  const [ocrDetections, setOcrDetections] = useState<VideoOcrDetection[]>([]);
  const [frameAnalyses, setFrameAnalyses] = useState<VideoFrameAnalysis[]>([]);
  const [evidenceList, setEvidenceList] = useState<VideoEvidenceItem[]>([]);
  const [timelineEvents, setTimelineEvents] = useState<any[]>([]);

  // Q&A State
  const [userQuery, setUserQuery] = useState('');
  const [qaLoading, setQaLoading] = useState(false);
  const [qaResponse, setQaResponse] = useState<VideoQueryResponse | null>(null);

  // Workflow Trigger State
  const [workflowStatus, setWorkflowStatus] = useState<any | null>(null);
  const [workflowExecuting, setWorkflowExecuting] = useState(false);

  // Load Video Data
  useEffect(() => {
    fetch('/api/video')
      .then((r) => r.json())
      .then((d) => {
        if (d.videos) setVideos(d.videos);
      })
      .catch((e) => console.warn('Fetch videos error:', e));
  }, []);

  useEffect(() => {
    if (!selectedVideoId) return;

    // Load transcript
    fetch('/api/video/transcribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ videoId: selectedVideoId }),
    })
      .then((r) => r.json())
      .then((d) => setTranscript(d.segments || []));

    // Load OCR
    fetch('/api/video/ocr', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ videoId: selectedVideoId }),
    })
      .then((r) => r.json())
      .then((d) => setOcrDetections(d.detections || []));

    // Load Vision Frames
    fetch('/api/video/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ videoId: selectedVideoId }),
    })
      .then((r) => r.json())
      .then((d) => setFrameAnalyses(d.frames || []));

    // Load Evidence
    fetch(`/api/video/${selectedVideoId}/evidence`)
      .then((r) => r.json())
      .then((d) => setEvidenceList(d.evidence || []));

    // Load Timeline
    fetch(`/api/video/${selectedVideoId}/timeline`)
      .then((r) => r.json())
      .then((d) => setTimelineEvents(d.timeline || []));
  }, [selectedVideoId]);

  const selectedVideo = videos.find((v) => v.id === selectedVideoId) || videos[0];

  const handleAskQuestion = async (queryText?: string) => {
    const q = queryText || userQuery;
    if (!q.trim()) return;
    setQaLoading(true);

    try {
      const res = await fetch('/api/video/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ videoId: selectedVideoId, query: q }),
      });
      const data = await res.json();
      setQaResponse(data);
    } catch (e) {
      console.warn('QA Error:', e);
    } finally {
      setQaLoading(false);
    }
  };

  const handleTriggerEvolusFromVideo = async (actionType: any) => {
    setWorkflowExecuting(true);
    try {
      const res = await fetch('/api/video/workflow', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          videoId: selectedVideoId,
          actionType,
          targetSku: 'SKU-PHO-001',
          notes: 'Action déclenchée depuis la preuve horodatée Video Intelligence',
        }),
      });
      const data = await res.json();
      setWorkflowStatus(data);
    } catch (e) {
      console.warn('Workflow Error:', e);
    } finally {
      setWorkflowExecuting(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in font-sans">
      {/* Top Banner: Video Intelligence Positioning */}
      <div className="rounded-2xl border border-rose-500/30 bg-gradient-to-r from-slate-900 via-[#13192B] to-slate-900 p-6 shadow-xl relative overflow-hidden">
        <div className="absolute -right-8 -top-8 h-44 w-44 rounded-full bg-rose-600/10 blur-3xl pointer-events-none" />
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="rounded-md bg-rose-950 px-2.5 py-1 text-xs font-mono font-bold text-rose-400 border border-rose-800">
                NEXUS ONE V4 · VIDEO INTELLIGENCE ENGINE
              </span>
              <span className="rounded-md bg-indigo-950 px-2.5 py-1 text-xs font-mono text-indigo-300 border border-indigo-800">
                VISION MODE: {selectedVideo?.visionMode || 'DEMO'}
              </span>
              <span className="rounded-md bg-slate-800 px-2.5 py-1 text-xs font-mono text-slate-300">
                AMD ROCm Pipeline
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white">
              Transformer la Vidéo en Connaissance, Décisions et Actions Opérationnelles
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-400 max-w-3xl">
              NEXUS ONE ne se contente pas de lire du texte : il ingère les flux vidéo, extrait l’audio, transcrit, lit l’OCR, échantillonne les frames et scelle chaque observation dans le registre RAG avant d'actionner Evolus.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start lg:self-center">
            <button
              onClick={() => handleAskQuestion('Quelle garantie est mentionnée dans cette vidéo ?')}
              className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-rose-600 to-red-700 hover:from-rose-500 hover:to-red-600 px-3.5 py-2 text-xs font-bold text-white shadow-lg shadow-rose-950 transition-all"
            >
              <Sparkles className="h-4 w-4" />
              <span>Tester Q&A Vidéo</span>
            </button>
          </div>
        </div>
      </div>

      {/* Video Selector & Sample Ingestion Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {videos.map((vid) => (
          <div
            key={vid.id}
            onClick={() => {
              setSelectedVideoId(vid.id);
              setQaResponse(null);
              setWorkflowStatus(null);
            }}
            className={`cursor-pointer rounded-xl border p-4 transition-all ${
              selectedVideoId === vid.id
                ? 'border-rose-500 bg-slate-900/90 shadow-lg shadow-rose-950/40 ring-1 ring-rose-500'
                : 'border-slate-800 bg-slate-900/40 hover:border-slate-700 hover:bg-slate-900/70'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-bold uppercase">
                {vid.category.replace('_', ' ')}
              </span>
              <span className="text-[10px] font-mono text-slate-500">{vid.durationSeconds}s · {vid.resolution.split(' ')[0]}</span>
            </div>
            <h3 className="text-xs font-bold text-white line-clamp-1">{vid.title}</h3>
            <p className="text-[11px] font-mono text-slate-400 mt-1">{vid.filename}</p>
          </div>
        ))}
      </div>

      {/* Main Studio Workspace: Player + Evidence Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Video Mock Player & Real-Time Bounding Boxes (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-slate-800 bg-[#0E1322] p-4 shadow-xl">
            <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-950 border border-slate-800 flex items-center justify-center group">
              <img
                src={selectedVideo?.url}
                alt={selectedVideo?.title}
                className="w-full h-full object-cover opacity-60"
              />

              {/* Simulated Computer Vision Overlays */}
              <div className="absolute inset-0 p-4 pointer-events-none flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-md text-[10px] font-mono text-emerald-400 border border-emerald-500/40">
                    <Radio className="h-3 w-3 animate-pulse" />
                    <span>ANALYSE TEMPS RÉEL : ROCm ACTIVE</span>
                  </div>
                  <div className="bg-black/70 backdrop-blur-md px-2 py-1 rounded-md text-[10px] font-mono text-slate-300">
                    {selectedVideo?.durationSeconds}s / 30 FPS
                  </div>
                </div>

                {/* Detected Bounding Box Tag */}
                <div className="self-center border-2 border-dashed border-rose-500 bg-rose-600/10 px-4 py-2 rounded-lg text-center backdrop-blur-sm animate-pulse">
                  <span className="text-[11px] font-mono font-bold text-white block">
                    {selectedVideo?.category === 'store_aisle'
                      ? '⚠️ RUPTURE DÉTECTÉE (ÉTAGÈRE CENTRALE)'
                      : '✅ PRODUIT IDENTIFIÉ : ECOPHONE X (48H)'}
                  </span>
                  <span className="text-[9px] font-mono text-rose-300">Confiance : 98.4% · OCR Scellé</span>
                </div>

                <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 bg-black/60 px-2 py-1 rounded">
                  <span>Codecs: {selectedVideo?.metadata.codec}</span>
                  <span>Audio: {selectedVideo?.metadata.hasAudio ? 'Piste Stéréo Présente' : 'Flux Visuel Pur'}</span>
                </div>
              </div>
            </div>

            {/* Video Controls & Metas */}
            <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-3 text-xs">
              <div className="flex items-center gap-2">
                <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                <span className="font-mono text-slate-300 text-[11px]">Pipeline Vision Synchronisé</span>
              </div>
              <div className="flex items-center gap-1 font-mono text-[10px] text-slate-500">
                <span>{selectedVideo?.sizeBytes ? `${(selectedVideo.sizeBytes / 1000000).toFixed(1)} MB` : '32 MB'}</span>
              </div>
            </div>
          </div>

          {/* Quick Evidence Card */}
          <div className="rounded-2xl border border-slate-800 bg-[#0E1322] p-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-rose-400" />
              <span>Preuves Clés Horodatées</span>
            </h4>
            <div className="space-y-2">
              {evidenceList.map((ev) => (
                <div
                  key={ev.id}
                  className="rounded-xl border border-slate-800 bg-slate-900/60 p-2.5 text-xs hover:border-slate-700 transition-colors"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-[10px] text-rose-400 font-bold bg-rose-950/60 px-1.5 py-0.5 rounded border border-rose-800/40">
                      {ev.timestampRange}
                    </span>
                    <span className="text-[10px] font-mono text-emerald-400">{(ev.confidence * 100).toFixed(0)}% Confiance</span>
                  </div>
                  <h5 className="font-semibold text-slate-200">{ev.title}</h5>
                  <p className="text-[11px] text-slate-400 mt-0.5">{ev.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Deep Multimodal Intelligence Studio (7 cols) */}
        <div className="lg:col-span-7 flex flex-col space-y-4">
          {/* Sub Navigation Bar */}
          <div className="flex items-center gap-1.5 overflow-x-auto border-b border-slate-800 pb-2 no-scrollbar">
            {[
              { id: 'overview', label: 'Vue d’Ensemble', icon: Activity },
              { id: 'timeline', label: 'Timeline Horodatée', icon: Clock },
              { id: 'qa', label: 'Ask This Video', icon: Search },
              { id: 'transcript', label: 'Transcription', icon: FileText },
              { id: 'ocr', label: 'OCR In-Vidéo', icon: Layers },
              { id: 'vision', label: 'Frame Analysis', icon: Eye },
              { id: 'rag', label: 'Video → RAG', icon: Database },
              { id: 'workflow', label: 'Action Evolus', icon: Zap },
              { id: 'privacy', label: 'Vie Privée', icon: Lock },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveSubTab(tab.id as any)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium whitespace-nowrap transition-colors ${
                    activeSubTab === tab.id
                      ? 'bg-rose-600 text-white shadow-sm shadow-rose-950 font-bold'
                      : 'bg-slate-900/60 text-slate-400 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Sub-Tab 1: Overview */}
          {activeSubTab === 'overview' && (
            <div className="rounded-2xl border border-slate-800 bg-[#0E1322] p-5 space-y-4 flex-1">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-rose-400" />
                <span>Rapport d'Intelligence Vidéo Multimodale</span>
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
                  <span className="text-[10px] font-mono text-slate-400 uppercase">Segments Transcrits</span>
                  <p className="text-base font-bold text-white mt-1">{transcript.length}</p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
                  <span className="text-[10px] font-mono text-slate-400 uppercase">Détections OCR</span>
                  <p className="text-base font-bold text-white mt-1">{ocrDetections.length}</p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
                  <span className="text-[10px] font-mono text-slate-400 uppercase">Frames Échantillonnées</span>
                  <p className="text-base font-bold text-white mt-1">{selectedVideo?.metadata.framesSampledCount || 36}</p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
                  <span className="text-[10px] font-mono text-slate-400 uppercase">Preuves Certifiées</span>
                  <p className="text-base font-bold text-rose-400 mt-1">{evidenceList.length}</p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-2">
                <h4 className="text-xs font-mono font-bold text-slate-300">Observation Opérationnelle Centrale :</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {selectedVideo?.category === 'product_demo'
                    ? 'Le flux vidéo prouve de manière irréfutable une autonomie de 48 heures (Audio 00:18) et une garantie constructeur mondiale de 3 ans avec échange express 48h (Audio 01:42 & OCR 01:45). Ces éléments ont été automatiquement ingérés dans le RAG sans intervention manuelle.'
                    : 'Le flux de vidéosurveillance a détecté une anomalie de rupture sur le présentoir central du rayon téléphonie (Frame 01:15, 0 unités sur le présentoir). Le Store Video Agent prépare un ordre de réassortiment vers la réserve (24 unités en stock).'}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-slate-800 pt-3">
                <span className="text-xs font-mono text-slate-400">Constitution NEXUS : Règles 008, 009 & 010 appliquées</span>
                <button
                  onClick={() => openWhyModal('ACT-SHOPPING-001')}
                  className="text-xs font-mono text-amber-400 hover:underline"
                >
                  Voir l'audit explicatif →
                </button>
              </div>
            </div>
          )}

          {/* Sub-Tab 2: Interactive Timeline */}
          {activeSubTab === 'timeline' && (
            <div className="rounded-2xl border border-slate-800 bg-[#0E1322] p-5 space-y-4 flex-1">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Clock className="h-4 w-4 text-rose-400" />
                  <span>Ligne de Temps des Événements Vidéo</span>
                </h3>
                <span className="text-[11px] font-mono text-slate-400">00:00 ➔ 03:00</span>
              </div>

              <div className="relative pl-6 space-y-4 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
                {timelineEvents.map((evt, idx) => (
                  <div key={idx} className="relative group">
                    <div
                      className={`absolute -left-6 top-1.5 h-3 w-3 rounded-full border-2 bg-slate-900 transition-all ${
                        evt.type === 'evidence'
                          ? 'border-rose-500 bg-rose-500 scale-125'
                          : evt.type === 'ocr'
                          ? 'border-amber-400'
                          : 'border-indigo-400'
                      }`}
                    />
                    <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 hover:border-slate-700 transition-colors">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-mono text-[10px] font-bold text-rose-400">{evt.timestamp}</span>
                        <span className="text-[10px] font-mono text-slate-500 uppercase">{evt.type}</span>
                      </div>
                      <h4 className="text-xs font-semibold text-white">{evt.title}</h4>
                      <p className="text-[11px] text-slate-400 mt-1">{evt.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Sub-Tab 3: Ask This Video Q&A */}
          {activeSubTab === 'qa' && (
            <div className="rounded-2xl border border-slate-800 bg-[#0E1322] p-5 space-y-4 flex-1 flex flex-col">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <Search className="h-4 w-4 text-rose-400" />
                    <span>Interrogation Sémantique Vidéo ("Ask This Video")</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Interrogez la vidéo comme un document : réponses ancrées avec citations d'intervalle temporel.
                  </p>
                </div>
              </div>

              {/* Suggestions */}
              <div className="flex flex-wrap gap-2 text-xs">
                {[
                  'Quelle garantie est mentionnée dans cette vidéo ?',
                  'Quelle est l’autonomie de la batterie annoncée ?',
                  'Quel est le prix public de lancement ?',
                  'Y a-t-il une anomalie ou rupture constatée ?',
                ].map((promptText, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setUserQuery(promptText);
                      handleAskQuestion(promptText);
                    }}
                    className="text-[11px] font-mono rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1 text-slate-300 hover:border-rose-500 hover:text-white transition-colors"
                  >
                    💬 {promptText}
                  </button>
                ))}
              </div>

              {/* Query Input */}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={userQuery}
                  onChange={(e) => setUserQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAskQuestion()}
                  placeholder="Posez une question sur la vidéo..."
                  className="flex-1 rounded-xl bg-slate-900 border border-slate-800 px-4 py-2 text-xs text-white placeholder-slate-500 focus:border-rose-500 focus:outline-none"
                />
                <button
                  onClick={() => handleAskQuestion()}
                  disabled={qaLoading}
                  className="rounded-xl bg-rose-600 hover:bg-rose-500 disabled:opacity-50 px-4 py-2 text-xs font-bold text-white flex items-center gap-1.5 transition-colors"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Interroger</span>
                </button>
              </div>

              {/* QA Response Card */}
              {qaLoading && (
                <div className="rounded-xl border border-slate-800 bg-slate-950 p-6 text-center text-xs font-mono text-slate-400 animate-pulse">
                  Recherche sémantique multimodale dans les frames et la transcription...
                </div>
              )}

              {qaResponse && !qaLoading && (
                <div className="rounded-xl border border-rose-500/40 bg-slate-950 p-4 space-y-3 animate-fade-in">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="font-mono text-[10px] text-rose-400 font-bold">RÉPONSE VALIDÉE PAR EVIDENCE</span>
                    <span className="font-mono text-[10px] text-emerald-400">Confiance : {(qaResponse.confidence * 100).toFixed(0)}%</span>
                  </div>

                  <p className="text-xs text-slate-200 font-medium leading-relaxed">{qaResponse.answer}</p>

                  <div className="rounded-lg bg-slate-900/80 p-2.5 text-[11px] font-mono space-y-1 border border-slate-800">
                    <div className="text-slate-400">
                      <span className="text-slate-500">Intervalle temporel :</span>{' '}
                      <span className="text-amber-300 font-bold">{qaResponse.timestampRange}</span>
                    </div>
                    <div className="text-slate-400">
                      <span className="text-slate-500">Preuve extraite :</span> {qaResponse.evidence}
                    </div>
                    <div className="text-slate-400">
                      <span className="text-slate-500">Fichier source :</span> {qaResponse.source}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Sub-Tab 4: Transcript */}
          {activeSubTab === 'transcript' && (
            <div className="rounded-2xl border border-slate-800 bg-[#0E1322] p-5 space-y-3 flex-1 overflow-y-auto max-h-96">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-bold text-white">Transcription Intégrale de la Piste Audio</h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                  TRANSCRIPTION SIMULATED
                </span>
              </div>
              {transcript.map((t) => (
                <div key={t.id} className="rounded-xl border border-slate-800 bg-slate-900/40 p-3 text-xs">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-[10px] text-rose-400 font-bold">{t.timestampStart} - {t.timestampEnd}</span>
                    <span className="font-mono text-[10px] text-slate-500">{t.speaker}</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed">{t.text}</p>
                </div>
              ))}
            </div>
          )}

          {/* Sub-Tab 5: OCR In-Video */}
          {activeSubTab === 'ocr' && (
            <div className="rounded-2xl border border-slate-800 bg-[#0E1322] p-5 space-y-3 flex-1 overflow-y-auto max-h-96">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-bold text-white">Détection Textuelle OCR dans les Images</h3>
                <span className="text-[10px] font-mono text-emerald-400">4 Éléments Reconnus</span>
              </div>
              {ocrDetections.map((o) => (
                <div key={o.id} className="rounded-xl border border-slate-800 bg-slate-900/40 p-3 text-xs">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-[10px] text-amber-400 font-bold">Frame @ {o.timestamp}</span>
                    <span className="text-[10px] font-mono text-slate-400 uppercase bg-slate-800 px-1.5 py-0.5 rounded">
                      {o.category}
                    </span>
                  </div>
                  <p className="text-slate-200 font-mono text-xs">{o.detectedText}</p>
                </div>
              ))}
            </div>
          )}

          {/* Sub-Tab 6: Frame Analysis */}
          {activeSubTab === 'vision' && (
            <div className="rounded-2xl border border-slate-800 bg-[#0E1322] p-5 space-y-3 flex-1 overflow-y-auto max-h-96">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-bold text-white">Échantillonnage de Frames & Computer Vision</h3>
                <span className="text-[10px] font-mono text-indigo-400">1 Frame / 5s</span>
              </div>
              {frameAnalyses.map((f) => (
                <div key={f.id} className="rounded-xl border border-slate-800 bg-slate-900/40 p-3 text-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-rose-400 font-bold">Frame @ {f.timestamp}</span>
                    <span className="text-[10px] font-mono text-emerald-400">{(f.confidence * 100).toFixed(0)}% Confiance</span>
                  </div>
                  <p className="text-slate-300">{f.sceneDescription}</p>
                  <div className="flex flex-wrap gap-1">
                    {f.objectsDetected.map((obj, i) => (
                      <span key={i} className="text-[9px] font-mono bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded">
                        #{obj}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Sub-Tab 7: Video -> RAG */}
          {activeSubTab === 'rag' && (
            <div className="rounded-2xl border border-slate-800 bg-[#0E1322] p-5 space-y-4 flex-1">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <Database className="h-4 w-4 text-rose-400" />
                    <span>Indexation Automatique Vidéo ➔ RAG</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Chaque minute de vidéo est segmentée, enrichie par OCR et indexée dans la mémoire vectorielle.
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="rounded-xl border border-slate-800 bg-slate-950 p-3 text-xs font-mono space-y-1">
                  <div className="text-rose-400 font-bold">VRAG-ECOPHONE-X-01 [00:18 - 00:35]</div>
                  <div className="text-slate-300">
                    "Batterie certifiée 5000 mAh avec 48 heures d'autonomie continue. Châssis aluminium recyclé."
                  </div>
                  <div className="text-slate-500 text-[10px]">Source: EcoPhone_X_demo.mp4 · Confiance: 0.98</div>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-950 p-3 text-xs font-mono space-y-1">
                  <div className="text-rose-400 font-bold">VRAG-ECOPHONE-X-02 [01:42 - 01:58]</div>
                  <div className="text-slate-300">
                    "Garantie internationale de 3 ans avec remplacement express sous 48 heures dans 80+ pays."
                  </div>
                  <div className="text-slate-500 text-[10px]">Source: EcoPhone_X_demo.mp4 · Confiance: 0.99</div>
                </div>
              </div>
            </div>
          )}

          {/* Sub-Tab 8: Action Evolus */}
          {activeSubTab === 'workflow' && (
            <div className="rounded-2xl border border-slate-800 bg-[#0E1322] p-5 space-y-4 flex-1">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Zap className="h-4 w-4 text-rose-400" />
                  <span>Déclencheur d'Action Opérationnelle Evolus</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Une observation vidéo certifiée peut déclencher immédiatement un DAG Evolus audité.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={() => handleTriggerEvolusFromVideo('RESTOCK_TASK')}
                  disabled={workflowExecuting}
                  className="rounded-xl border border-slate-700 bg-slate-900/60 p-4 text-left hover:border-rose-500 transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-mono text-rose-400 font-bold">SCÉNARIO MAGASIN</span>
                    <h4 className="text-xs font-bold text-white mt-1">Générer Ordre de Réassort Rayon</h4>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Déclenché suite à la détection de rayon vide sur le présentoir Aisle 4.
                    </p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-mono text-rose-400 font-bold">
                    Exécuter via Evolus →
                  </span>
                </button>

                <button
                  onClick={() => handleTriggerEvolusFromVideo('CATALOG_ENRICHMENT')}
                  disabled={workflowExecuting}
                  className="rounded-xl border border-slate-700 bg-slate-900/60 p-4 text-left hover:border-rose-500 transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-mono text-emerald-400 font-bold">SCÉNARIO PRODUIT</span>
                    <h4 className="text-xs font-bold text-white mt-1">Enrichir la Fiche Catalogue</h4>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Met à jour les attributs ERP avec les spécifications de la garantie 3 ans extraites de la vidéo.
                    </p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400 font-bold">
                    Exécuter via Evolus →
                  </span>
                </button>
              </div>

              {workflowStatus && (
                <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-4 text-xs font-mono space-y-2 animate-fade-in">
                  <div className="flex items-center justify-between">
                    <span className="text-emerald-400 font-bold">✅ ACTION EVOLUS EXÉCUTÉE & SCELLÉE</span>
                    <span className="text-slate-400 text-[10px]">{workflowStatus.executionId}</span>
                  </div>
                  <p className="text-slate-300">{workflowStatus.summary}</p>
                  <div className="text-[10px] text-slate-500 break-all">
                    Empreinte SHA-256 : {workflowStatus.sha256Hash}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Sub-Tab 9: Privacy */}
          {activeSubTab === 'privacy' && (
            <div className="rounded-2xl border border-slate-800 bg-[#0E1322] p-5 space-y-4 flex-1">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Lock className="h-4 w-4 text-rose-400" />
                  <span>Politique de Confidentialité & Protection Visuelle</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Conformité stricte aux Règles 008, 009 et 010 de la Constitution NEXUS ONE.
                </p>
              </div>

              <div className="space-y-2.5 text-xs text-slate-300">
                <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 space-y-1">
                  <h4 className="font-bold text-rose-400 font-mono">RULE 008 : Traçabilité Horodatée Obligatoire</h4>
                  <p className="text-slate-400">
                    Toute affirmation commerciale déduite d'un enregistrement vidéo doit pointer vers un horodatage précis (seconde de début / seconde de fin).
                  </p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 space-y-1">
                  <h4 className="font-bold text-amber-400 font-mono">RULE 009 : Interdiction des Hallucinations Visuelles</h4>
                  <p className="text-slate-400">
                    Toute détection inférieure à 85% de confiance est marquée "UNVERIFIED" et soumise à une double vérification humaine.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 space-y-1">
                  <h4 className="font-bold text-emerald-400 font-mono">RULE 010 : Masquage Automatique des Données Sensibles</h4>
                  <p className="text-slate-400">
                    Les visages des clients en magasin et les zones de caisse font l'objet d'un floutage géométrique avant enregistrement dans les logs d'audit.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
