import React, { useState, useEffect } from 'react';
import { useNexus } from '../../context/NexusContext';
import {
  Mission,
  MultiAgentDebateItem,
  SimulationScenario,
  LearningLoopRecord,
} from '../../types/nexus';
import {
  Target,
  Users,
  BarChart3,
  ShieldCheck,
  Zap,
  Play,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ArrowRight,
  TrendingUp,
  Sparkles,
  Layers,
  RotateCw,
} from 'lucide-react';

export const MissionEngineTab: React.FC = () => {
  const { demoMode, openWhyModal } = useNexus();

  const [missions, setMissions] = useState<Mission[]>([]);
  const [selectedMissionId, setSelectedMissionId] = useState<string>('MSN-PHONE-SALES-15');
  const [customGoal, setCustomGoal] = useState('');
  const [debateItems, setDebateItems] = useState<MultiAgentDebateItem[]>([]);
  const [scenarios, setScenarios] = useState<SimulationScenario[]>([]);
  const [learningRecords, setLearningRecords] = useState<LearningLoopRecord[]>([]);

  const [isExecuting, setIsExecuting] = useState(false);
  const [executionResult, setExecutionResult] = useState<any | null>(null);

  useEffect(() => {
    fetch('/api/mission')
      .then((r) => r.json())
      .then((d) => {
        if (d.missions) setMissions(d.missions);
      });

    fetch('/api/learning')
      .then((r) => r.json())
      .then((d) => {
        if (d.records) setLearningRecords(d.records);
      });
  }, []);

  useEffect(() => {
    if (!selectedMissionId) return;

    fetch(`/api/mission/${selectedMissionId}`)
      .then((r) => r.json())
      .then((d) => {
        if (d.debate) setDebateItems(d.debate);
        if (d.simulation) setScenarios(d.simulation);
      });
  }, [selectedMissionId]);

  const currentMission = missions.find((m) => m.id === selectedMissionId) || missions[0];

  const handleCreateMission = async () => {
    if (!customGoal.trim()) return;
    try {
      const res = await fetch('/api/mission/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ goalText: customGoal }),
      });
      const newMission = await res.json();
      setMissions((prev) => [newMission, ...prev]);
      setSelectedMissionId(newMission.id);
      setCustomGoal('');
    } catch (e) {
      console.warn('Create Mission Error:', e);
    }
  };

  const handleExecuteMission = async () => {
    setIsExecuting(true);
    try {
      const res = await fetch('/api/mission/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ missionId: selectedMissionId }),
      });
      const data = await res.json();
      setExecutionResult(data.result);
      setMissions((prev) => prev.map((m) => (m.id === selectedMissionId ? data : m)));
    } catch (e) {
      console.warn('Execute error:', e);
    } finally {
      setIsExecuting(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in font-sans">
      {/* Top Banner: Mission Engine Positioning */}
      <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-r from-slate-900 via-[#13192B] to-slate-900 p-6 shadow-xl relative overflow-hidden">
        <div className="absolute -right-8 -top-8 h-44 w-44 rounded-full bg-indigo-600/10 blur-3xl pointer-events-none" />
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="rounded-md bg-indigo-950 px-2.5 py-1 text-xs font-mono font-bold text-indigo-400 border border-indigo-800">
                NEXUS ONE · MISSION ENGINE
              </span>
              <span className="rounded-md bg-rose-950 px-2.5 py-1 text-xs font-mono text-rose-300 border border-rose-800">
                MULTI-AGENT DEBATE · 10 AGENTS
              </span>
              <span className="rounded-md bg-slate-800 px-2.5 py-1 text-xs font-mono text-slate-300">
                DIGITAL TWIN SIMULATION
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white">
              “Don’t ask AI. Give it the objective.”
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-400 max-w-3xl">
              NEXUS ONE transforme un objectif d’entreprise en plan d’action autonome. Il délibère avec 10 agents spécialisés, simule les scénarios financiers, applique la Constitution et orchestre l’exécution Evolus.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start lg:self-center">
            <button
              onClick={handleExecuteMission}
              disabled={isExecuting}
              className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-rose-600 to-red-700 hover:from-rose-500 hover:to-red-600 px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-rose-950 transition-all animate-pulse"
            >
              <Zap className="h-4 w-4" />
              <span>{isExecuting ? 'Exécution Evolus...' : 'Exécuter Mission Recommandée'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Goal Creator Bar */}
      <div className="rounded-2xl border border-slate-800 bg-[#0E1322] p-4 flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={customGoal}
          onChange={(e) => setCustomGoal(e.target.value)}
          placeholder="Définir un nouvel objectif business (ex: Augmenter les ventes d'accessoires de 20% sous marge 30%)..."
          className="flex-1 rounded-xl bg-slate-900 border border-slate-800 px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:border-rose-500 focus:outline-none"
        />
        <button
          onClick={handleCreateMission}
          className="rounded-xl bg-slate-800 hover:bg-slate-700 px-4 py-2.5 text-xs font-bold text-white whitespace-nowrap transition-colors"
        >
          Créer Mission
        </button>
      </div>

      {/* Selected Mission Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {missions.map((m) => (
          <div
            key={m.id}
            onClick={() => setSelectedMissionId(m.id)}
            className={`cursor-pointer rounded-2xl border p-4 transition-all ${
              selectedMissionId === m.id
                ? 'border-rose-500 bg-slate-900/90 shadow-lg shadow-rose-950/40 ring-1 ring-rose-500'
                : 'border-slate-800 bg-slate-900/40 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-bold">
                {m.id}
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800">
                {m.approvalState}
              </span>
            </div>
            <h3 className="text-xs font-bold text-white line-clamp-2">{m.title}</h3>
            <p className="text-[11px] text-slate-400 mt-2 line-clamp-2">{m.objective}</p>
          </div>
        ))}
      </div>

      {/* Mission Execution Trace & Pipeline Visualizer */}
      <div className="rounded-2xl border border-slate-800 bg-[#0E1322] p-5">
        <h3 className="text-xs font-mono font-bold uppercase text-slate-400 tracking-wider mb-4 flex items-center gap-2">
          <Layers className="h-4 w-4 text-rose-400" />
          <span>Pipeline Opérationnel Déterministe</span>
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 text-center text-xs font-mono">
          {[
            { step: '1. OBJECTIVE', status: 'done', label: 'Cadrage' },
            { step: '2. CONSTRAINTS', status: 'done', label: 'Marge ≥ 25%' },
            { step: '3. DEBATE', status: 'done', label: '10 Agents' },
            { step: '4. DIGITAL TWIN', status: 'done', label: '4 Scénarios' },
            { step: '5. CONSTITUTION', status: 'done', label: 'Règles 1-10' },
            { step: '6. APPROVAL', status: 'done', label: 'Autorisé' },
            { step: '7. EVOLUS', status: currentMission?.executionState === 'COMPLETED' ? 'done' : 'active', label: 'Orchestré' },
            { step: '8. LEARN', status: 'done', label: 'Mémoire' },
          ].map((item, idx) => (
            <div
              key={idx}
              className={`rounded-xl border p-2.5 flex flex-col justify-center items-center ${
                item.status === 'done'
                  ? 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300'
                  : 'border-rose-500/40 bg-rose-950/20 text-rose-300 animate-pulse'
              }`}
            >
              <span className="text-[9px] font-bold opacity-80">{item.step}</span>
              <span className="text-[11px] font-bold text-white mt-0.5">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Multi-Agent Debate Card (10 Specialized Agents) */}
      <div className="rounded-2xl border border-slate-800 bg-[#0E1322] p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Users className="h-4 w-4 text-rose-400" />
              <span>Délibération Multi-Agents (10 Agents Spécialisés)</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Confrontation opérationnelle sans chaîne de pensée privée : Position, Preuve, Recommandation, Risque & Décision.
            </p>
          </div>
          <span className="text-[11px] font-mono text-slate-400 bg-slate-900 px-2 py-1 rounded border border-slate-800">
            Arbitrage Consensus Atteint
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {debateItems.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-xs space-y-2 hover:border-slate-700 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-white font-mono bg-slate-800 px-2 py-0.5 rounded text-[11px]">
                  {item.agent}
                </span>
                <span
                  className={`font-mono text-[10px] px-1.5 py-0.5 rounded font-bold ${
                    item.risk === 'High'
                      ? 'bg-rose-950 text-rose-400 border border-rose-800'
                      : 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                  }`}
                >
                  Risque {item.risk}
                </span>
              </div>
              <div>
                <span className="text-slate-400 font-semibold">Position :</span>{' '}
                <span className="text-slate-200">{item.position}</span>
              </div>
              <div className="rounded bg-slate-950 p-2 text-[11px] font-mono text-slate-400 border border-slate-800">
                <span className="text-slate-500">Preuve invoquée :</span> {item.evidence}
              </div>
              <div className="text-[11px] text-amber-300 font-mono">
                <span className="text-slate-500">Décision :</span> {item.decision}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Commerce Digital Twin Simulation Matrix */}
      <div className="rounded-2xl border border-slate-800 bg-[#0E1322] p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-rose-400" />
                <span>Commerce Digital Twin — Simulation Comparative</span>
              </h3>
              <span className="rounded bg-amber-950 px-2 py-0.5 text-[10px] font-mono font-bold text-amber-400 border border-amber-800">
                SIMULATION
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Modélisation comparative des 4 scénarios d'action avant engagement du moindre euro de budget.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-slate-900/80 text-slate-400 border-b border-slate-800">
              <tr>
                <th className="p-3">Scénario</th>
                <th className="p-3">Remise</th>
                <th className="p-3">Conversion</th>
                <th className="p-3">Chiffre d’Affaires</th>
                <th className="p-3">Marge Brute</th>
                <th className="p-3">Profit Net Estimé</th>
                <th className="p-3">Statut Recommandation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-300">
              {scenarios.map((sc) => (
                <tr
                  key={sc.id}
                  className={`${
                    sc.isRecommended
                      ? 'bg-rose-950/20 font-bold text-white'
                      : 'hover:bg-slate-900/40'
                  }`}
                >
                  <td className="p-3">
                    <div>{sc.name}</div>
                    <div className="text-[10px] text-slate-400 font-normal">{sc.description}</div>
                  </td>
                  <td className="p-3">{sc.discountPercent}%</td>
                  <td className="p-3">{(sc.conversionRate * 100).toFixed(1)}%</td>
                  <td className="p-3">{sc.revenue.toLocaleString()} €</td>
                  <td
                    className={`p-3 font-bold ${
                      sc.marginPercent < 25 ? 'text-rose-400' : 'text-emerald-400'
                    }`}
                  >
                    {sc.marginPercent}% {sc.marginPercent < 25 && '⚠️ (Violé)'}
                  </td>
                  <td className="p-3 font-bold text-white">{sc.profit.toLocaleString()} €</td>
                  <td className="p-3">
                    {sc.isRecommended ? (
                      <span className="rounded-md bg-emerald-950 text-emerald-300 border border-emerald-700 px-2 py-1 text-[10px] font-bold">
                        ★ RECOMMANDÉ
                      </span>
                    ) : sc.riskLevel === 'HIGH' ? (
                      <span className="text-rose-400 text-[10px]">Rejeté (Marge &lt; 25%)</span>
                    ) : (
                      <span className="text-slate-500 text-[10px]">Sous-optimal</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Execution Result Box */}
      {executionResult && (
        <div className="rounded-2xl border border-emerald-500/40 bg-emerald-950/20 p-5 space-y-3 animate-fade-in font-mono text-xs">
          <div className="flex items-center justify-between border-b border-emerald-800/40 pb-2">
            <span className="text-emerald-400 font-bold flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4" />
              <span>MISSION EXÉCUTÉE VIA EVOLUS & REGISTRE AUDITÉ</span>
            </span>
            <span className="text-slate-400">{executionResult.evolusExecutionId}</span>
          </div>
          <p className="text-slate-200">{executionResult.summary}</p>
          <div className="text-[10px] text-slate-400 break-all">
            Empreinte Cryptographique Immuable : {executionResult.sha256Audit}
          </div>
        </div>
      )}

      {/* Continuous Decision Learning Loop Card */}
      <div className="rounded-2xl border border-slate-800 bg-[#0E1322] p-5 space-y-3">
        <h3 className="text-xs font-mono font-bold uppercase text-slate-400 tracking-wider flex items-center gap-2">
          <RotateCw className="h-4 w-4 text-emerald-400" />
          <span>Continuous Decision Learning Loop (Mémoire d'Optimisation)</span>
        </h3>
        {learningRecords.map((rec) => (
          <div key={rec.id} className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-xs space-y-1">
            <div className="flex items-center justify-between text-slate-400 font-mono text-[10px]">
              <span>{rec.campaignName} · {rec.segmentTargeted}</span>
              <span className="text-emerald-400 font-bold">{rec.conversionObserved} / {rec.profitGenerated}</span>
            </div>
            <p className="text-slate-300 font-medium">💡 {rec.learnedInsight}</p>
            <p className="text-amber-300 text-[11px] font-mono">➔ {rec.nextRecommendation}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
