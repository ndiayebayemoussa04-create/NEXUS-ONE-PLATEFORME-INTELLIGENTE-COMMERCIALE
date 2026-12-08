import React, { useState } from 'react';
import { useNexus } from '../../context/NexusContext';
import {
  Camera,
  AlertTriangle,
  Users,
  Clock,
  Scan,
  CheckCircle,
  Play,
  ArrowRight,
  Maximize2,
  RefreshCw,
  BellRing,
  Accessibility,
  Check,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';

export const StoreVisionTab: React.FC = () => {
  const { cameraFeeds, executeWorkflow, speakText, accessibilityMetric } = useNexus();

  const [selectedCamId, setSelectedCamId] = useState<string>('cam-01');
  const [isSimulatingAlert, setIsSimulatingAlert] = useState(false);
  const [restockAlertTriggered, setRestockAlertTriggered] = useState(false);
  const [selectedDetectionType, setSelectedDetectionType] = useState<
    'empty_shelf' | 'misplaced_product' | 'accessibility_obstruction' | 'queue_bottleneck'
  >('empty_shelf');

  const activeCam = cameraFeeds.find((c) => c.id === selectedCamId) || cameraFeeds[0];

  const handleTriggerVisionRestock = async () => {
    setIsSimulatingAlert(true);
    const label =
      selectedDetectionType === 'empty_shelf'
        ? 'Rupture de facing rayon'
        : selectedDetectionType === 'misplaced_product'
        ? 'Produit mal placé (Anomalie Merchandising)'
        : selectedDetectionType === 'accessibility_obstruction'
        ? 'Obstacle allée PMR détecté'
        : 'Affluence caisse détectée';

    speakText(`Alerte vision confirmée : ${label}. Déclenchement de l'action Store Agent.`);

    await executeWorkflow('wf-02', {
      cameraId: activeCam.id,
      cameraName: activeCam.name,
      location: activeCam.location,
      detectionType: selectedDetectionType,
      detectionLabel: label,
      skuTarget: 'NX-AUDIO-902',
      confidence: 0.94,
    });

    setRestockAlertTriggered(true);
    setIsSimulatingAlert(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-white">Store Agent · Computer Vision & Retail Accessibility</h2>
            <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-800/40">
              Piliers 8 & 10
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Analyse optique en temps réel : rayons vides, anomalies merchandising, flux caisse et conformité accessibilité PMR.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-ping"></span>
          <span className="text-xs font-mono text-slate-300">
            3 Caméras Actives · YOLOv10 / ROCm Vision Core
          </span>
        </div>
      </div>

      {/* Concept Section 10: Retail Accessibility Score Banner */}
      <div className="rounded-xl border border-indigo-900/40 bg-gradient-to-r from-[#11162B] via-slate-900 to-slate-900 p-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
              <Accessibility className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  NEXUS Retail Accessibility Score (Section 10)
                </span>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                  Certifié PMR & Web
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Mesure continue de l'inclusivité du point de vente physique (allées, caisses) et numérique (WCAG AAA).
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono">
            <div className="text-center px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-400 block">Score Global</span>
              <span className="text-base font-bold text-emerald-400">{accessibilityMetric.overallScore} / 100</span>
            </div>
            <div className="text-center px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-400 block">Largeur Allées</span>
              <span className="text-sm font-bold text-indigo-300">{accessibilityMetric.physicalAisleWidthMeters} m (&gt; 1.20m)</span>
            </div>
            <div className="text-center px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 hidden md:block">
              <span className="text-[10px] text-slate-400 block">Contraste Web</span>
              <span className="text-sm font-bold text-slate-200">{accessibilityMetric.wcagContrastRatio}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Vision Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Live Camera Screen with Bounding Boxes */}
        <div className="lg:col-span-2 space-y-4">
          {/* Camera Selector Tabs */}
          <div className="flex items-center gap-2">
            {cameraFeeds.map((cam) => (
              <button
                key={cam.id}
                onClick={() => setSelectedCamId(cam.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                  selectedCamId === cam.id
                    ? 'bg-rose-600 text-white font-semibold shadow-md'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                <Camera className="h-3.5 w-3.5" />
                <span>{cam.name.split('(')[0]}</span>
                {cam.status === 'alert' && (
                  <span className="h-2 w-2 rounded-full bg-rose-400 animate-pulse"></span>
                )}
              </button>
            ))}
          </div>

          {/* Screen Monitor */}
          <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-slate-700 bg-slate-950 shadow-2xl flex items-center justify-center">
            {/* Background Simulated Store Image */}
            <div
              className="absolute inset-0 bg-cover bg-center opacity-40 filter contrast-125"
              style={{
                backgroundImage:
                  selectedCamId === 'cam-01'
                    ? `url('https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=1200&q=80')`
                    : selectedCamId === 'cam-02'
                    ? `url('https://images.unsplash.com/photo-1555421689-491a97ff2040?w=1200&q=80')`
                    : `url('https://images.unsplash.com/photo-1580828343064-fde4fc206bc6?w=1200&q=80')`,
              }}
            />

            {/* Video overlay tech scanlines */}
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

            {/* Top HUD Stats */}
            <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-emerald-400 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-emerald-900/40">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-rose-500 animate-pulse"></span>
                  LIVE REC [00:14:28]
                </span>
                <span>{activeCam.name}</span>
                <span className="text-slate-400">FPS: {activeCam.fps}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <span>Région: {activeCam.location}</span>
              </div>
            </div>

            {/* Bounding Boxes Layer */}
            {activeCam.detectedObjects.map((obj) => (
              <div
                key={obj.id}
                style={{
                  left: `${obj.bbox[0]}%`,
                  top: `${obj.bbox[1]}%`,
                  width: `${obj.bbox[2]}%`,
                  height: `${obj.bbox[3]}%`,
                }}
                className={`absolute border-2 transition-all flex flex-col justify-between p-1.5 ${
                  obj.type === 'empty_shelf'
                    ? 'border-rose-500 bg-rose-500/15 shadow-lg shadow-rose-950 animate-pulse'
                    : obj.type === 'queue_bottleneck'
                    ? 'border-amber-400 bg-amber-500/15'
                    : 'border-emerald-500 bg-emerald-500/10'
                }`}
              >
                {/* Tag label */}
                <div
                  className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded inline-block self-start backdrop-blur-md ${
                    obj.type === 'empty_shelf'
                      ? 'bg-rose-600 text-white'
                      : obj.type === 'queue_bottleneck'
                      ? 'bg-amber-500 text-black'
                      : 'bg-emerald-600 text-white'
                  }`}
                >
                  {obj.label} · Confiance: {Math.round(obj.confidence * 100)}%
                </div>

                <div className="text-[9px] font-mono text-white/80 self-end">
                  [BBOX: {obj.bbox.join(',')}]
                </div>
              </div>
            ))}

            {/* Bottom HUD */}
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-800 text-slate-300">
              <div className="flex items-center gap-4">
                <span>Temps Présence Moyen: <strong className="text-white">{activeCam.dwellTimeAvgSeconds}s</strong></span>
                <span>Densité d'affluence: <strong className="text-amber-400">{activeCam.congestionScore}%</strong></span>
              </div>
              <div className="text-emerald-400">YOLOv10 / ROCm Vision Core</div>
            </div>
          </div>
        </div>

        {/* Right Col: Store Agent Autonomous Action Dispatcher */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Scan className="h-4 w-4 text-emerald-400" />
                Intervention Store Agent
              </h3>
              <span className="text-[10px] font-mono text-rose-400 bg-rose-950 px-2 py-0.5 rounded border border-rose-900">
                Action Optique
              </span>
            </div>

            {/* Anomaly selector */}
            <div className="space-y-2">
              <label className="block text-xs font-medium text-slate-300">
                Type d'anomalie détectée par la caméra :
              </label>
              <select
                value={selectedDetectionType}
                onChange={(e) => setSelectedDetectionType(e.target.value as any)}
                className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-xs font-mono text-white focus:border-rose-500 focus:outline-none"
              >
                <option value="empty_shelf">1. Rayon vide (Facing = 0 unité)</option>
                <option value="misplaced_product">2. Produit mal placé (Anomalie Merchandising)</option>
                <option value="accessibility_obstruction">3. Obstruction allée PMR (Accessibilité &lt; 1.20m)</option>
                <option value="queue_bottleneck">4. File d'attente caisse saturée (&gt; 4 clients)</option>
              </select>
            </div>

            <div className="rounded-lg bg-slate-950 border border-slate-800 p-3.5 space-y-2 text-xs">
              <span className="text-[10px] font-mono uppercase text-slate-400 block">
                Diagnostic Temps Réel
              </span>
              <p className="text-slate-200 leading-relaxed">
                {selectedDetectionType === 'empty_shelf'
                  ? 'Facing vide persistant (> 180s) sur l’étagère Audio A-03. SKU concerné : NX-AUDIO-902.'
                  : selectedDetectionType === 'misplaced_product'
                  ? 'Un casque a été déposé dans le rayon accessoires. Remise en place requise.'
                  : selectedDetectionType === 'accessibility_obstruction'
                  ? 'Un carton de livraison obstrue l’allée principale PMR. Dégagement immédiat ordonné.'
                  : 'File d’attente supérieure à 4 personnes depuis 3 minutes. Ordre d’ouverture Caisse 2.'}
              </p>
              <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px]">
                <span className="text-slate-400">Stock Réserve ERP :</span>
                <span className="font-bold text-emerald-400 font-mono">42 unités disponibles</span>
              </div>
            </div>

            {/* Restock Workflow Preview */}
            <div className="space-y-2 text-xs">
              <span className="text-[10px] font-mono uppercase text-slate-400 block">
                Chaîne d'Action Autonome
              </span>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-slate-300">
                  <CheckCircle className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Détection optique validée (Confiance 94%)</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <CheckCircle className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Requête stock réserve ERP vérifiée (OK)</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <CheckCircle className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Dispatch push sur terminal employé #04</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Button */}
          <div className="pt-4 border-t border-slate-800">
            <button
              onClick={handleTriggerVisionRestock}
              disabled={isSimulatingAlert}
              className="w-full flex items-center justify-center gap-2 rounded-lg bg-rose-600 hover:bg-rose-500 disabled:opacity-50 py-3 text-xs font-bold text-white shadow-lg shadow-rose-950 transition-colors"
            >
              <BellRing className="h-4 w-4" />
              <span>
                {isSimulatingAlert
                  ? 'Déclenchement du réassort...'
                  : restockAlertTriggered
                  ? 'Ordre Magasin Transmis (WF-02)'
                  : 'Déclencher Alerte Store Agent (WF-02)'}
              </span>
            </button>
            <p className="text-[10px] text-center text-slate-500 mt-2">
              Déclenche le workflow Evolus WF-02 et notifie l'équipe réserve.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
