import React, { useState } from 'react';
import { useNexus } from '../../context/NexusContext';
import {
  ArrowLeft,
  Zap,
  ShoppingBag,
  TrendingDown,
  RefreshCw,
  Camera,
  Activity,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Cpu,
  Smartphone,
  Sliders,
} from 'lucide-react';
import { ClientAppView } from '../client/ClientAppView';
import { StoreVisionTab } from '../tabs/StoreVisionTab';
import { DashboardTab } from '../tabs/DashboardTab';

export const DualScreenView: React.FC = () => {
  const {
    setAppMode,
    products,
    cart,
    addToCart,
    placeClientOrder,
    triggerMerchantFlashSale,
    triggerRestockSimulation,
    auditLogs,
    clientOrders,
  } = useNexus();

  const [activeScenario, setActiveScenario] = useState<string | null>(null);
  const [activeLeftView, setActiveLeftView] = useState<'vision' | 'dashboard'>('vision');

  const demoProduct = products[1] || products[0]; // Casque Studio Pro-X

  const runScenarioBuy = () => {
    setActiveScenario('buy');
    addToCart(demoProduct, 1);
    setTimeout(() => {
      placeClientOrder({
        fulfillmentType: 'scan_and_go',
      });
      setTimeout(() => setActiveScenario(null), 3000);
    }, 600);
  };

  const runScenarioFlash = () => {
    setActiveScenario('flash');
    triggerMerchantFlashSale(demoProduct.id, 25);
    setTimeout(() => setActiveScenario(null), 4000);
  };

  const runScenarioRestock = () => {
    setActiveScenario('restock');
    triggerRestockSimulation(demoProduct.id, 20);
    setTimeout(() => setActiveScenario(null), 3500);
  };

  return (
    <div className="min-h-screen bg-[#070A11] text-slate-100 flex flex-col font-sans">
      {/* Top Dual Screen Control Bar */}
      <div className="sticky top-0 z-50 bg-[#0E1322]/95 backdrop-blur-md border-b border-slate-800 px-4 py-2 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xl">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setAppMode('merchant')}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition flex items-center gap-1.5 text-xs font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Quitter Vue Miroir</span>
          </button>
          <div className="h-4 w-px bg-slate-700 hidden sm:block" />
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xs sm:text-sm font-bold text-white flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                VUE MIROIR BI-DIRECTIONNELLE (DUAL-VIEW)
              </h2>
              <span className="text-[10px] font-mono px-2 py-0.2 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                Synchronisation Live
              </span>
            </div>
            <p className="text-[10px] sm:text-[11px] text-slate-400">
              Observez l'impact immédiat entre la décision marchand et l'écran du client
            </p>
          </div>
        </div>

        {/* 1-Click Interactive Test Scenarios for Hackathon Jury */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar w-full sm:w-auto justify-end">
          <span className="text-[11px] font-mono text-slate-400 hidden xl:inline">
            Tester un flux :
          </span>

          <button
            onClick={runScenarioBuy}
            disabled={activeScenario !== null}
            className="px-3 py-1.5 rounded-lg bg-emerald-600/30 hover:bg-emerald-600/50 border border-emerald-500/40 text-emerald-300 text-xs font-semibold whitespace-nowrap transition flex items-center gap-1.5 disabled:opacity-50"
            title="Le client achète un article en Scan & Go -> le marchand voit la décrémentation et le portique s'ouvrir"
          >
            <Zap className="w-3.5 h-3.5 text-emerald-400" />
            <span>1. Achat Scan & Go</span>
          </button>

          <button
            onClick={runScenarioFlash}
            disabled={activeScenario !== null}
            className="px-3 py-1.5 rounded-lg bg-amber-600/30 hover:bg-amber-600/50 border border-amber-500/40 text-amber-300 text-xs font-semibold whitespace-nowrap transition flex items-center gap-1.5 disabled:opacity-50"
            title="Le marchand déclenche une promo flash -> l'app client reçoit l'alerte en direct"
          >
            <TrendingDown className="w-3.5 h-3.5 text-amber-400" />
            <span>2. Vente Flash (-25%)</span>
          </button>

          <button
            onClick={runScenarioRestock}
            disabled={activeScenario !== null}
            className="px-3 py-1.5 rounded-lg bg-blue-600/30 hover:bg-blue-600/50 border border-blue-500/40 text-blue-300 text-xs font-semibold whitespace-nowrap transition flex items-center gap-1.5 disabled:opacity-50"
            title="Le robot Evolus réassortit le rayon -> le stock augmente en direct sur le téléphone client"
          >
            <RefreshCw className="w-3.5 h-3.5 text-blue-400" />
            <span>3. Réassort Evolus (+20)</span>
          </button>
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-3 p-3 overflow-hidden">
        {/* LEFT COLUMN (6 cols): Enterprise / Merchant Command Center */}
        <div className="lg:col-span-6 rounded-2xl border border-slate-800 bg-[#0B0F19] overflow-hidden flex flex-col shadow-2xl">
          {/* Subheader Left */}
          <div className="p-3 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-500" />
              <h3 className="text-xs font-bold font-mono tracking-wider text-slate-200">
                CONSOLE MARCHAND · EVOLUS & STORE VISION
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveLeftView('vision')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition ${
                  activeLeftView === 'vision'
                    ? 'bg-rose-600/30 text-rose-300 border border-rose-500/40'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Vision Caméras
              </button>
              <button
                onClick={() => setActiveLeftView('dashboard')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition ${
                  activeLeftView === 'dashboard'
                    ? 'bg-rose-600/30 text-rose-300 border border-rose-500/40'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                KPIs & Stocks
              </button>
            </div>
          </div>

          {/* Left Content Area with Scroll */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-[calc(100vh-130px)]">
            {/* Quick metrics row */}
            <div className="grid grid-cols-3 gap-2">
              <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Stock Casque Studio</span>
                <span className="font-mono text-sm font-bold text-emerald-400">
                  {demoProduct.stock} unités
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Prix Actuel Rayon</span>
                <span className="font-mono text-sm font-bold text-slate-100">
                  {demoProduct.price.toFixed(2)} €
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Commandes Clients</span>
                <span className="font-mono text-sm font-bold text-indigo-400">
                  {clientOrders.length} traitées
                </span>
              </div>
            </div>

            {/* Active Subview */}
            {activeLeftView === 'vision' ? <StoreVisionTab /> : <DashboardTab />}

            {/* Live Synchronized Audit Feed */}
            <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
              <div className="text-[11px] font-mono font-bold text-slate-300 flex items-center justify-between">
                <span>Dernières Actions Synchronisées :</span>
                <span className="text-[10px] text-emerald-400">Temps réel 12ms</span>
              </div>
              <div className="space-y-1.5 max-h-36 overflow-y-auto font-mono text-[10px] text-slate-400">
                {auditLogs.slice(0, 4).map((log) => (
                  <div key={log.id} className="p-1.5 rounded bg-slate-950/70 border border-slate-800/60">
                    <span className="text-emerald-400 font-semibold">[{log.agent}]</span> {log.action} : {log.details}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (6 cols): Customer Mobile Application Screen */}
        <div className="lg:col-span-6 rounded-2xl border border-slate-800 bg-[#080B12] overflow-hidden flex flex-col shadow-2xl relative">
          {/* Subheader Right */}
          <div className="p-3 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
              <h3 className="text-xs font-bold font-mono tracking-wider text-slate-200">
                APPLICATION MOBILE CLIENT · NEXUS SMART SHOPPER
              </h3>
            </div>
            <div className="text-[11px] font-mono text-emerald-400 flex items-center gap-1.5">
              <Smartphone className="w-3.5 h-3.5" />
              <span>Simulateur Client Actif</span>
            </div>
          </div>

          {/* Right Mobile Client View */}
          <div className="flex-1 overflow-y-auto max-h-[calc(100vh-130px)]">
            <ClientAppView />
          </div>
        </div>
      </div>
    </div>
  );
};
