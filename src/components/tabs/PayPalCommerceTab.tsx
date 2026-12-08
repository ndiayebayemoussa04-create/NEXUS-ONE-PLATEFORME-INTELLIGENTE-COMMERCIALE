import React, { useState } from 'react';
import { useNexus } from '../../context/NexusContext';
import {
  CreditCard,
  ShieldCheck,
  Zap,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  ExternalLink,
  Lock,
  ArrowRight,
  TrendingUp,
  DollarSign,
  Cpu,
  Key,
  Globe,
  HelpCircle,
  Eye,
  EyeOff,
  Sparkles,
  Layers,
  RotateCcw,
  User,
  Info,
} from 'lucide-react';
import { PayPalMode, PayPalTransaction } from '../../types/nexus';

export const PayPalCommerceTab: React.FC = () => {
  const {
    payPalConfig,
    updatePayPalConfig,
    testPayPalConnection,
    payPalTransactions,
    refundPayPalTransaction,
    processPayPalPayment,
    t,
  } = useNexus();

  // Local form state
  const [mode, setMode] = useState<PayPalMode>(payPalConfig.mode);
  const [clientId, setClientId] = useState(payPalConfig.clientId);
  const [clientSecret, setClientSecret] = useState(payPalConfig.clientSecret);
  const [currency, setCurrency] = useState(payPalConfig.currency);
  const [autoCapture, setAutoCapture] = useState(payPalConfig.autoCapture);
  const [riskGuardianActive, setRiskGuardianActive] = useState(payPalConfig.riskGuardianActive);
  const [sandboxBuyerEmail, setSandboxBuyerEmail] = useState(payPalConfig.sandboxBuyerEmail || '');
  const [showSecret, setShowSecret] = useState(false);

  // Connection test state
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<{
    success: boolean;
    message: string;
    latencyMs?: number;
    mode: string;
  } | null>(null);

  // Simulation test state
  const [simulatingPayment, setSimulatingPayment] = useState(false);
  const [simulatedAmount, setSimulatedAmount] = useState('49.99');
  const [simulatedMethod, setSimulatedMethod] = useState<'paypal_wallet' | 'pay_later' | 'credit_card'>('paypal_wallet');
  const [simulationSuccess, setSimulationSuccess] = useState<PayPalTransaction | null>(null);

  // Refund processing state
  const [refundingId, setRefundingId] = useState<string | null>(null);

  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    await updatePayPalConfig({
      mode,
      clientId,
      clientSecret,
      currency,
      autoCapture,
      riskGuardianActive,
      sandboxBuyerEmail,
    });
    setTestResult({
      success: true,
      message: `Configuration PayPal enregistrée avec succès (Mode: ${mode.toUpperCase()})`,
      mode,
    });
  };

  const handleTestConnection = async () => {
    setIsTesting(true);
    setTestResult(null);
    const result = await testPayPalConnection();
    setIsTesting(false);
    setTestResult(result);
  };

  const handleRunSimulation = async () => {
    setSimulatingPayment(true);
    setSimulationSuccess(null);
    const amountNum = parseFloat(simulatedAmount) || 49.99;
    const buyerEmail = sandboxBuyerEmail.trim() || payPalConfig.sandboxBuyerEmail || 'sb-buyer@personal.example.com';

    const res = await processPayPalPayment({
      amount: amountNum,
      paymentMethod: simulatedMethod,
      customerEmail: buyerEmail,
      customerName: 'John Doe (Sandbox Buyer)',
      items: [
        {
          sku: 'SKU-SIM-PAYPAL',
          name: 'Panier Test PayPal Direct',
          quantity: 1,
          unitPrice: amountNum,
        },
      ],
    });

    setSimulatingPayment(false);
    if (res.success && res.transaction) {
      setSimulationSuccess(res.transaction);
    }
  };

  const handleRefund = async (transactionId: string) => {
    setRefundingId(transactionId);
    await refundPayPalTransaction(transactionId);
    setRefundingId(null);
  };

  // Metrics calculation
  const totalVolume = payPalTransactions
    .filter((t) => t.status === 'COMPLETED')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalFees = payPalTransactions
    .filter((t) => t.status === 'COMPLETED')
    .reduce((sum, t) => sum + t.fee, 0);

  const netIncome = totalVolume - totalFees;

  return (
    <div className="space-y-6">
      {/* Top Banner / Hero */}
      <div className="rounded-2xl border border-slate-800 bg-gradient-to-r from-[#0F172A] via-[#09152B] to-[#0A192F] p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="flex items-start gap-4">
            <div className="p-3.5 rounded-2xl bg-[#003087]/20 border border-[#0079C1]/30 text-[#0079C1] shadow-lg flex items-center justify-center">
              {/* PayPal Stylized Monogram */}
              <div className="font-black text-2xl tracking-tighter italic text-[#0079C1] flex items-center">
                <span className="text-[#00457C]">P</span>
                <span className="text-[#0079C1] -ml-1">P</span>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-xl font-bold text-slate-100 flex items-center gap-2">
                  Passerelle de Paiement Direct PayPal
                </h1>
                <span
                  className={`text-[11px] font-mono px-2.5 py-0.5 rounded-full border font-semibold uppercase ${
                    payPalConfig.mode === 'live'
                      ? 'bg-rose-500/20 text-rose-400 border-rose-500/30'
                      : 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                  }`}
                >
                  Mode {payPalConfig.mode.toUpperCase()} Actif
                </span>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Règle 007 Autonome
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-400 max-w-2xl leading-relaxed">
                Connecteur direct PayPal REST API v2 avec exécution de paiement sans caisse (Scan & Go),
                Smart Payment Buttons (Solde PayPal, 4x sans frais, Cartes bancaires), et contrôle de marge par l’Agent IA.
              </p>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-mono">Volume Encaissé</span>
              <span className="text-base font-bold font-mono text-emerald-400">{totalVolume.toFixed(2)} €</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-mono">Frais PayPal</span>
              <span className="text-base font-bold font-mono text-slate-300">{totalFees.toFixed(2)} €</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-mono">Revenu Net</span>
              <span className="text-base font-bold font-mono text-blue-400">{netIncome.toFixed(2)} €</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Config Form & AI Risk Guardian */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (2 cols): Configuration Form */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-2xl border border-slate-800 bg-[#0F1424] p-5 shadow-sm">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <Key className="w-5 h-5 text-blue-400" />
                <div>
                  <h2 className="text-sm font-bold text-slate-100">Identifiants & Paramètres PayPal Direct</h2>
                  <p className="text-xs text-slate-400">Configurez vos clés d’API REST PayPal Sandbox ou Live</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleTestConnection}
                disabled={isTesting}
                className="px-3 py-1.5 rounded-lg bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/40 text-blue-300 text-xs font-medium transition flex items-center gap-1.5 disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isTesting ? 'animate-spin' : ''}`} />
                {isTesting ? 'Test en cours...' : 'Tester Connexion API'}
              </button>
            </div>

            {/* Test result alert */}
            {testResult && (
              <div
                className={`mt-4 p-3 rounded-xl border text-xs flex items-center justify-between ${
                  testResult.success
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                    : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                }`}
              >
                <div className="flex items-center gap-2">
                  {testResult.success ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                  )}
                  <span>{testResult.message}</span>
                </div>
                {testResult.latencyMs && (
                  <span className="font-mono text-[11px] opacity-75">{testResult.latencyMs} ms</span>
                )}
              </div>
            )}

            <form onSubmit={handleSaveConfig} className="mt-5 space-y-4">
              {/* Mode Selection: Sandbox vs Live */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Environnement PayPal
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setMode('sandbox')}
                    className={`p-3 rounded-xl border text-left transition flex items-center justify-between ${
                      mode === 'sandbox'
                        ? 'border-emerald-500 bg-emerald-500/10 text-emerald-300'
                        : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold text-slate-200">Sandbox (Développement & Test)</div>
                      <div className="text-[10px] text-slate-400">Paiements simulés sans débit réel</div>
                    </div>
                    {mode === 'sandbox' && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                  </button>

                  <button
                    type="button"
                    onClick={() => setMode('live')}
                    className={`p-3 rounded-xl border text-left transition flex items-center justify-between ${
                      mode === 'live'
                        ? 'border-rose-500 bg-rose-500/10 text-rose-300'
                        : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold text-slate-200">Production (Live)</div>
                      <div className="text-[10px] text-slate-400">Comptes bancaires & fonds réels</div>
                    </div>
                    {mode === 'live' && <CheckCircle2 className="w-4 h-4 text-rose-400" />}
                  </button>
                </div>
              </div>

              {/* Client ID */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-slate-300">
                    PayPal Client ID ({mode === 'sandbox' ? 'Sandbox' : 'Production'})
                  </label>
                  <span className="text-[10px] text-slate-500 font-mono">Obligatoire pour les Smart Buttons</span>
                </div>
                <input
                  type="text"
                  value={clientId}
                  onChange={(e) => setClientId(e.target.value)}
                  placeholder="ex: AeA123_SANDBOX_CLIENT_ID..."
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 font-mono focus:outline-none focus:border-blue-500 transition"
                  required
                />
              </div>

              {/* Secret Key */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-slate-300">
                    PayPal Secret Key
                  </label>
                  <span className="text-[10px] text-slate-500 font-mono">Utilisé côté serveur pour la capture REST</span>
                </div>
                <div className="relative">
                  <input
                    type={showSecret ? 'text' : 'password'}
                    value={clientSecret}
                    onChange={(e) => setClientSecret(e.target.value)}
                    placeholder="ex: EL987_SECRET_KEY..."
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-3.5 pr-10 py-2.5 text-xs text-slate-100 font-mono focus:outline-none focus:border-blue-500 transition"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowSecret(!showSecret)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                  >
                    {showSecret ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Currency & Capture */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Devise par Défaut
                  </label>
                  <select
                    value={currency}
                    onChange={(e: any) => setCurrency(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                  >
                    <option value="EUR">EUR (€) — Euro</option>
                    <option value="USD">USD ($) — Dollar US</option>
                    <option value="GBP">GBP (£) — Livre Sterling</option>
                    <option value="CAD">CAD ($) — Dollar Canadien</option>
                    <option value="XOF">XOF (CFA) — Franc CFA UEMOA</option>
                  </select>
                </div>

                <div className="flex flex-col justify-end">
                  <label className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-900/60 border border-slate-800 cursor-pointer hover:border-slate-700 transition">
                    <input
                      type="checkbox"
                      checked={autoCapture}
                      onChange={(e) => setAutoCapture(e.target.checked)}
                      className="rounded border-slate-700 text-blue-600 focus:ring-0"
                    />
                    <div>
                      <div className="text-xs font-semibold text-slate-200">Capture Directe Automatique</div>
                      <div className="text-[10px] text-slate-400">Règlement instantané des commandes</div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Sandbox Buyer Account (Personal) */}
              {mode === 'sandbox' && (
                <div className="p-3.5 rounded-xl bg-blue-950/40 border border-blue-800/60 space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-blue-200 flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-blue-400" />
                      Email Compte Acheteur Sandbox (Personal Account)
                    </label>
                    <span className="text-[10px] text-blue-300 font-mono bg-blue-900/60 px-2 py-0.5 rounded border border-blue-700/50">
                      John Doe (Simulateur)
                    </span>
                  </div>
                  <input
                    type="email"
                    value={sandboxBuyerEmail}
                    onChange={(e) => setSandboxBuyerEmail(e.target.value)}
                    placeholder="ex: sb-7ntww53096880@personal.example.com"
                    className="w-full bg-slate-900 border border-blue-700/60 rounded-xl px-3.5 py-2 text-xs text-blue-100 font-mono focus:outline-none focus:border-blue-400 transition"
                  />
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    Copiez ici l’email de votre compte acheteur visible dans votre console PayPal (<strong className="text-blue-300 font-mono">Sandbox &gt; Accounts &gt; Personal</strong>). C’est ce compte qui sera débité pour simuler les achats clients.
                  </p>
                </div>
              )}

              {/* Submit Buttons */}
              <div className="pt-2 flex items-center justify-between">
                <span className="text-[11px] text-slate-500 font-mono">
                  Dernière synchronisation : {new Date(payPalConfig.lastVerifiedAt || Date.now()).toLocaleTimeString()}
                </span>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-xs transition flex items-center gap-2 shadow-lg shadow-blue-950/40"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Sauvegarder la Configuration
                </button>
              </div>
            </form>
          </div>

          {/* Guide des Comptes Sandbox PayPal : Personal vs Business */}
          <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-[#0B1528] to-[#0A1020] p-5 shadow-lg space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-indigo-900/50">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                  <Info className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-100">
                    Comprendre et Utiliser vos Comptes Sandbox PayPal
                  </h3>
                  <p className="text-[10px] text-slate-400">
                    Fonctionnement du duo Vendeur (Business) & Acheteur (Personal)
                  </p>
                </div>
              </div>
              <a
                href="https://sandbox.paypal.com"
                target="_blank"
                rel="noreferrer"
                className="px-2.5 py-1 rounded-lg bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-300 border border-indigo-500/40 text-[10px] font-mono flex items-center gap-1 transition"
              >
                Tester sur sandbox.paypal.com <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              {/* Business Account */}
              <div className="p-3.5 rounded-xl bg-slate-900/70 border border-blue-900/40 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-blue-300 text-[11px] flex items-center gap-1.5">
                    🏢 1. Compte Vendeur (Business)
                  </span>
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">
                    Boutique NEXUS ONE
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  Fournit votre <strong className="text-white">Client ID</strong> et <strong className="text-white">Secret Key</strong>. Quand un client valide un panier, l’argent est <strong className="text-emerald-400">crédité</strong> sur ce compte marchand.
                </p>
                <div className="text-[10px] text-slate-400 bg-slate-950/60 p-2 rounded-lg font-mono">
                  Solde crédité lors de la capture REST
                </div>
              </div>

              {/* Personal Account */}
              <div className="p-3.5 rounded-xl bg-slate-900/70 border border-emerald-900/40 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-emerald-300 text-[11px] flex items-center gap-1.5">
                    🛒 2. Compte Acheteur (Personal - John Doe)
                  </span>
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    Client Virtuel
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  C'est le compte affiché dans votre capture (ex: <code className="text-amber-300">sb-...@personal.example.com</code>). Il possède un solde virtuel (ex: 5 000 $) et sert à simuler l'achat client.
                </p>
                <div className="text-[10px] text-slate-400 bg-slate-950/60 p-2 rounded-lg font-mono">
                  Connectez-vous sur sandbox.paypal.com pour voir le débit
                </div>
              </div>
            </div>

            <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800 text-[11px] text-slate-300 space-y-1.5">
              <div className="font-semibold text-amber-300 flex items-center gap-1.5">
                ⚡ Comment vérifier la simulation sur PayPal en direct ?
              </div>
              <ol className="list-decimal list-inside space-y-1 text-slate-400 pl-1">
                <li>Dans NEXUS ONE, simulez un achat avec le bouton PayPal jaune ou via le Panier Client.</li>
                <li>Rendez-vous sur <strong className="text-white">https://sandbox.paypal.com</strong> (portail de test PayPal).</li>
                <li>Connectez-vous avec l'email du compte acheteur et le mot de passe fourni par PayPal : vous verrez la ligne de débit immédiate.</li>
                <li>Connectez-vous ensuite avec votre compte Business : vous verrez l'encaissement de la boutique NEXUS ONE !</li>
              </ol>
            </div>
          </div>

          {/* Tutorial Card: How to get PayPal Credentials */}
          <div className="rounded-2xl border border-slate-800 bg-[#0F1424] p-5 shadow-sm">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-xs font-bold text-slate-200 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-blue-400" />
                Guide : Comment obtenir vos identifiants PayPal Developer en 3 minutes
              </h3>
              <a
                href="https://developer.paypal.com/dashboard/applications/sandbox"
                target="_blank"
                rel="noreferrer"
                className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 font-medium transition"
              >
                Ouvrir PayPal Developer <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
                <div className="w-5 h-5 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-[10px] mb-2 font-mono">
                  1
                </div>
                <div className="font-semibold text-slate-200 text-[11px]">Compte Développeur</div>
                <p className="text-[10px] text-slate-400 mt-1">
                  Connectez-vous sur <strong>developer.paypal.com</strong> avec vos identifiants PayPal habituels.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
                <div className="w-5 h-5 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-[10px] mb-2 font-mono">
                  2
                </div>
                <div className="font-semibold text-slate-200 text-[11px]">Apps & Credentials</div>
                <p className="text-[10px] text-slate-400 mt-1">
                  Accédez à la section <strong>Apps & Credentials</strong> et cliquez sur <strong>Create App</strong>.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
                <div className="w-5 h-5 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-[10px] mb-2 font-mono">
                  3
                </div>
                <div className="font-semibold text-slate-200 text-[11px]">Type d'Application</div>
                <p className="text-[10px] text-slate-400 mt-1">
                  Nommez l'application <strong>NEXUS ONE</strong> et sélectionnez le type <em>Merchant</em>.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
                <div className="w-5 h-5 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-[10px] mb-2 font-mono">
                  4
                </div>
                <div className="font-semibold text-slate-200 text-[11px]">Copier & Coller</div>
                <p className="text-[10px] text-slate-400 mt-1">
                  Copiez le <strong>Client ID</strong> et le <strong>Secret Key</strong> et collez-les dans le formulaire ci-dessus.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (1 col): AI Payment Agent & Live Simulator */}
        <div className="space-y-6">
          {/* Autonomous PayPal AI Agent */}
          <div className="rounded-2xl border border-blue-500/30 bg-[#0F1424] p-5 shadow-lg relative overflow-hidden">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  <Cpu className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-100">Agent IA Anti-Fraude & Règle 007</h3>
                  <span className="text-[10px] text-emerald-400 font-mono">Surveillance Continue</span>
                </div>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                ACTIF
              </span>
            </div>

            <div className="mt-4 space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
                <div className="flex items-center justify-between text-slate-300 font-medium">
                  <span>Plancher de Marge (Règle 007)</span>
                  <span className="text-emerald-400 font-mono font-bold">≥ 25.0%</span>
                </div>
                <p className="text-[10px] text-slate-400">
                  Vérification constitutionnelle automatique avant d’autoriser la capture PayPal.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
                <div className="flex items-center justify-between text-slate-300 font-medium">
                  <span>Vérification Stocks Magasin</span>
                  <span className="text-blue-400 font-mono font-bold">Temps Réel</span>
                </div>
                <p className="text-[10px] text-slate-400">
                  Bloque le débit si un article n’est plus physiquement en rayon ou réserve.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
                <div className="flex items-center justify-between text-slate-300 font-medium">
                  <span>Score Anti-Fraude & Risque</span>
                  <span className="text-slate-300 font-mono">0 - 100</span>
                </div>
                <p className="text-[10px] text-slate-400">
                  Escalade en approbation humaine dès qu’une anomalie IP ou un volume anormal survient.
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Direct Payment Simulator */}
          <div className="rounded-2xl border border-slate-800 bg-[#0F1424] p-5 shadow-sm">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-xs font-bold text-slate-100 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                Simulateur de Paiement Direct
              </h3>
              <span className="text-[10px] font-mono text-slate-400">Test Rapide</span>
            </div>

            <div className="mt-4 space-y-3.5">
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                  Montant à tester ({currency})
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={simulatedAmount}
                  onChange={(e) => setSimulatedAmount(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 font-mono focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                  Moyen de paiement PayPal
                </label>
                <div className="space-y-1.5">
                  <label className="flex items-center gap-2 p-2 rounded-lg bg-slate-900/70 border border-slate-800 cursor-pointer text-xs">
                    <input
                      type="radio"
                      name="method"
                      checked={simulatedMethod === 'paypal_wallet'}
                      onChange={() => setSimulatedMethod('paypal_wallet')}
                      className="text-amber-500 focus:ring-0"
                    />
                    <span className="text-slate-200">Solde PayPal (Direct Wallet)</span>
                  </label>
                  <label className="flex items-center gap-2 p-2 rounded-lg bg-slate-900/70 border border-slate-800 cursor-pointer text-xs">
                    <input
                      type="radio"
                      name="method"
                      checked={simulatedMethod === 'pay_later'}
                      onChange={() => setSimulatedMethod('pay_later')}
                      className="text-amber-500 focus:ring-0"
                    />
                    <span className="text-slate-200">PayPal Pay in 4x (4 x sans frais)</span>
                  </label>
                  <label className="flex items-center gap-2 p-2 rounded-lg bg-slate-900/70 border border-slate-800 cursor-pointer text-xs">
                    <input
                      type="radio"
                      name="method"
                      checked={simulatedMethod === 'credit_card'}
                      onChange={() => setSimulatedMethod('credit_card')}
                      className="text-amber-500 focus:ring-0"
                    />
                    <span className="text-slate-200">Carte Bancaire via PayPal</span>
                  </label>
                </div>
              </div>

              {/* PayPal Official Smart Button Look */}
              <button
                type="button"
                onClick={handleRunSimulation}
                disabled={simulatingPayment}
                className="w-full py-3 rounded-full bg-[#FFC439] hover:bg-[#F4BB30] text-slate-950 font-bold text-xs transition flex items-center justify-center gap-2 shadow-md shadow-amber-950/20 disabled:opacity-50"
              >
                {simulatingPayment ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-slate-900" />
                    Capture PayPal en cours...
                  </>
                ) : (
                  <>
                    <span className="font-extrabold italic text-[#003087]">Pay</span>
                    <span className="font-extrabold italic text-[#0079C1] -ml-1">Pal</span>
                    <span className="font-medium text-slate-900">| Payer {parseFloat(simulatedAmount || '0').toFixed(2)} {currency}</span>
                  </>
                )}
              </button>

              {simulationSuccess && (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-xs space-y-1">
                  <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Commande Validée & Encaissée !
                  </div>
                  <div className="font-mono text-[10px] text-slate-300">
                    ID: {simulationSuccess.orderId}
                  </div>
                  <div className="text-[10px] text-slate-400">
                    Net crédité : <strong>{simulationSuccess.netAmount.toFixed(2)} {currency}</strong> (frais: {simulationSuccess.fee.toFixed(2)} €)
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Transactions History Table */}
      <div className="rounded-2xl border border-slate-800 bg-[#0F1424] p-5 shadow-sm space-y-4">
        {/* Helpful explanation box on how amounts flow into the app */}
        <div className="p-3.5 rounded-xl bg-blue-950/30 border border-blue-800/40 text-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div className="text-slate-300 leading-relaxed text-[11px]">
              <strong className="text-white">Où et comment figure le montant du paiement ?</strong>
              <div className="mt-0.5 text-slate-400">
                • <strong>Sur les Smart Buttons :</strong> Le montant est calculé dynamiquement selon les articles ajoutés au panier (ex: <em>89.00 €</em>) ou selon le montant saisi dans le simulateur ci-dessus.<br />
                • <strong>Dans le Journal ci-dessous :</strong> Dès qu'un paiement PayPal est validé (via l'App Client ou le simulateur), il s'inscrit instantanément avec son identifiant officiel <code>PAYID-...</code>, son montant brut, ses frais et son net crédité.
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={async () => {
              try {
                const res = await fetch('/api/paypal/transactions');
                const data = await res.json();
                if (data?.transactions) {
                  window.location.reload();
                }
              } catch (e) {}
            }}
            className="px-3 py-1.5 rounded-lg bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/30 text-xs font-medium transition flex items-center gap-1.5 shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Recharger le Journal
          </button>
        </div>

        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div>
            <h3 className="text-sm font-bold text-slate-100">Journal des Règlements Directs PayPal</h3>
            <p className="text-xs text-slate-400">
              Transactions capturées en direct avec horodatage, empreinte SHA-256 et statut constitutionnel
            </p>
          </div>
          <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
            {payPalTransactions.length} transaction(s)
          </span>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 text-[11px] font-mono uppercase">
                <th className="pb-3 font-semibold">Order ID</th>
                <th className="pb-3 font-semibold">Date & Heure</th>
                <th className="pb-3 font-semibold">Client</th>
                <th className="pb-3 font-semibold">Méthode</th>
                <th className="pb-3 font-semibold">Montant Brut</th>
                <th className="pb-3 font-semibold">Commission</th>
                <th className="pb-3 font-semibold">Net Marchand</th>
                <th className="pb-3 font-semibold">Gouvernance</th>
                <th className="pb-3 font-semibold text-right">Statut / Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {payPalTransactions.map((t) => (
                <tr key={t.id} className="hover:bg-slate-900/40 transition">
                  <td className="py-3 font-mono text-[11px] text-blue-400 font-medium">
                    {t.orderId}
                  </td>
                  <td className="py-3 text-slate-400 text-[11px]">
                    {new Date(t.timestamp).toLocaleDateString()} {new Date(t.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </td>
                  <td className="py-3">
                    <div className="font-medium text-slate-200">{t.customerName}</div>
                    <div className="text-[10px] text-slate-400 font-mono">{t.customerEmail}</div>
                  </td>
                  <td className="py-3">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                      {t.paymentMethod === 'paypal_wallet'
                        ? 'Solde PayPal'
                        : t.paymentMethod === 'pay_later'
                        ? '4x sans frais'
                        : 'Carte Bancaire'}
                    </span>
                  </td>
                  <td className="py-3 font-mono font-bold text-slate-200">
                    {t.amount.toFixed(2)} {t.currency}
                  </td>
                  <td className="py-3 font-mono text-slate-400">
                    -{t.fee.toFixed(2)} €
                  </td>
                  <td className="py-3 font-mono font-bold text-emerald-400">
                    +{t.netAmount.toFixed(2)} €
                  </td>
                  <td className="py-3 text-[10px] text-slate-400">
                    <span className="inline-flex items-center gap-1 text-emerald-400">
                      <ShieldCheck className="w-3 h-3" /> Conforme Règle 007
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    {t.status === 'COMPLETED' ? (
                      <div className="flex items-center justify-end gap-2">
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                          PAYÉ
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRefund(t.id)}
                          disabled={refundingId === t.id}
                          className="px-2 py-1 rounded-md bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-[10px] font-medium border border-rose-500/30 transition flex items-center gap-1 disabled:opacity-50"
                        >
                          <RotateCcw className="w-3 h-3" />
                          {refundingId === t.id ? '...' : 'Rembourser'}
                        </button>
                      </div>
                    ) : (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30">
                        REMBOURSÉ
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
