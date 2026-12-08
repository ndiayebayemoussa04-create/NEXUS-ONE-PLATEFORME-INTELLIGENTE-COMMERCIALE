import React from 'react';
import {
  CheckCircle2,
  XCircle,
  HelpCircle,
  ShieldCheck,
  Zap,
  TrendingUp,
  Cpu,
  Layers,
  ArrowRight,
  Bot,
  Brain,
  Video,
} from 'lucide-react';

export const WhyNexusTab: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in font-sans">
      {/* Header */}
      <div className="rounded-2xl border border-rose-500/30 bg-gradient-to-r from-slate-900 via-[#13192B] to-slate-900 p-6 shadow-xl relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <span className="rounded-md bg-rose-950 px-2.5 py-1 text-xs font-mono font-bold text-rose-400 border border-rose-800">
              POSITIONNEMENT STRATÉGIQUE V4
            </span>
            <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white mt-2">
              Pourquoi NEXUS ONE ?
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-400 max-w-3xl">
              Comprendre la rupture fondamentale entre les outils d'IA classiques et un véritable système d'exploitation commercial autonome.
            </p>
          </div>
        </div>
      </div>

      {/* Conceptual Comparison Grid */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {/* 1. Traditional Software */}
        <div className="rounded-2xl border border-slate-800 bg-[#0E1322] p-5 space-y-3">
          <div className="text-xs font-mono font-bold uppercase text-slate-400">1. Logiciel Traditionnel</div>
          <h3 className="text-sm font-bold text-white">Règles Statiques</h3>
          <p className="text-xs text-slate-400">
            Formulaires rigides, ERP passif, automatismes linéaires "si ceci alors cela". Aucune capacité d'adaptation ni d'interprétation contextuelle.
          </p>
          <div className="rounded-lg bg-slate-900 p-2.5 text-[11px] font-mono text-slate-400 border border-slate-800">
            ❌ Ne comprend pas
          </div>
        </div>

        {/* 2. Chatbot */}
        <div className="rounded-2xl border border-slate-800 bg-[#0E1322] p-5 space-y-3">
          <div className="text-xs font-mono font-bold uppercase text-slate-400">2. Chatbot Classique</div>
          <h3 className="text-sm font-bold text-white">Bavardage Passif</h3>
          <p className="text-xs text-slate-400">
            Attend qu'on lui pose une question. Génère du texte. N'a aucun impact opérationnel, n'exécute aucune transaction et ne protège pas les marges.
          </p>
          <div className="rounded-lg bg-slate-900 p-2.5 text-[11px] font-mono text-slate-400 border border-slate-800">
            💬 Se contente de répondre
          </div>
        </div>

        {/* 3. Copilot */}
        <div className="rounded-2xl border border-slate-800 bg-[#0E1322] p-5 space-y-3">
          <div className="text-xs font-mono font-bold uppercase text-slate-400">3. Copilot</div>
          <h3 className="text-sm font-bold text-white">Assistance Manuelle</h3>
          <p className="text-xs text-slate-400">
            Suggère du texte ou du code sous le curseur de l'humain. Exige une présence permanente et ne résout pas la décomposition d'un objectif business.
          </p>
          <div className="rounded-lg bg-slate-900 p-2.5 text-[11px] font-mono text-slate-400 border border-slate-800">
            🤝 Assiste l'opérateur
          </div>
        </div>

        {/* 4. Single Autonomous Agent */}
        <div className="rounded-2xl border border-slate-800 bg-[#0E1322] p-5 space-y-3">
          <div className="text-xs font-mono font-bold uppercase text-slate-400">4. Agent Isolé</div>
          <h3 className="text-sm font-bold text-white">Action Non Gouvernée</h3>
          <p className="text-xs text-slate-400">
            Prend des initiatives isolées sans contrôle financier. Risque de brader les stocks, d'inventer des garanties ou de violer les règles de marge.
          </p>
          <div className="rounded-lg bg-slate-900 p-2.5 text-[11px] font-mono text-amber-400 border border-slate-800">
            ⚠️ Agit sans garde-fous
          </div>
        </div>

        {/* 5. NEXUS ONE */}
        <div className="rounded-2xl border-2 border-rose-500 bg-gradient-to-b from-rose-950/40 via-[#0E1322] to-[#0E1322] p-5 space-y-3 shadow-xl shadow-rose-950/30">
          <div className="text-xs font-mono font-bold uppercase text-rose-400">5. NEXUS ONE V4</div>
          <h3 className="text-sm font-bold text-white">Autonomous Commerce OS</h3>
          <p className="text-xs text-slate-300">
            Reçoit un objectif d'entreprise, délibère avec 10 agents, ingère texte & flux vidéo, simule les profits, applique la Constitution et orchestre Evolus.
          </p>
          <div className="rounded-lg bg-rose-950 text-rose-300 p-2.5 text-[11px] font-mono font-bold border border-rose-800">
            ⚡ Planifie, gouverne, agit & apprend
          </div>
        </div>
      </div>

      {/* Pillars Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-2xl border border-slate-800 bg-[#0E1322] p-5 space-y-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-950 text-indigo-400 border border-indigo-800">
            <Brain className="h-5 w-5" />
          </div>
          <h3 className="text-base font-bold text-white">Mission Engine & 10 Agents</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            NEXUS ONE transforme un objectif d'entreprise complexe en un plan d'action déterministe avec arbitrage contradictoire entre Ventes, Finance, Pricing, Support, Vision et Gouvernance.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#0E1322] p-5 space-y-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-950 text-rose-400 border border-rose-800">
            <Video className="h-5 w-5" />
          </div>
          <h3 className="text-base font-bold text-white">Video Intelligence Engine</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Perception multimodale complète : extraction audio, transcription, OCR textuel in-video, sampling de frames et transformation en preuves horodatées RAG exploitables par Evolus.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#0E1322] p-5 space-y-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-950 text-emerald-400 border border-emerald-800">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <h3 className="text-base font-bold text-white">Constitution & Immutabilité SHA-256</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            10 Règles inaliénables interdisent la violation silencieuse des marges (≥ 25%), l'invention de spécifications et l'utilisation de données sans consentement. Chaque décision est scellée par hash cryptographique.
          </p>
        </div>
      </div>
    </div>
  );
};
