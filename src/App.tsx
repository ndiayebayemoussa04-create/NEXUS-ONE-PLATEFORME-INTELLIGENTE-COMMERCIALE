import React from 'react';
import { NexusProvider, useNexus } from './context/NexusContext';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { AmdRocmHubModal } from './components/AmdRocmHubModal';
import { DashboardTab } from './components/tabs/DashboardTab';
import { ShoppingDiscoveryTab } from './components/tabs/ShoppingDiscoveryTab';
import { ProductAgentTab } from './components/tabs/ProductAgentTab';
import { CustomerAgentTab } from './components/tabs/CustomerAgentTab';
import { StoreVisionTab } from './components/tabs/StoreVisionTab';
import { RagKnowledgeTab } from './components/tabs/RagKnowledgeTab';
import { TrustGovernanceTab } from './components/tabs/TrustGovernanceTab';
import { MultichannelTab } from './components/tabs/MultichannelTab';
import { EvolusWorkflowTab } from './components/tabs/EvolusWorkflowTab';
import { AmdHubTab } from './components/tabs/AmdHubTab';
import { VideoIntelligenceTab } from './components/tabs/VideoIntelligenceTab';
import { MissionEngineTab } from './components/tabs/MissionEngineTab';
import { WhyNexusTab } from './components/tabs/WhyNexusTab';
import { PayPalCommerceTab } from './components/tabs/PayPalCommerceTab';
import { WhyExplanationModal } from './components/WhyExplanationModal';
import { LiveVoiceModal } from './components/LiveVoiceModal';
import { ClientAppView } from './components/client/ClientAppView';
import { DualScreenView } from './components/split/DualScreenView';

const AppContent: React.FC = () => {
  const {
    activeTab,
    isHighContrast,
    selectedWhyExplanation,
    closeWhyModal,
    isVoiceModalOpen,
    setIsVoiceModalOpen,
    appMode,
  } = useNexus();

  // If in Split Screen Mode (Dual View), render side-by-side Merchant + Client
  if (appMode === 'split') {
    return <DualScreenView />;
  }

  // If in dedicated Client App Mode, render the full shopper portal
  if (appMode === 'client') {
    return <ClientAppView />;
  }

  return (
    <div className={`min-h-screen bg-[#0B0F19] text-slate-100 flex flex-col font-sans ${isHighContrast ? 'high-contrast' : ''}`}>
      {/* Top Header */}
      <Header />

      {/* Main Tab Navigation */}
      <Navigation />

      {/* Main Workspace Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 pb-16">
        {activeTab === 'dashboard' && <DashboardTab />}
        {activeTab === 'paypal' && <PayPalCommerceTab />}
        {activeTab === 'video_intelligence' && <VideoIntelligenceTab />}
        {activeTab === 'mission_engine' && <MissionEngineTab />}
        {activeTab === 'client_preview' && <ClientAppView />}
        {activeTab === 'shopping' && <ShoppingDiscoveryTab />}
        {activeTab === 'product_agent' && <ProductAgentTab />}
        {activeTab === 'customer_agent' && <CustomerAgentTab />}
        {activeTab === 'store_vision' && <StoreVisionTab />}
        {activeTab === 'rag' && <RagKnowledgeTab />}
        {activeTab === 'trust' && <TrustGovernanceTab />}
        {activeTab === 'channels' && <MultichannelTab />}
        {activeTab === 'evolus' && <EvolusWorkflowTab />}
        {activeTab === 'amd_hub' && <AmdHubTab />}
        {activeTab === 'why_nexus' && <WhyNexusTab />}
      </main>

      {/* AMD ROCm Hub Modal */}
      <AmdRocmHubModal />

      {/* Why Did NEXUS ONE Do This Modal */}
      <WhyExplanationModal
        explanation={selectedWhyExplanation}
        onClose={closeWhyModal}
      />

      {/* Gemini 3.8 Live Voice Assistant Modal */}
      <LiveVoiceModal
        isOpen={isVoiceModalOpen}
        onClose={() => setIsVoiceModalOpen(false)}
      />

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-[#080B12] py-4 text-center text-xs text-slate-500 font-mono">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div>
            NEXUS ONE · Autonomous Commerce Intelligence Platform
          </div>
          <div className="flex items-center gap-3 text-slate-400">
            <span>ROCm 6.2</span>
            <span>·</span>
            <span>vLLM Open-Weight Engine</span>
            <span>·</span>
            <span>Autonomous DAG Runtime</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <NexusProvider>
      <AppContent />
    </NexusProvider>
  );
}
