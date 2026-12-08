import React, { useState } from 'react';
import { useNexus } from '../../context/NexusContext';
import { EvolusWorkflow } from '../../types/nexus';
import {
  GitBranch,
  Play,
  RotateCcw,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Code,
  Zap,
  ShieldCheck,
  Send,
  Eye,
} from 'lucide-react';

export const EvolusWorkflowTab: React.FC = () => {
  const { workflows, executeWorkflow, speakText } = useNexus();

  const [selectedWorkflowId, setSelectedWorkflowId] = useState<string>('wf-01');
  const [isExecuting, setIsExecuting] = useState(false);

  const selectedWf = workflows.find((w) => w.id === selectedWorkflowId) || workflows[0];

  const handleRunWorkflow = async () => {
    setIsExecuting(true);
    speakText(`Exécution du workflow Evolus ${selectedWf.name} lancée.`);
    await executeWorkflow(selectedWf.id, {
      triggeredAt: new Date().toISOString(),
      initiatedBy: 'Evolus Engine Operator',
    });
    setIsExecuting(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-white">Evolus Workflow Engine · DAG & Orchestration</h2>
            <span className="text-[11px] font-mono text-rose-400 bg-rose-950/40 px-2 py-0.5 rounded border border-rose-800/40">
              Pilier 13
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Moteur d’exécution déterministe reliant les décisions IA aux actions opérationnelles métier (CRM, ERP, Magasin).
          </p>
        </div>

        <button
          onClick={handleRunWorkflow}
          disabled={selectedWf.status === 'running' || isExecuting}
          className="flex items-center gap-2 rounded-lg bg-rose-600 hover:bg-rose-500 disabled:opacity-50 px-4 py-2 text-xs font-bold text-white shadow-lg shadow-rose-950 transition-colors"
        >
          {selectedWf.status === 'running' ? (
            <>
              <Clock className="h-4 w-4 animate-spin" />
              <span>Exécution en direct...</span>
            </>
          ) : (
            <>
              <Play className="h-4 w-4 fill-white" />
              <span>Exécuter ce Workflow DAG</span>
            </>
          )}
        </button>
      </div>

      {/* Main Workflow DAG Viewer */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Col: Workflow Selector */}
        <div className="space-y-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">
            Workflows Déclaratifs Evolus
          </span>

          <div className="space-y-2">
            {workflows.map((wf) => {
              const isSelected = selectedWf.id === wf.id;
              return (
                <div
                  key={wf.id}
                  onClick={() => setSelectedWorkflowId(wf.id)}
                  className={`p-3.5 rounded-lg border cursor-pointer transition-all space-y-2 ${
                    isSelected
                      ? 'bg-slate-800 border-rose-500/80 shadow-md'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-rose-400 bg-rose-950/60 px-2 py-0.5 rounded border border-rose-800/40">
                      {wf.code}
                    </span>
                    <span
                      className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                        wf.status === 'completed'
                          ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                          : wf.status === 'running'
                          ? 'bg-amber-950 text-amber-400 border border-amber-800 animate-pulse'
                          : wf.status === 'pending_approval'
                          ? 'bg-amber-950 text-amber-300 border border-amber-800'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {wf.status.toUpperCase()}
                    </span>
                  </div>

                  <h4 className="text-xs font-bold text-white leading-snug">{wf.name}</h4>
                  <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                    {wf.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 2 Cols: Interactive DAG Steps Progress & Payload Inspector */}
        <div className="lg:col-span-2 space-y-6">
          {/* Visual DAG Nodes */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <span className="text-[10px] font-mono text-slate-400">Graphe Orienté Acyclique (DAG)</span>
                <h3 className="text-sm font-bold text-white">{selectedWf.name}</h3>
              </div>
              <span className="text-xs font-mono text-slate-400">
                Agent Dédié : <strong className="text-white">{selectedWf.assignedAgent}</strong>
              </span>
            </div>

            {/* Stepper nodes */}
            <div className="space-y-3 relative">
              {selectedWf.steps.map((step, idx) => {
                const isStepActive = step.status === 'active';
                const isStepSuccess = step.status === 'success';
                const isStepWarning = step.status === 'warning';

                return (
                  <div
                    key={step.id}
                    className={`flex items-start gap-4 p-3.5 rounded-lg border transition-all relative ${
                      isStepActive
                        ? 'bg-rose-950/30 border-rose-500 shadow-md animate-pulse'
                        : isStepSuccess
                        ? 'bg-slate-950/80 border-emerald-600/50'
                        : isStepWarning
                        ? 'bg-amber-950/30 border-amber-500'
                        : 'bg-slate-950/40 border-slate-800'
                    }`}
                  >
                    {/* Step indicator circle */}
                    <div
                      className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold font-mono flex-shrink-0 ${
                        isStepSuccess
                          ? 'bg-emerald-500 text-slate-950'
                          : isStepActive
                          ? 'bg-rose-600 text-white'
                          : isStepWarning
                          ? 'bg-amber-500 text-black'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {isStepSuccess ? '✓' : idx + 1}
                    </div>

                    {/* Step details */}
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white">{step.name}</span>
                        {step.durationMs && (
                          <span className="text-[10px] font-mono text-slate-500">
                            {step.durationMs} ms
                          </span>
                        )}
                      </div>

                      {step.details ? (
                        <p className="text-[11px] text-amber-300 mt-1">{step.details}</p>
                      ) : (
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          {step.type === 'trigger'
                            ? `Déclenché sur l'événement : ${selectedWf.triggerEvent}`
                            : step.type === 'rag_fetch'
                            ? 'Récupération du contexte documentaire et historique d\'achats'
                            : step.type === 'ai_decision'
                            ? 'Raisonnement LLM avec encadrement contextuel strict'
                            : step.type === 'trust_gate'
                            ? 'Contrôle déterministe de la marge et respect des plafonds'
                            : step.type === 'human_approval'
                            ? 'Sas de sécurité humaine si le risque dépasse le seuil'
                            : step.type === 'action'
                            ? 'Dispatching effectif vers les systèmes tiers (CRM, WhatsApp, ERP)'
                            : 'Scellement immuable de la décision dans le journal d\'audit'}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Payload & Execution Inspector */}
          {selectedWf.currentPayload && (
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-2 text-xs">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="font-bold text-emerald-400 flex items-center gap-1.5 font-mono">
                  <Code className="h-4 w-4" />
                  Evolus Execution Output Payload
                </span>
                <span className="font-mono text-slate-500 text-[10px]">
                  ID: {selectedWf.currentPayload.executionId}
                </span>
              </div>

              <pre className="font-mono text-[11px] text-slate-300 bg-slate-900/80 p-3 rounded-lg overflow-x-auto leading-relaxed border border-slate-800">
                {JSON.stringify(selectedWf.currentPayload, null, 2)}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
