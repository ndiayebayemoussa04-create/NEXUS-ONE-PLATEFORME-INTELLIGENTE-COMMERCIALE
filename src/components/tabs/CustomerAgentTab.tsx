import React, { useState } from 'react';
import { useNexus } from '../../context/NexusContext';
import { Customer } from '../../types/nexus';
import {
  Users,
  ShieldAlert,
  Headphones,
  TrendingDown,
  ArrowRight,
  Send,
  Bot,
  CheckCircle,
  AlertTriangle,
  Gift,
  Search,
} from 'lucide-react';

export const CustomerAgentTab: React.FC = () => {
  const { customers, executeWorkflow, runAgentInference, ragDocs, amdInfo, speakText } = useNexus();

  const [selectedCustomer, setSelectedCustomer] = useState<Customer>(customers[1]); // Alexandre Moreau, At-Risk
  const [retentionTriggered, setRetentionTriggered] = useState(false);

  // Pillar 7: Customer Support Agent state
  const [supportInput, setSupportInput] = useState('Mon casque présente un grésillement dans l’écouteur gauche, comment obtenir un échange ?');
  const [isSupportLoading, setIsSupportLoading] = useState(false);
  const [supportChat, setSupportChat] = useState<{
    role: 'customer' | 'agent';
    content: string;
    engine?: string;
    actionTaken?: string;
  }[]>([
    {
      role: 'agent',
      content:
        'Bonjour, je suis l’agent de support autonome NEXUS ONE. Comment puis-je vous assister aujourd’hui pour une commande, un retour sous garantie ou un conseil technique ?',
      engine: amdInfo.state === 'AMD GPU VERIFIED' ? 'AMD ROCm (Llama-3.3-70B)' : 'NEXUS Autonomous Core',
    },
  ]);

  // Pillar 6: Trigger Churn Prevention Workflow
  const handleTriggerRetention = async (cust: Customer) => {
    setRetentionTriggered(true);
    await executeWorkflow('wf-01', {
      customerId: cust.id,
      customerName: cust.name,
      customerEmail: cust.email,
      discountPercent: 15,
      preferredChannel: cust.preferredChannel,
      incentiveType: 'Bon d’achat 15€ sans minimum',
    });
    speakText(`Action de réengagement déclenchée pour ${cust.name}.`);
  };

  // Pillar 7: Handle Support Chat with RAG
  const handleSendSupport = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!supportInput.trim() || isSupportLoading) return;

    const query = supportInput.trim();
    setSupportInput('');
    setSupportChat((prev) => [...prev, { role: 'customer', content: query }]);
    setIsSupportLoading(true);

    // Prepare RAG knowledge context from store policies & warranties
    const policyDoc = ragDocs.find((d) => d.id === 'rag-01');
    const ragContext = `POLITIQUE DE RETOUR ET GARANTIE OFFICIELLE:
${policyDoc?.content || ''}
${policyDoc?.chunks.map((c) => `- ${c.text}`).join('\n')}`;

    const systemPrompt = `Tu es l'agent de Support Client Autonome de NEXUS ONE.
Tu t'appuies impérativement sur la POLITIQUE DE RETOUR fournie. 
Si le problème relève d'un défaut sous 14 jours, propose un échange immédiat à neuf sans frais ou un avoir avec bonus de 10%. Reste poli, direct et orienté résolution concrète.`;

    const result = await runAgentInference({
      agentType: 'customer_support',
      prompt: query,
      systemPrompt,
      ragContext,
    });

    setSupportChat((prev) => [
      ...prev,
      {
        role: 'agent',
        content: result.text,
        engine: result.engine,
        actionTaken: 'Ticket résolu automatiquement via RAG Policy (rag-01)',
      },
    ]);
    setIsSupportLoading(false);
    speakText(result.text.slice(0, 130));
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-white">Customer Agent · Rétention & Support RAG</h2>
            <span className="text-[11px] font-mono text-rose-400 bg-rose-950/40 px-2 py-0.5 rounded border border-rose-800/40">
              Piliers 6 & 7
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Segmentation RFM prédictive, détection d'attrition (churn) et agent de support autonome ancré RAG.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* ============================================================== */}
        {/* PILLAR 6: CUSTOMER RETENTION & CHURN PREVENTION */}
        {/* ============================================================== */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <TrendingDown className="h-4 w-4 text-sky-400" />
              <h3 className="text-sm font-bold text-white">6. Prévention de l'Attrition (Churn) & Scoring RFM</h3>
            </div>
            <span className="text-[10px] font-mono text-slate-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
              Agent Customer
            </span>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed">
            Calcul continu de la probabilité de churn selon la récence, fréquence et valeur monétaire (RFM).
            Déclenchement instantané d'une offre de réengagement ultra-ciblée.
          </p>

          {/* Customer List */}
          <div className="space-y-2">
            {customers.map((cust) => {
              const isSelected = selectedCustomer.id === cust.id;
              const isAtRisk = cust.churnProbability > 0.6;

              return (
                <div
                  key={cust.id}
                  onClick={() => {
                    setSelectedCustomer(cust);
                    setRetentionTriggered(false);
                  }}
                  className={`p-3 rounded-lg border cursor-pointer transition-all flex items-center justify-between ${
                    isSelected
                      ? 'bg-slate-800/80 border-rose-500/60'
                      : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={cust.avatar}
                      alt={cust.name}
                      className="h-9 w-9 rounded-full object-cover border border-slate-700"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white">{cust.name}</span>
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.2 rounded ${
                            cust.segment === 'Champion'
                              ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                              : cust.segment === 'At-Risk'
                              ? 'bg-rose-950 text-rose-400 border border-rose-800 animate-pulse'
                              : 'bg-slate-800 text-slate-300'
                          }`}
                        >
                          {cust.segment}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        Dépensé: <strong className="text-slate-200">{cust.totalSpent.toFixed(0)}€</strong> ·
                        Dernier achat: <strong className="text-slate-200">{cust.lastOrderDaysAgo} jours</strong>
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 block">Risque Churn</span>
                    <span
                      className={`text-xs font-bold font-mono ${
                        isAtRisk ? 'text-rose-400' : 'text-emerald-400'
                      }`}
                    >
                      {Math.round(cust.churnProbability * 100)}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Detailed Card for Selected Customer */}
          {selectedCustomer && (
            <div className="rounded-lg border border-slate-800 bg-slate-950 p-4 space-y-3 text-xs">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="font-bold text-white">Analyse IA Client : {selectedCustomer.name}</span>
                <span className="text-slate-400 font-mono text-[11px]">
                  Canal Préféré: {selectedCustomer.preferredChannel}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2 rounded bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400">Récence (R)</span>
                  <p className="font-mono font-bold text-white">{selectedCustomer.rfmScore.recency} / 5</p>
                </div>
                <div className="p-2 rounded bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400">Fréquence (F)</span>
                  <p className="font-mono font-bold text-white">{selectedCustomer.rfmScore.frequency} / 5</p>
                </div>
                <div className="p-2 rounded bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400">Montant (M)</span>
                  <p className="font-mono font-bold text-white">{selectedCustomer.rfmScore.monetary} / 5</p>
                </div>
              </div>

              <div className="p-2.5 rounded bg-slate-900/60 border border-slate-800 text-slate-300 leading-relaxed">
                {selectedCustomer.churnProbability > 0.5 ? (
                  <>
                    <strong className="text-rose-400">Diagnostic Agent :</strong> Risque élevé d'attrition détecté suite à une absence d'achat depuis {selectedCustomer.lastOrderDaysAgo} jours. Proposition de rétention : bon d'achat immédiat de 15€ expédié sur {selectedCustomer.preferredChannel} avec validité 7 jours.
                  </>
                ) : (
                  <>
                    <strong className="text-emerald-400">Diagnostic Agent :</strong> Client fidèle engagé. Recommandation : inviter aux ventes privées exclusives sans geste commercial d'urgence.
                  </>
                )}
              </div>

              {selectedCustomer.churnProbability > 0.5 && (
                <button
                  onClick={() => handleTriggerRetention(selectedCustomer)}
                  disabled={retentionTriggered}
                  className="w-full flex items-center justify-center gap-2 rounded-lg bg-rose-600 hover:bg-rose-500 disabled:opacity-50 py-2 font-semibold text-white transition-colors"
                >
                  <Gift className="h-4 w-4" />
                  <span>
                    {retentionTriggered
                      ? 'Workflow WF-01 Déclenché avec Succès'
                      : `Déclencher Offre Rétention WhatsApp (${selectedCustomer.preferredChannel})`}
                  </span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* ============================================================== */}
        {/* PILLAR 7: AUTONOMOUS CUSTOMER SUPPORT AGENT (RAG-POWERED) */}
        {/* ============================================================== */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 flex flex-col h-[650px]">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-3">
            <div className="flex items-center gap-2">
              <Headphones className="h-4 w-4 text-emerald-400" />
              <h3 className="text-sm font-bold text-white">7. Support Client Autonome Ancré RAG</h3>
            </div>
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/40">
              Zero-Hallucination Guard
            </span>
          </div>

          <p className="text-xs text-slate-400 mb-3">
            Résolution autonome de réclamations, litiges et demandes de retour en consultant en temps réel la base légale RAG.
          </p>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto space-y-3 p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs">
            {supportChat.map((msg, i) => (
              <div
                key={i}
                className={`flex flex-col ${msg.role === 'customer' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`rounded-xl px-3.5 py-2.5 max-w-[85%] leading-relaxed ${
                    msg.role === 'customer'
                      ? 'bg-rose-600 text-white rounded-br-none'
                      : 'bg-slate-900 text-slate-200 border border-slate-800 rounded-bl-none'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.content}</p>

                  {msg.actionTaken && (
                    <div className="mt-2 text-[10px] font-mono text-emerald-400 flex items-center gap-1 border-t border-slate-800 pt-1.5">
                      <CheckCircle className="h-3 w-3" />
                      <span>{msg.actionTaken}</span>
                    </div>
                  )}
                </div>

                {msg.engine && (
                  <span className="text-[9px] font-mono text-slate-500 mt-1 px-1">
                    {msg.engine}
                  </span>
                )}
              </div>
            ))}

            {isSupportLoading && (
              <div className="flex items-center gap-2 text-slate-400 text-xs italic">
                <Bot className="h-3.5 w-3.5 text-emerald-400 animate-spin" />
                <span>Consultation de la politique de retour RAG & raisonnement...</span>
              </div>
            )}
          </div>

          {/* Quick Support Scenarios */}
          <div className="py-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            <button
              onClick={() =>
                setSupportInput('Mon colis est arrivé avec un écouteur cassé, puis-je avoir un avoir ou un échange ?')
              }
              className="text-[10px] text-slate-400 hover:text-white bg-slate-900 border border-slate-800 px-2 py-1 rounded whitespace-nowrap"
            >
              📦 Casse transport & Avoir
            </button>
            <button
              onClick={() =>
                setSupportInput('J’ai acheté il y a 22 jours, puis-je encore renvoyer le produit si le carton est ouvert ?')
              }
              className="text-[10px] text-slate-400 hover:text-white bg-slate-900 border border-slate-800 px-2 py-1 rounded whitespace-nowrap"
            >
              📅 Délai de rétractation (22j)
            </button>
          </div>

          {/* Chat Form */}
          <form onSubmit={handleSendSupport} className="flex gap-2 pt-2 border-t border-slate-800">
            <input
              type="text"
              value={supportInput}
              onChange={(e) => setSupportInput(e.target.value)}
              placeholder="Ex: Demande de retour, panne, avoir..."
              className="flex-1 rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-rose-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={isSupportLoading || !supportInput.trim()}
              className="rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 p-2 text-white"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
