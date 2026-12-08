import React from 'react';
import { useNexus } from '../context/NexusContext';
import {
  LayoutDashboard,
  ShoppingBag,
  Sparkles,
  Users,
  Camera,
  BookOpen,
  ShieldAlert,
  Send,
  GitBranch,
  Cpu,
  Video,
  Target,
  HelpCircle,
  CreditCard,
} from 'lucide-react';

export const Navigation: React.FC = () => {
  const { activeTab, setActiveTab, t, approvals } = useNexus();

  const pendingApprovalsCount = approvals.filter((a) => a.status === 'pending').length;

  const tabs = [
    { id: 'dashboard', label: t('nav_dashboard'), icon: LayoutDashboard },
    { id: 'paypal', label: '💳 PayPal Direct & IA', icon: CreditCard, badge: 'Nouveau' },
    { id: 'client_preview', label: '📱 App Client (Shopper)', icon: ShoppingBag, badge: 'Nouveau' },
    { id: 'video_intelligence', label: '🎥 Video Intelligence', icon: Video, badge: 'V4' },
    { id: 'mission_engine', label: '🎯 Mission Engine', icon: Target },
    { id: 'shopping', label: t('nav_shopping'), icon: ShoppingBag },
    { id: 'product_agent', label: t('nav_product_agent'), icon: Sparkles },
    { id: 'customer_agent', label: t('nav_customer_agent'), icon: Users },
    { id: 'store_vision', label: t('nav_store_vision'), icon: Camera },
    { id: 'rag', label: t('nav_rag'), icon: BookOpen },
    {
      id: 'trust',
      label: t('nav_trust'),
      icon: ShieldAlert,
      badge: pendingApprovalsCount > 0 ? pendingApprovalsCount : undefined,
    },
    { id: 'channels', label: t('nav_channels'), icon: Send },
    { id: 'evolus', label: t('nav_evolus'), icon: GitBranch },
    { id: 'amd_hub', label: t('nav_amd_hub'), icon: Cpu },
    { id: 'why_nexus', label: '💡 Why NEXUS?', icon: HelpCircle },
  ];

  return (
    <nav className="border-b border-slate-800 bg-[#0E1322] px-4 py-2">
      <div className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-medium transition-all ${
                isActive
                  ? 'bg-rose-600/15 text-rose-400 border border-rose-500/40 shadow-sm'
                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
              }`}
            >
              <Icon className={`h-4 w-4 ${isActive ? 'text-rose-500' : 'text-slate-400'}`} />
              <span>{tab.label}</span>
              {tab.badge && (
                <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-500 px-1 text-[10px] font-bold text-slate-950">
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
