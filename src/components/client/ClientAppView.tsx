import React, { useState } from 'react';
import { useNexus } from '../../context/NexusContext';
import {
  ShoppingBag,
  Zap,
  Bot,
  Package,
  Sparkles,
  MapPin,
  ArrowLeft,
  Smartphone,
  Monitor,
  ShieldCheck,
  CheckCircle2,
  Cpu,
} from 'lucide-react';
import { ClientCatalogTab } from './ClientCatalogTab';
import { ClientInStoreScanTab } from './ClientInStoreScanTab';
import { ClientAiAssistantTab } from './ClientAiAssistantTab';
import { ClientOrdersTab } from './ClientOrdersTab';
import { ClientCartModal } from './ClientCartModal';
import { ClientOrder } from '../../types/nexus';

export const ClientAppView: React.FC = () => {
  const {
    setAppMode,
    cart,
    addToCart,
    clientLoyaltyPoints,
    clientOrders,
    clientFlashOffer,
    setClientFlashOffer,
    products,
    t,
  } = useNexus();

  const [clientTab, setClientTab] = useState<'catalog' | 'scan_and_go' | 'ai_assistant' | 'orders'>('scan_and_go');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileFrame, setIsMobileFrame] = useState(false);
  const [lastNotification, setLastNotification] = useState<string | null>(null);

  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleOrderSuccess = (order: ClientOrder) => {
    setLastNotification(`Commande #${order.orderNumber} enregistrée avec succès !`);
    setTimeout(() => setLastNotification(null), 6000);
  };

  const navItems = [
    { id: 'scan_and_go', label: 'Scan & Go (Magasin)', icon: Zap, badge: 'Direct' },
    { id: 'catalog', label: 'Catalogue & Rayons', icon: ShoppingBag },
    { id: 'ai_assistant', label: 'Assistant Shopping IA', icon: Bot, badge: 'IA' },
    {
      id: 'orders',
      label: 'Mes Achats',
      icon: Package,
      badge: clientOrders.length > 0 ? `${clientOrders.length}` : undefined,
    },
  ];

  const content = (
    <div className="flex-1 flex flex-col min-h-screen bg-[#080B12] text-slate-100 font-sans">
      {/* Top Client Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-800 bg-[#0E1322]/95 backdrop-blur-md">
        {/* Top Sync status banner */}
        <div className="bg-emerald-950/60 border-b border-emerald-800/40 px-4 py-1.5 text-[11px] font-mono flex items-center justify-between text-emerald-300">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>NEXUS CLIENT · Synchronisé en temps réel avec la plateforme Marchand</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-slate-400">Magasin : Paris Haussmann</span>
            <button
              onClick={() => setAppMode('merchant')}
              className="text-xs font-semibold px-2.5 py-0.5 rounded-lg bg-emerald-600/30 hover:bg-emerald-600/50 text-emerald-200 border border-emerald-500/40 transition flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Retour Console Marchand HQ
            </button>
          </div>
        </div>

        {/* Live Broadcast Flash Sale Alert */}
        {clientFlashOffer && (
          <div className="bg-gradient-to-r from-amber-600 via-rose-600 to-amber-600 p-[1px] shadow-lg animate-fadeIn">
            <div className="bg-[#0B0F19] px-4 py-2 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-400 font-bold font-mono text-[10px] uppercase border border-amber-500/30 animate-pulse">
                  ⚡ Offre Flash Active
                </span>
                <span className="font-semibold text-slate-100">{clientFlashOffer.title}</span>
                <span className="text-emerald-400 font-mono font-bold">
                  {clientFlashOffer.promoPrice.toFixed(2)} €{' '}
                  <s className="text-slate-500 text-[11px] font-normal font-mono">
                    {clientFlashOffer.originalPrice.toFixed(2)} €
                  </s>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    const p = products.find((prod) => prod.id === clientFlashOffer.productId);
                    if (p) addToCart(p, 1);
                    setIsCartOpen(true);
                  }}
                  className="px-3 py-1 rounded-lg bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-400 hover:to-rose-400 text-slate-950 font-bold text-xs transition shadow-md shadow-amber-950"
                >
                  Ajouter au panier (-{clientFlashOffer.discountPercent}%)
                </button>
                <button
                  onClick={() => setClientFlashOffer(null)}
                  className="text-slate-400 hover:text-white text-xs px-1"
                  title="Masquer"
                >
                  ✕
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Main Navbar */}
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 p-0.5 flex items-center justify-center">
              <div className="w-full h-full bg-[#0E1322] rounded-[10px] flex items-center justify-center text-emerald-400 font-bold font-mono text-base">
                NX
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm font-bold text-slate-100 uppercase tracking-wider">
                  NEXUS SMART SHOPPER
                </h1>
                <span className="text-[10px] font-mono px-2 py-0.2 rounded bg-slate-800 text-emerald-400 border border-slate-700">
                  Client App
                </span>
              </div>
              <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
                <MapPin className="w-3 h-3 text-emerald-400" />
                <span>Boutique Paris Haussmann</span>
                <span>·</span>
                <span className="text-emerald-400">Ouvert jusqu'à 20h</span>
              </div>
            </div>
          </div>

          {/* Right Header items: Points & Cart */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Viewport switch (Mobile vs Desktop) */}
            <button
              onClick={() => setIsMobileFrame(!isMobileFrame)}
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 text-xs hover:border-slate-700 transition"
              title="Basculer vue smartphone"
            >
              {isMobileFrame ? (
                <>
                  <Monitor className="w-3.5 h-3.5 text-blue-400" />
                  <span>Vue Large</span>
                </>
              ) : (
                <>
                  <Smartphone className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Format Smartphone</span>
                </>
              )}
            </button>

            {/* Loyalty points */}
            <div className="p-1.5 sm:px-3 sm:py-1.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center gap-1.5 text-xs">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <div className="font-mono font-bold text-amber-300">{clientLoyaltyPoints}</div>
              <span className="hidden sm:inline text-slate-400 text-[11px]">pts fidélité</span>
            </div>

            {/* Cart Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs transition flex items-center gap-2 shadow-lg shadow-emerald-950/40"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Mon Panier</span>
              {cartItemsCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-white text-emerald-700 font-bold text-[11px] flex items-center justify-center font-mono">
                  {cartItemsCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Client Subnavigation Tabs */}
        <div className="border-t border-slate-800/80 bg-slate-950/60 px-4">
          <div className="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto no-scrollbar py-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = clientTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => setClientTab(item.id as any)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                    isActive
                      ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/40 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="text-[9px] font-mono px-1.5 py-0.2 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Real-time sync alert if just placed an order */}
      {lastNotification && (
        <div className="max-w-7xl mx-auto px-4 mt-3 w-full">
          <div className="p-3 rounded-xl bg-emerald-950/50 border border-emerald-800/60 text-emerald-300 text-xs flex items-center justify-between animate-fadeIn">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>{lastNotification}</span>
            </div>
            <button
              onClick={() => setClientTab('orders')}
              className="text-[11px] underline hover:text-white"
            >
              Voir le pass de retrait →
            </button>
          </div>
        </div>
      )}

      {/* Main Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 pb-20">
        {clientTab === 'scan_and_go' && <ClientInStoreScanTab />}
        {clientTab === 'catalog' && <ClientCatalogTab />}
        {clientTab === 'ai_assistant' && <ClientAiAssistantTab />}
        {clientTab === 'orders' && <ClientOrdersTab />}
      </main>

      {/* Bottom Sticky Quick Bar for Mobile */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0E1322]/95 backdrop-blur-md border-t border-slate-800 p-2 flex items-center justify-around text-xs">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = clientTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setClientTab(item.id as any)}
              className={`flex flex-col items-center gap-1 p-1 text-[10px] ${
                isActive ? 'text-emerald-400 font-bold' : 'text-slate-400'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label.split(' ')[0]}</span>
            </button>
          );
        })}
        <button
          onClick={() => setIsCartOpen(true)}
          className="flex flex-col items-center gap-1 p-1 text-[10px] text-emerald-400 font-bold relative"
        >
          <ShoppingBag className="w-5 h-5" />
          <span>Panier ({cartItemsCount})</span>
        </button>
      </div>

      {/* Cart Modal */}
      <ClientCartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onOrderSuccess={handleOrderSuccess}
      />
    </div>
  );

  if (isMobileFrame) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
        {/* Switch back button */}
        <div className="w-full max-w-sm mb-3 flex items-center justify-between text-xs text-slate-400">
          <button
            onClick={() => setAppMode('merchant')}
            className="flex items-center gap-1.5 text-emerald-400 hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Retour Console Marchand
          </button>
          <button
            onClick={() => setIsMobileFrame(false)}
            className="text-slate-400 hover:text-white"
          >
            Quitter simulation mobile
          </button>
        </div>

        {/* Mobile Mockup Frame */}
        <div className="w-full max-w-sm h-[844px] rounded-[48px] border-[8px] border-slate-800 bg-[#080B12] shadow-2xl overflow-hidden flex flex-col relative ring-1 ring-slate-700/50">
          {/* Dynamic Island / Notch */}
          <div className="absolute top-2 inset-x-0 mx-auto w-28 h-5 bg-black rounded-full z-50 flex items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-800" />
          </div>

          <div className="flex-1 overflow-y-auto pt-6">
            {content}
          </div>
        </div>
      </div>
    );
  }

  return content;
};
