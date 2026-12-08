import React, { useState } from 'react';
import { useNexus } from '../../context/NexusContext';
import { ArchitectureGraph } from '../ArchitectureGraph';
import {
  Activity,
  TrendingUp,
  ShieldCheck,
  Zap,
  Play,
  CheckCircle,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  Users,
  Camera,
  Layers,
  CreditCard,
} from 'lucide-react';

export const DashboardTab: React.FC = () => {
  const {
    amdInfo,
    workflows,
    approvals,
    auditLogs,
    executeWorkflow,
    setActiveTab,
    setIsAmdModalOpen,
    payPalTransactions,
    payPalConfig,
  } = useNexus();

  const payPalTotalVolume = payPalTransactions
    .filter((t) => t.status === 'COMPLETED')
    .reduce((sum, t) => sum + t.amount, 0);

  const [activeScenario, setActiveScenario] = useState<string | null>(null);

  // Quick 1-click hackathon scenario trigger
  const handleRunScenario = async (scenarioId: string) => {
    setActiveScenario(scenarioId);

    if (scenarioId === 'sc-shelf') {
      await executeWorkflow('wf-02', {
        camera: 'cam-01',
        shelf: 'A-03',
        sku: 'NX-AUDIO-902',
        item: 'Casque Studio Pro-X ANC',
      });
      setActiveTab('store_vision');
    } else if (scenarioId === 'sc-churn') {
      await executeWorkflow('wf-01', {
        customerId: 'cust-102',
        customerEmail: 'a.moreau@tech-startup.io',
        discountPercent: 15,
        preferredChannel: 'WhatsApp',
      });
      setActiveTab('customer_agent');
    } else if (scenarioId === 'sc-promo-surstock') {
      await executeWorkflow('wf-03', {
        sku: 'NX-ACC-114',
        stock: 190,
        discountPercent: 35, // will trigger human approval gate
      });
      setActiveTab('trust');
    }

    setActiveScenario(null);
  };

  const pendingApprovalsCount = approvals.filter((a) => a.status === 'pending').length;

  return (
    <div className="space-y-6">
      {/* Top Banner / Mission */}
      <div className="rounded-xl border border-slate-800 bg-gradient-to-r from-slate-900 via-[#10172A] to-slate-900 p-6 shadow-md relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-mono font-bold text-rose-500 uppercase tracking-widest">
                Hackathon AMD × EVOLUS
              </span>
              <span className="text-slate-600">·</span>
              <span className="text-xs text-slate-400">Autonomous Commerce Intelligence</span>
            </div>
            <h1 className="text-xl md:text-2xl font-black text-white tracking-tight">
              Tour de Contrôle Opérationnelle NEXUS ONE
            </h1>
            <p className="text-xs md:text-sm text-slate-300 max-w-2xl mt-1 leading-relaxed">
              Orchestration unifiée d’agents IA spécialisés capables de comprendre les événements commerciaux,
              de décider en toute sécurité via des modèles hébergés sur GPU AMD, et d’agir avec le moteur de workflow Evolus.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsAmdModalOpen(true)}
              className="flex items-center gap-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3.5 py-2 text-xs font-mono font-medium text-slate-200 transition-colors"
            >
              <Zap className="h-4 w-4 text-rose-400" />
              <span>Gérer AMD ROCm</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        {/* Metric 1 */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
            <span>Actions Autonomes</span>
            <Activity className="h-4 w-4 text-rose-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-white">{auditLogs.length}</div>
          <div className="text-[11px] text-emerald-400 mt-1 flex items-center gap-1">
            <span>100% cryptographiées</span>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
            <span>Marge Protégée</span>
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-emerald-400">≥ 20.0%</div>
          <div className="text-[11px] text-slate-400 mt-1">
            Garde-fous Règle 007
          </div>
        </div>

        {/* Metric 3 */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
            <span>Validation HITL</span>
            <AlertTriangle className="h-4 w-4 text-amber-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-amber-400">{pendingApprovalsCount}</div>
          <div className="text-[11px] text-slate-400 mt-1">
            En attente Trust
          </div>
        </div>

        {/* Metric 4 */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
            <span>Latence Décision IA</span>
            <Zap className="h-4 w-4 text-sky-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-sky-400">
            {amdInfo.latencyMs ? `${amdInfo.latencyMs} ms` : '42 ms'}
          </div>
          <div className="text-[11px] text-slate-400 mt-1 truncate">
            {amdInfo.state === 'AMD GPU VERIFIED' ? 'ROCm 6.2 Actif' : 'Moteur Décision'}
          </div>
        </div>

        {/* Metric 5: PayPal Live Direct Volume */}
        <div
          onClick={() => setActiveTab('paypal')}
          className="rounded-xl border border-blue-500/30 bg-gradient-to-br from-[#0F172A] to-[#0A192F] p-4 cursor-pointer hover:border-blue-400 transition shadow-sm"
        >
          <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
            <span className="text-blue-300 font-semibold">Passerelle PayPal</span>
            <CreditCard className="h-4 w-4 text-blue-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-emerald-400">
            {payPalTotalVolume.toFixed(2)} €
          </div>
          <div className="text-[11px] text-slate-400 mt-1 flex items-center justify-between">
            <span>{payPalTransactions.filter((t) => t.status === 'COMPLETED').length} règlements</span>
            <span className="font-mono text-[9px] uppercase px-1.5 py-0.2 rounded bg-blue-500/20 text-blue-300 font-bold border border-blue-500/30">
              {payPalConfig.mode}
            </span>
          </div>
        </div>
      </div>

      {/* 1-Click Interactive Hackathon Scenarios */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-5">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <Play className="h-4 w-4 text-rose-500 fill-rose-500" />
              Scénarios de Démonstration Hackathon en 1 Clic
            </h2>
            <p className="text-xs text-slate-400">
              Déclenchez instantanément les pipelines autonomes complets pour le jury
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* Scenario 1 */}
          <div className="rounded-lg border border-slate-800 bg-slate-900/90 p-3.5 flex flex-col justify-between hover:border-emerald-700/60 transition-colors">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                  <Camera className="h-3.5 w-3.5" />
                  Rayon Vide Détecté
                </span>
                <span className="text-[10px] font-mono text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded">
                  Store Agent
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed mb-3">
                La caméra optique A-03 repère une rupture de facing sur le Casque Pro-X.
                Store Agent vérifie le stock réserve et envoie l'ordre de réassort sur le terminal magasin.
              </p>
            </div>
            <button
              onClick={() => handleRunScenario('sc-shelf')}
              disabled={activeScenario !== null}
              className="w-full flex items-center justify-center gap-2 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 py-2 text-xs font-semibold text-emerald-300 transition-colors"
            >
              <span>Exécuter Rupture Rayon (WF-02)</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Scenario 2 */}
          <div className="rounded-lg border border-slate-800 bg-slate-900/90 p-3.5 flex flex-col justify-between hover:border-sky-700/60 transition-colors">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-sky-400 flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5" />
                  Risque Churn VIP Détecté
                </span>
                <span className="text-[10px] font-mono text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded">
                  Customer Agent
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed mb-3">
                Alexandre Moreau (Score Churn 81%, 3 150€ d'achats passés) n'a pas commandé depuis 74 jours.
                L'agent formule un message de réengagement et un coupon ERP sur WhatsApp.
              </p>
            </div>
            <button
              onClick={() => handleRunScenario('sc-churn')}
              disabled={activeScenario !== null}
              className="w-full flex items-center justify-center gap-2 rounded-lg bg-sky-600/20 hover:bg-sky-600/30 border border-sky-500/40 py-2 text-xs font-semibold text-sky-300 transition-colors"
            >
              <span>Exécuter Réengagement VIP (WF-01)</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Scenario 3 */}
          <div className="rounded-lg border border-slate-800 bg-slate-900/90 p-3.5 flex flex-col justify-between hover:border-amber-700/60 transition-colors">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5" />
                  Surstock & Promo &gt; 30%
                </span>
                <span className="text-[10px] font-mono text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded">
                  Product Agent + Trust
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed mb-3">
                190 supports aluminium en stock dormant. L'agent propose une remise de 35%.
                Le Trust Gate bloque l'automatisation directe et escalade pour approbation humaine.
              </p>
            </div>
            <button
              onClick={() => handleRunScenario('sc-promo-surstock')}
              disabled={activeScenario !== null}
              className="w-full flex items-center justify-center gap-2 rounded-lg bg-amber-600/20 hover:bg-amber-600/30 border border-amber-500/40 py-2 text-xs font-semibold text-amber-300 transition-colors"
            >
              <span>Tester Blocage Gouvernance (WF-03)</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Visual System Architecture Graph */}
      <ArchitectureGraph />

      {/* Live Event Stream / Recent Audit Trail */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-bold text-white">Journal d'Événements Autonomes Scellés</h3>
            <p className="text-xs text-slate-400">Chaque décision métier est tracée et horodatée</p>
          </div>
          <button
            onClick={() => setActiveTab('trust')}
            className="text-xs font-medium text-rose-400 hover:text-rose-300 flex items-center gap-1"
          >
            <span>Voir l'Audit Complet</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="space-y-2">
          {auditLogs.slice(0, 4).map((log) => (
            <div
              key={log.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-lg bg-slate-950/70 border border-slate-800 text-xs"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                    log.status === 'SUCCESS'
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                      : log.status === 'MANUAL_OVERRIDE'
                      ? 'bg-sky-950 text-sky-400 border border-sky-800'
                      : 'bg-amber-950 text-amber-400 border border-amber-800'
                  }`}
                >
                  {log.status}
                </span>
                <div>
                  <span className="font-semibold text-slate-200 mr-2">{log.agent}</span>
                  <span className="text-slate-400">{log.details}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 text-[11px] font-mono text-slate-500 whitespace-nowrap self-end sm:self-auto">
                <span>{log.engineUsed}</span>
                <span>·</span>
                <span className="text-slate-400">{new Date(log.timestamp).toLocaleTimeString()}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
