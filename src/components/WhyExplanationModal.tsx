import React from 'react';
import { useNexus } from '../context/NexusContext';
import { WhyExplanation } from '../types/nexus';
import {
  X,
  ShieldCheck,
  FileText,
  CheckCircle2,
  Lock,
  Hash,
  Scale,
  ExternalLink,
  HelpCircle,
} from 'lucide-react';

interface Props {
  explanation: WhyExplanation | null;
  onClose: () => void;
}

export const WhyExplanationModal: React.FC<Props> = ({ explanation, onClose }) => {
  if (!explanation) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-2xl rounded-2xl border border-amber-600/50 bg-[#0E1322] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4 bg-slate-900/60">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
              <Scale className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white flex items-center gap-2">
                Why Did NEXUS ONE Do This?
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800">
                  Gouvernance Explicable
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Justification opérationnelle, règles de conformité et preuves RAG sans fuite de pensée privée
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 text-xs">
          {/* 1. Demande Utilisateur */}
          <div className="rounded-lg bg-slate-950 border border-slate-800 p-3.5 space-y-1">
            <span className="text-[10px] font-mono uppercase text-slate-400 font-bold block">
              1. Demande Utilisateur ou Événement Déclencheur
            </span>
            <p className="text-sm font-semibold text-white leading-relaxed">
              « {explanation.userRequest} »
            </p>
            <div className="text-[10px] font-mono text-slate-500 pt-1">
              Agent Responsable : <strong className="text-slate-300">{explanation.agent}</strong> · Horodatage :{' '}
              {new Date(explanation.timestamp).toLocaleString()}
            </div>
          </div>

          {/* 2. Données Récupérées & Preuves */}
          <div className="space-y-2">
            <span className="text-[10px] font-mono uppercase text-slate-400 font-bold block">
              2. Preuves RAG Validées & Sources Officielles
            </span>
            <div className="space-y-2">
              {explanation.retrievedData.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-slate-800 bg-slate-950 p-3 text-xs space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-emerald-400 flex items-center gap-1.5">
                      <FileText className="h-3.5 w-3.5" />
                      {item.source} · {item.document}
                    </span>
                    <span className="text-[10px] font-mono font-bold bg-emerald-950 text-emerald-300 px-1.5 py-0.5 rounded border border-emerald-800">
                      Confiance : {Math.round(item.confidence * 100)}%
                    </span>
                  </div>
                  <p className="text-slate-300 italic text-[11px] leading-relaxed">
                    "{item.evidence}"
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Raisonnement Résumé */}
          <div className="rounded-lg bg-slate-950 border border-slate-800 p-3.5 space-y-1">
            <span className="text-[10px] font-mono uppercase text-slate-400 font-bold block">
              3. Raisonnement Métier Résumé
            </span>
            <p className="text-slate-200 leading-relaxed">
              {explanation.summarizedReasoning}
            </p>
          </div>

          {/* 4 & 5. Règle Appliquée & Niveau de Confiance */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="rounded-lg bg-slate-950 border border-slate-800 p-3 space-y-1">
              <span className="text-[10px] font-mono uppercase text-slate-400 font-bold block">
                4. Règle de Gouvernance Appliquée
              </span>
              <p className="text-amber-300 font-mono text-[11px]">
                {explanation.appliedRule}
              </p>
            </div>

            <div className="rounded-lg bg-slate-950 border border-slate-800 p-3 space-y-1">
              <span className="text-[10px] font-mono uppercase text-slate-400 font-bold block">
                5. Niveau de Confiance Global
              </span>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-800">
                  <div
                    className="bg-emerald-500 h-full rounded-full"
                    style={{ width: `${Math.round(explanation.confidenceLevel * 100)}%` }}
                  />
                </div>
                <span className="font-mono font-bold text-emerald-400">
                  {Math.round(explanation.confidenceLevel * 100)}%
                </span>
              </div>
            </div>
          </div>

          {/* 6 & 7. Statut Approbation & Action Exécutée */}
          <div className="rounded-lg border border-emerald-800/40 bg-emerald-950/20 p-3.5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase text-slate-400 font-bold">
                6. Statut d'Approbation
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-emerald-950 text-emerald-300 border border-emerald-800">
                {explanation.approvalStatus}
              </span>
            </div>

            <div>
              <span className="text-[10px] font-mono uppercase text-slate-400 font-bold block mb-0.5">
                7. Action Métier Exécutée
              </span>
              <p className="text-white font-medium">{explanation.executedAction}</p>
            </div>

            <div className="pt-2 border-t border-emerald-900/40 flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span className="flex items-center gap-1">
                <Hash className="h-3 w-3 text-emerald-400" />
                Empreinte SHA-256 :
              </span>
              <span className="text-slate-300">{explanation.sha256Hash}</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-slate-800 px-6 py-3 bg-slate-900/60 flex items-center justify-end">
          <button
            onClick={onClose}
            className="rounded-lg bg-slate-800 px-4 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
};
