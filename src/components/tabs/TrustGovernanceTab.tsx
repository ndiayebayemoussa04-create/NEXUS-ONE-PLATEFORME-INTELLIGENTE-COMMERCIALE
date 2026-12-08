import React from 'react';
import { useNexus } from '../../context/NexusContext';
import {
  ShieldCheck,
  AlertTriangle,
  Lock,
  CheckCircle,
  XCircle,
  FileCheck,
  Eye,
  Sliders,
  Hash,
  ArrowRight,
} from 'lucide-react';

export const TrustGovernanceTab: React.FC = () => {
  const {
    trustRules,
    updateTrustRules,
    approvals,
    approveItem,
    rejectItem,
    auditLogs,
    amdInfo,
  } = useNexus();

  const pendingApprovals = approvals.filter((a) => a.status === 'pending');
  const pastApprovals = approvals.filter((a) => a.status !== 'pending');

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-white">Trust, Gouvernance & Human-in-the-Loop (HITL)</h2>
            <span className="text-[11px] font-mono text-amber-400 bg-amber-950/40 px-2 py-0.5 rounded border border-amber-800/40">
              Pilier 11
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Garde-fous de marge infranchissables, filtrage PII, bouclier anti-injections et validation humaine avant action critique.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-950/40 px-3 py-1.5 rounded-lg border border-emerald-900/40">
          <ShieldCheck className="h-4 w-4" />
          <span>Trust Shield Actif · Zéro Hallucination</span>
        </div>
      </div>

      {/* Guardrail Rules Configuration */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 space-y-4">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <Sliders className="h-4 w-4 text-amber-400" />
          Garde-Fous & Règles de Sécurité Déterministes
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          {/* Rule 1: Min Margin */}
          <div className="p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-200">Marge Brute Plancher</span>
              <span className="font-mono text-emerald-400 font-bold text-sm">
                {trustRules.minimumMarginPercent}%
              </span>
            </div>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              Interdit formellement aux agents de générer des promotions réduisant la marge en dessous de ce seuil.
            </p>
            <input
              type="range"
              min="10"
              max="35"
              value={trustRules.minimumMarginPercent}
              onChange={(e) => updateTrustRules({ minimumMarginPercent: Number(e.target.value) })}
              className="w-full accent-rose-600 cursor-pointer"
            />
          </div>

          {/* Rule 2: Max Autonomous Discount */}
          <div className="p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-200">Plafond Remise Autonome</span>
              <span className="font-mono text-amber-400 font-bold text-sm">
                {trustRules.maxAutonomousDiscount}%
              </span>
            </div>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              Toute remise supérieure est immédiatement suspendue et dirigée vers la file de validation humaine.
            </p>
            <input
              type="range"
              min="15"
              max="45"
              value={trustRules.maxAutonomousDiscount}
              onChange={(e) => updateTrustRules({ maxAutonomousDiscount: Number(e.target.value) })}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          {/* Rule 3: PII & Injection Shields */}
          <div className="p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-200">Bouclier Injections & PII</span>
              <Lock className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={trustRules.piiMaskingEnabled}
                  onChange={(e) => updateTrustRules({ piiMaskingEnabled: e.target.checked })}
                  className="rounded border-slate-700 bg-slate-900 text-rose-600 focus:ring-0"
                />
                <span className="text-slate-300">Masquage automatique PII (RGPD)</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={trustRules.promptInjectionShieldEnabled}
                  onChange={(e) => updateTrustRules({ promptInjectionShieldEnabled: e.target.checked })}
                  className="rounded border-slate-700 bg-slate-900 text-rose-600 focus:ring-0"
                />
                <span className="text-slate-300">Filtre anti-détournement d'instructions</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Human-in-the-Loop (HITL) Pending Approvals Queue */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-400" />
              File de Décisions Suspendues pour Validation Humaine (HITL)
            </h3>
            <p className="text-xs text-slate-400">
              Actions à fort impact financier ou dépassant les seuils d’autonomie
            </p>
          </div>
          <span className="rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2.5 py-1 text-xs font-mono font-bold">
            {pendingApprovals.length} en attente
          </span>
        </div>

        {pendingApprovals.length === 0 ? (
          <div className="p-6 text-center text-xs text-slate-500 rounded-lg bg-slate-950 border border-slate-800">
            Aucune décision en attente de validation humaine. Les flux autonomes sont tous dans les tolérances standards.
          </div>
        ) : (
          <div className="space-y-3">
            {pendingApprovals.map((item) => (
              <div
                key={item.id}
                className="rounded-lg border border-amber-700/60 bg-slate-950 p-4 space-y-3 text-xs shadow-lg animate-fade-in"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white text-sm">{item.workflowName}</span>
                    <span className="text-[10px] font-mono text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                      Émis par : {item.agentName}
                    </span>
                  </div>
                  <span className="font-mono text-amber-400 font-bold bg-amber-950 px-2 py-0.5 rounded border border-amber-800 text-[11px]">
                    Indice Risque : {Math.round(item.riskScore * 100)}%
                  </span>
                </div>

                <div className="p-3 rounded bg-slate-900/80 border border-slate-800 text-slate-300 leading-relaxed space-y-1">
                  <div>
                    <strong className="text-slate-100">Motif d'escalade :</strong> {item.reason}
                  </div>
                  <div>
                    <strong className="text-slate-100">Action demandée :</strong> {item.requestedAction}
                  </div>
                  <div className="text-emerald-400">
                    <strong className="text-slate-100">Impact financier :</strong> {item.financialImpact}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-[11px] font-mono text-slate-500">
                    Cible : {item.customerOrSku}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => rejectItem(item.id, 'Refus par le superviseur commercial')}
                      className="flex items-center gap-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3.5 py-1.5 font-semibold text-rose-400 transition-colors"
                    >
                      <XCircle className="h-4 w-4" />
                      <span>Rejeter</span>
                    </button>

                    <button
                      onClick={() => approveItem(item.id)}
                      className="flex items-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-4 py-1.5 font-bold text-white shadow transition-colors"
                    >
                      <CheckCircle className="h-4 w-4" />
                      <span>Approuver & Exécuter</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Cryptographic Audit Trail */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Hash className="h-4 w-4 text-rose-500" />
              Journal d'Audit Immuable (Signatures SHA-256)
            </h3>
            <p className="text-xs text-slate-400">
              Traçabilité inaltérable de chaque décision autonome, validation et canal déclenché
            </p>
          </div>
          <span className="font-mono text-xs text-slate-400">
            {auditLogs.length} Entrées Scellées
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 font-mono text-[10px] uppercase border-b border-slate-800">
              <tr>
                <th className="py-2.5 px-3">Horodatage</th>
                <th className="py-2.5 px-3">Agent</th>
                <th className="py-2.5 px-3">Action Métier</th>
                <th className="py-2.5 px-3">Statut</th>
                <th className="py-2.5 px-3">Moteur LLM</th>
                <th className="py-2.5 px-3">Hash SHA-256</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono">
              {auditLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-950/40">
                  <td className="py-2.5 px-3 text-slate-400 whitespace-nowrap">
                    {new Date(log.timestamp).toLocaleTimeString()}
                  </td>
                  <td className="py-2.5 px-3 font-semibold text-white whitespace-nowrap">
                    {log.agent}
                  </td>
                  <td className="py-2.5 px-3 text-slate-300 max-w-xs truncate" title={log.details}>
                    {log.details}
                  </td>
                  <td className="py-2.5 px-3 whitespace-nowrap">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        log.status === 'SUCCESS'
                          ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                          : log.status === 'MANUAL_OVERRIDE'
                          ? 'bg-sky-950 text-sky-400 border border-sky-800'
                          : 'bg-amber-950 text-amber-400 border border-amber-800'
                      }`}
                    >
                      {log.status}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-slate-400 text-[10px] whitespace-nowrap">
                    {log.engineUsed}
                  </td>
                  <td className="py-2.5 px-3 text-slate-500 text-[10px] truncate max-w-[120px]" title={log.sha256Hash}>
                    {log.sha256Hash.slice(0, 16)}...
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
