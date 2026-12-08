import React from 'react';
import { useNexus } from '../context/NexusContext';
import {
  Brain,
  Sparkles,
  Users,
  Camera,
  BookOpen,
  Cpu,
  ShieldCheck,
  GitBranch,
  CheckCircle,
  Clock,
  ArrowDown,
} from 'lucide-react';

export const ArchitectureGraph: React.FC = () => {
  const { amdInfo, workflows, approvals, auditLogs } = useNexus();

  const isAnyWorkflowRunning = workflows.some((w) => w.status === 'running');
  const pendingApprovalsCount = approvals.filter((a) => a.status === 'pending').length;

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 shadow-lg relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-rose-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            Architecture Système NEXUS ONE
            <span className="text-[11px] font-mono text-rose-400 bg-rose-950/40 px-2 py-0.5 rounded border border-rose-800/40">
              Autonomous Pipeline
            </span>
          </h3>
          <p className="text-xs text-slate-400">
            Flux de données continu : de la détection terrain à l'action métier scellée
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="text-slate-400">Statut Pipeline:</span>
          {isAnyWorkflowRunning ? (
            <span className="flex items-center gap-1.5 text-amber-400 font-semibold animate-pulse">
              <Clock className="h-3.5 w-3.5" />
              Exécution en cours...
            </span>
          ) : (
            <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
              <CheckCircle className="h-3.5 w-3.5" />
              Opérationnel
            </span>
          )}
        </div>
      </div>

      {/* Visual Tree */}
      <div className="flex flex-col items-center gap-3 text-xs">
        {/* Tier 1: AI Orchestrator */}
        <div className="flex items-center gap-2 rounded-lg bg-slate-800/90 border border-slate-700 px-4 py-2 text-white shadow-md">
          <Brain className="h-4 w-4 text-rose-400" />
          <span className="font-bold tracking-wide">NEXUS AI ORCHESTRATOR</span>
        </div>

        <div className="h-4 w-0.5 bg-slate-700"></div>

        {/* Tier 2: The 3 Agents */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 w-full max-w-3xl">
          {/* Product Agent */}
          <div className="flex flex-col items-center p-3 rounded-lg bg-slate-900 border border-slate-800 text-center">
            <div className="flex items-center gap-1.5 text-rose-400 font-bold mb-1">
              <Sparkles className="h-3.5 w-3.5" />
              <span>PRODUCT AGENT</span>
            </div>
            <p className="text-[11px] text-slate-400">Catalog · Promotion · Bundles</p>
          </div>

          {/* Customer Agent */}
          <div className="flex flex-col items-center p-3 rounded-lg bg-slate-900 border border-slate-800 text-center">
            <div className="flex items-center gap-1.5 text-sky-400 font-bold mb-1">
              <Users className="h-3.5 w-3.5" />
              <span>CUSTOMER AGENT</span>
            </div>
            <p className="text-[11px] text-slate-400">Recommendation · Retention · Support</p>
          </div>

          {/* Store Agent */}
          <div className="flex flex-col items-center p-3 rounded-lg bg-slate-900 border border-slate-800 text-center">
            <div className="flex items-center gap-1.5 text-emerald-400 font-bold mb-1">
              <Camera className="h-3.5 w-3.5" />
              <span>STORE AGENT</span>
            </div>
            <p className="text-[11px] text-slate-400">Computer Vision · Shelves · Inventory</p>
          </div>
        </div>

        <div className="h-4 w-0.5 bg-slate-700"></div>

        {/* Tier 3: RAG Knowledge Layer */}
        <div className="flex items-center gap-2 rounded-lg bg-slate-800/80 border border-slate-700 px-4 py-1.5 text-slate-200">
          <BookOpen className="h-3.5 w-3.5 text-indigo-400" />
          <span className="font-semibold">RAG KNOWLEDGE LAYER</span>
          <span className="text-[10px] text-slate-400">(Policies, Margins, Specs, SLAs)</span>
        </div>

        <div className="h-4 w-0.5 bg-slate-700"></div>

        {/* Tier 4: Decision Engine on AMD */}
        <div className={`flex items-center gap-2 rounded-lg px-4 py-2 border transition-all ${
          amdInfo.state === 'AMD GPU VERIFIED'
            ? 'bg-emerald-950/30 border-emerald-600 text-emerald-200 shadow-sm shadow-emerald-950'
            : 'bg-slate-800/90 border-slate-700 text-slate-200'
        }`}>
          <Cpu className="h-4 w-4 text-rose-500" />
          <div className="text-center">
            <span className="font-bold">DECISION ENGINE (Open-Weight LLM)</span>
            <div className="text-[10px] font-mono text-slate-400">
              Runtime: {amdInfo.state === 'AMD GPU VERIFIED' ? 'AMD Instinct MI300X · ROCm 6.2 · vLLM' : 'Server Engine (Fallback Active)'}
            </div>
          </div>
        </div>

        <div className="h-4 w-0.5 bg-slate-700"></div>

        {/* Tier 5: Trust & Governance */}
        <div className="flex items-center gap-2 rounded-lg bg-amber-950/20 border border-amber-800/40 px-4 py-1.5 text-amber-200">
          <ShieldCheck className="h-3.5 w-3.5 text-amber-400" />
          <span className="font-semibold">TRUST & GOVERNANCE LAYER</span>
          <span className="text-[10px] text-amber-400/80">(Margin Guard &gt;=20% · Anti-Injection · PII Filter)</span>
        </div>

        <div className="h-4 w-0.5 bg-slate-700"></div>

        {/* Tier 6: Evolus Workflow Engine */}
        <div className="flex items-center gap-2 rounded-lg bg-rose-950/30 border border-rose-700/50 px-4 py-2 text-rose-200">
          <GitBranch className="h-4 w-4 text-rose-400" />
          <span className="font-bold">EVOLUS WORKFLOW ENGINE (Deterministic DAG)</span>
        </div>

        <div className="h-4 w-0.5 bg-slate-700"></div>

        {/* Tier 7: Business Actions & Human Approval */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full max-w-2xl">
          <div className="flex items-center justify-center gap-2 p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">
            <span className="font-semibold">BUSINESS ACTION DISPATCH</span>
            <span className="text-[10px] text-slate-400">(CRM · WhatsApp · ERP · Magasin)</span>
          </div>

          <div className={`flex items-center justify-center gap-2 p-2 rounded-lg border ${
            pendingApprovalsCount > 0
              ? 'bg-amber-950/30 border-amber-600 text-amber-200 animate-pulse'
              : 'bg-slate-900 border-slate-800 text-slate-300'
          }`}>
            <span className="font-semibold">HUMAN APPROVAL GATE</span>
            <span className="text-[10px] font-mono text-amber-400">
              ({pendingApprovalsCount} en attente)
            </span>
          </div>
        </div>

        <div className="h-3 w-0.5 bg-slate-700"></div>

        {/* Tier 8: Immutable Audit */}
        <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400 bg-slate-950 px-3 py-1 rounded border border-slate-800">
          <span>IMMUTABLE AUDIT TRAIL</span>
          <span>·</span>
          <span className="text-emerald-400">{auditLogs.length} Actions Scellées SHA-256</span>
        </div>
      </div>
    </div>
  );
};
