import React from 'react';
import { useNexus } from '../context/NexusContext';
import {
  Cpu,
  Globe,
  Eye,
  Volume2,
  VolumeX,
  ShoppingBag,
  ShieldCheck,
  Activity,
  Play,
  HelpCircle,
  ToggleLeft,
  ToggleRight,
  Radio,
  Zap,
  CreditCard,
} from 'lucide-react';
import { Language } from '../types/nexus';

export const Header: React.FC = () => {
  const {
    amdInfo,
    payPalConfig,
    language,
    setLanguage,
    t,
    isHighContrast,
    toggleHighContrast,
    isVoiceEnabled,
    toggleVoice,
    cart,
    setIsAmdModalOpen,
    setIsVoiceModalOpen,
    setActiveTab,
    demoMode,
    toggleDemoMode,
    openWhyModal,
    runPrimaryScenario,
    primaryScenarioRunning,
    setAppMode,
  } = useNexus();

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const languagesList: { code: Language; label: string }[] = [
    { code: 'fr', label: 'FR' },
    { code: 'en', label: 'EN' },
    { code: 'es', label: 'ES' },
    { code: 'pt', label: 'PT' },
    { code: 'ar', label: 'AR' },
    { code: 'wo', label: 'WO' }, // Wolof
    { code: 'sw', label: 'SW' }, // Swahili
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800 bg-[#0B0F19]/95 backdrop-blur-md">
      {/* Top micro banner for DEMO vs REAL MODE notice */}
      <div
        className={`px-4 py-1 text-[11px] font-mono flex items-center justify-between border-b ${
          demoMode
            ? 'bg-amber-950/40 border-amber-900/40 text-amber-300'
            : 'bg-emerald-950/40 border-emerald-900/40 text-emerald-300'
        }`}
      >
        <div className="flex items-center gap-2">
          <span className="font-bold">
            {demoMode ? '⚠️ MODE : DEMO / SIMULATION' : '🟢 MODE : PRODUCTION / REAL RUNTIME'}
          </span>
          <span className="text-slate-400 hidden sm:inline">·</span>
          <span className="text-slate-400 hidden sm:inline">
            {demoMode
              ? 'Exécution locale sans blocage pour jury · Statut AMD réel préservé'
              : 'Appels directs vers les endpoints vLLM AMD ROCm et Evolus'}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleDemoMode}
            className="flex items-center gap-1.5 hover:text-white underline text-[10px]"
          >
            {demoMode ? (
              <>
                <ToggleLeft className="h-3.5 w-3.5 text-amber-400" />
                <span>Passer en Mode Réel</span>
              </>
            ) : (
              <>
                <ToggleRight className="h-3.5 w-3.5 text-emerald-400" />
                <span>Passer en Mode Démo</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6">
        {/* Brand & Tagline */}
        <div className="flex items-center gap-3">
          <div
            onClick={() => setActiveTab('dashboard')}
            className="flex cursor-pointer items-center gap-2.5 text-white transition-opacity hover:opacity-90"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-rose-600 to-red-700 shadow-lg shadow-rose-900/30">
              <Activity className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold tracking-tight text-base sm:text-lg text-white">NEXUS ONE</span>
                <span className="rounded bg-rose-950/60 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-rose-400 border border-rose-800/50">
                  V4 · AUTONOMOUS COMMERCE OS
                </span>
                <span className="rounded bg-indigo-950/60 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-indigo-300 border border-indigo-800/50 hidden md:inline">
                  AMD × EVOLUS
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium hidden sm:block">
                “Give AI the objective. <span className="text-slate-200">NEXUS ONE plans, reasons, governs, executes and learns.</span>”
              </p>
            </div>
          </div>
        </div>

        {/* AMD Status & Global Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* 1-Click Client Portal Switcher */}
          <button
            onClick={() => setAppMode('client')}
            title="Basculer vers l'application mobile et web dédiée aux clients"
            className="flex items-center gap-1.5 rounded-lg bg-emerald-950/60 border border-emerald-500/50 hover:bg-emerald-900/60 px-3 py-1.5 text-xs font-mono font-bold text-emerald-300 transition-colors shadow-sm"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-emerald-400" />
            <span className="hidden sm:inline">📱 App Client</span>
            <span className="sm:hidden">Client</span>
          </button>

          {/* 1-Click Dual Screen / Split View Switcher */}
          <button
            onClick={() => setAppMode('split')}
            title="Ouvrir la vue miroir côte-à-côte (Console Marchand + Smartphone Client en direct)"
            className="flex items-center gap-1.5 rounded-lg bg-indigo-950/60 border border-indigo-500/50 hover:bg-indigo-900/60 px-3 py-1.5 text-xs font-mono font-bold text-indigo-300 transition-colors shadow-sm"
          >
            <Zap className="h-3.5 w-3.5 text-indigo-400" />
            <span className="hidden md:inline">⚡ Vue Miroir (Dual)</span>
            <span className="md:hidden">Miroir</span>
          </button>

          {/* 1-Click Video Intelligence Demo Shortcut */}
          <button
            onClick={() => setActiveTab('video_intelligence')}
            title="Ouvrir le Video Intelligence Engine (V4)"
            className="hidden sm:flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-rose-600 to-red-700 hover:from-rose-500 hover:to-red-600 px-3 py-1.5 text-xs font-bold text-white shadow-md shadow-rose-950 transition-all"
          >
            <Play className="h-3 w-3 fill-white" />
            <span>🎥 Démo Vidéo (V4)</span>
          </button>

          {/* 1-Click Mission Engine Shortcut */}
          <button
            onClick={() => setActiveTab('mission_engine')}
            title="Ouvrir le Mission Engine & Débat Multi-Agents"
            className="hidden xl:flex items-center gap-1.5 rounded-lg bg-indigo-950/60 border border-indigo-600/50 hover:bg-indigo-900/60 px-2.5 py-1.5 text-xs font-mono font-bold text-indigo-300 transition-colors"
          >
            <span>🎯 Mission Engine</span>
          </button>

          {/* Why Did NEXUS ONE Do This Button */}
          <button
            onClick={() => openWhyModal('ACT-SHOPPING-001')}
            title="Explications de gouvernance opérationnelle"
            className="flex items-center gap-1.5 rounded-lg bg-amber-950/40 border border-amber-600/50 hover:bg-amber-900/50 px-2.5 py-1.5 text-xs font-mono font-medium text-amber-300 transition-colors"
          >
            <HelpCircle className="h-3.5 w-3.5 text-amber-400" />
            <span className="hidden md:inline">Why did NEXUS do this?</span>
            <span className="md:hidden">Why?</span>
          </button>

          {/* Gemini Live Voice Conversation Button */}
          <button
            onClick={() => setIsVoiceModalOpen(true)}
            title="Ouvrir la conversation vocale temps réel avec Gemini 3.8 Live"
            className="flex items-center gap-1.5 rounded-lg bg-indigo-950/50 border border-indigo-500/50 hover:bg-indigo-900/60 px-2.5 py-1.5 text-xs font-mono font-bold text-indigo-300 transition-colors shadow-sm"
          >
            <Radio className="h-3.5 w-3.5 text-indigo-400 animate-pulse" />
            <span className="hidden sm:inline">🎙️ Gemini Live</span>
            <span className="sm:hidden">🎙️</span>
          </button>

          {/* AMD Status Badge (Strict 3 states) */}
          <button
            onClick={() => setIsAmdModalOpen(true)}
            title="Gérer la configuration de l'infrastructure AMD ROCm & vLLM"
            className={`group flex items-center gap-2 rounded-lg px-2.5 sm:px-3 py-1.5 text-xs font-mono font-medium transition-all border ${
              amdInfo.state === 'AMD GPU VERIFIED'
                ? 'bg-emerald-950/40 border-emerald-700/60 text-emerald-300 shadow-sm shadow-emerald-950'
                : amdInfo.state === 'AMD ENDPOINT CONFIGURED — VERIFICATION PENDING'
                ? 'bg-amber-950/40 border-amber-600/60 text-amber-300 animate-pulse'
                : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-rose-700/60 hover:text-white'
            }`}
          >
            <span className="relative flex h-2 w-2">
              {amdInfo.state === 'AMD GPU VERIFIED' ? (
                <>
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
                </>
              ) : amdInfo.state === 'AMD ENDPOINT CONFIGURED — VERIFICATION PENDING' ? (
                <>
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500"></span>
                </>
              ) : (
                <span className="relative inline-flex h-2 w-2 rounded-full bg-slate-500"></span>
              )}
            </span>

            <Cpu className="h-3.5 w-3.5" />
            <span className="tracking-wide hidden xl:inline">{amdInfo.state}</span>
            <span className="tracking-wide xl:hidden">
              {amdInfo.state === 'AMD GPU VERIFIED'
                ? 'AMD VERIFIED'
                : amdInfo.state === 'AMD ENDPOINT CONFIGURED — VERIFICATION PENDING'
                ? 'AMD PENDING'
                : 'NO AMD'}
            </span>
          </button>

          {/* PayPal Gateway Button */}
          <button
            onClick={() => setActiveTab('paypal')}
            title="Passerelle de paiement direct PayPal & IA Anti-fraude"
            className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-mono font-medium transition-all border border-[#0079C1]/40 bg-[#003087]/20 text-[#0079C1] hover:bg-[#003087]/35 hover:border-[#0079C1]"
          >
            <CreditCard className="h-3.5 w-3.5 text-[#0079C1]" />
            <span className="hidden sm:inline font-bold">PayPal</span>
            <span className="text-[9px] uppercase font-mono px-1 py-0.5 rounded bg-blue-500/20 text-blue-300 font-semibold">
              {payPalConfig.mode}
            </span>
          </button>

          {/* Multilingual Selector (7 languages) */}
          <div className="flex items-center rounded-lg bg-slate-900 border border-slate-800 p-0.5 text-xs font-medium text-slate-300">
            <Globe className="ml-1.5 mr-1 h-3.5 w-3.5 text-slate-400" />
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="bg-transparent border-0 text-white font-mono text-xs focus:ring-0 focus:outline-none cursor-pointer pr-1"
            >
              <option value="fr" className="bg-slate-900 text-white">FR (Français)</option>
              <option value="en" className="bg-slate-900 text-white">EN (English)</option>
              <option value="es" className="bg-slate-900 text-white">ES (Español)</option>
              <option value="pt" className="bg-slate-900 text-white">PT (Português)</option>
              <option value="ar" className="bg-slate-900 text-white">AR (العربية)</option>
              <option value="wo" className="bg-slate-900 text-white">WO (Wolof)</option>
              <option value="sw" className="bg-slate-900 text-white">SW (Swahili)</option>
            </select>
          </div>

          {/* Accessibility: High Contrast & Voice */}
          <div className="flex items-center gap-1">
            <button
              onClick={toggleHighContrast}
              title={t('high_contrast')}
              className={`rounded-lg p-2 text-xs border transition-colors ${
                isHighContrast
                  ? 'bg-yellow-400 text-black border-yellow-300 font-bold'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
              }`}
            >
              <Eye className="h-4 w-4" />
            </button>

            <button
              onClick={toggleVoice}
              title={t('voice_feedback')}
              className={`rounded-lg p-2 text-xs border transition-colors ${
                isVoiceEnabled
                  ? 'bg-rose-600 text-white border-rose-500'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
              }`}
            >
              {isVoiceEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </button>
          </div>

          {/* Cart Button */}
          <button
            onClick={() => setActiveTab('shopping')}
            className="flex items-center gap-1.5 rounded-lg bg-slate-900 border border-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:border-slate-700 hover:text-white"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-rose-500" />
            {totalCartCount > 0 && (
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-rose-600 text-[10px] font-bold text-white">
                {totalCartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
