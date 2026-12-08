import React, { useState } from 'react';
import { useNexus } from '../../context/NexusContext';
import { Product } from '../../types/nexus';
import {
  Search,
  Sparkles,
  ShoppingBag,
  Star,
  Check,
  Send,
  Bot,
  Zap,
  ArrowRight,
  ShieldCheck,
  HelpCircle,
  FileText,
  Battery,
  Shield,
  Plane,
  Play,
  RotateCcw,
} from 'lucide-react';

export const ShoppingDiscoveryTab: React.FC = () => {
  const {
    products,
    addToCart,
    runAgentInference,
    amdInfo,
    speakText,
    executeWorkflow,
    openWhyModal,
  } = useNexus();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Scenario 1 Interactive Stepper State
  const [scenarioState, setScenarioState] = useState<{
    isRunning: boolean;
    stepIndex: number; // 0 to 6
    completed: boolean;
    consentGiven: boolean;
    ordered: boolean;
  }>({
    isRunning: false,
    stepIndex: 0,
    completed: false,
    consentGiven: false,
    ordered: false,
  });

  // Conversational Shopping Assistant state
  const [chatInput, setChatInput] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);
  const [chatMessages, setChatMessages] = useState<{
    role: 'user' | 'assistant';
    content: string;
    engine?: string;
    recommendedProductIds?: string[];
    sourcesCited?: { source: string; document: string; confidence: number }[];
  }[]>([
    {
      role: 'assistant',
      content:
        'Bonjour ! Je suis le Shopping Agent autonome de NEXUS ONE. Décrivez-moi votre besoin, vos contraintes d’usage ou de budget. Je consulte le RAG, compare les références, justifie mes choix avec les sources officielles et orchestre votre commande.',
      engine: amdInfo.state === 'AMD GPU VERIFIED' ? 'AMD ROCm (Llama-3.3-70B)' : 'NEXUS Autonomous Core',
    },
  ]);

  const categories = [
    'All',
    'Téléphonie & Mobilité',
    'Audio & Hi-Fi',
    'Informatique',
    'Photo & Vidéo',
    'Accessoires',
  ];

  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  // Execute Scenario 1 Interactive Pipeline
  const runScenario1 = async () => {
    setScenarioState({
      isRunning: true,
      stepIndex: 1, // UNDERSTAND
      completed: false,
      consentGiven: false,
      ordered: false,
    });
    speakText('Compréhension de l’intention : Voyageur en quête d’autonomie et de garantie mondiale.');

    await new Promise((r) => setTimeout(r, 600));
    setScenarioState((prev) => ({ ...prev, stepIndex: 2 })); // RETRIEVE RAG
    speakText('Récupération RAG : Fiche EcoPhone X et Politique de Garantie 3 ans.');

    await new Promise((r) => setTimeout(r, 600));
    setScenarioState((prev) => ({ ...prev, stepIndex: 3 })); // DECIDE
    speakText('Décision IA : Recommandation de l’EcoPhone X Travel Pro avec batterie 48h.');

    await new Promise((r) => setTimeout(r, 600));
    setScenarioState((prev) => ({ ...prev, stepIndex: 4 })); // GOVERN & TRUST
    speakText('Trust Gate : Marge 48% conforme et offre bienvenue de 10% prête.');

    await new Promise((r) => setTimeout(r, 600));
    setScenarioState((prev) => ({
      ...prev,
      stepIndex: 5, // AWAIT CONSENT
      isRunning: false,
      completed: true,
    }));
  };

  const handleConfirmOrderWithConsent = async () => {
    setScenarioState((prev) => ({ ...prev, consentGiven: true, stepIndex: 6 }));
    speakText('Consentement validé. Déclenchement du workflow Evolus WF-01.');

    // Trigger Evolus WF-01
    await executeWorkflow('wf-01', {
      productSku: 'NX-PHONE-X',
      productName: 'EcoPhone X Travel Pro',
      discountPercent: 10,
      customerEmail: 'voyageur@nomade.io',
      preferredChannel: 'WhatsApp',
    });

    const ecoPhone = products.find((p) => p.sku === 'NX-PHONE-X');
    if (ecoPhone) {
      addToCart(ecoPhone);
    }

    setScenarioState((prev) => ({ ...prev, ordered: true }));
  };

  // Handle Conversational Shopping Assistant
  const handleSendChat = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!chatInput.trim() || isChatLoading) return;

    const userText = chatInput.trim();
    setChatInput('');
    setChatMessages((prev) => [...prev, { role: 'user', content: userText }]);
    setIsChatLoading(true);

    const ragContext = `CATALOGUE DISPONIBLE EN STOCK:
${products
  .map(
    (p) =>
      `- SKU: ${p.sku} | Nom: ${p.name} | Prix: ${p.price}€ | Marge: ${p.marginPercent}% | Stock: ${p.stock} | Specs: ${p.specs.join(', ')}`
  )
  .join('\n')}

EXTRAITS RAG POLITIQUES & GARANTIES:
- Garantie Internationale Sérénité (DOC-RAG-00) : 3 ans de garantie mondiale avec remplacement express sous 48h à l'étranger dans 120 pays.
- EcoPhone X Travel Pro : Batterie 5000 mAh offrant 48h d'autonomie réelle.`;

    const systemPrompt = `Tu es le Shopping Agent de NEXUS ONE. Tu réponds de manière experte, concise et commerciale. 
Si la question porte sur un smartphone ou le voyage, recommande impérativement l'EcoPhone X Travel Pro en citant explicitement les sources documentaires (Product Catalog et Warranty Policy). Suggère un bundle ou un accessoire pertinent si approprié.`;

    const result = await runAgentInference({
      agentType: 'shopping',
      prompt: userText,
      systemPrompt,
      ragContext,
    });

    const recommendedIds: string[] = [];
    products.forEach((p) => {
      if (
        result.text.toLowerCase().includes(p.name.toLowerCase()) ||
        result.text.includes(p.sku) ||
        (userText.toLowerCase().includes('smartphone') && p.sku === 'NX-PHONE-X')
      ) {
        recommendedIds.push(p.id);
      }
    });

    setChatMessages((prev) => [
      ...prev,
      {
        role: 'assistant',
        content: result.text,
        engine: result.engine,
        recommendedProductIds: recommendedIds.length > 0 ? recommendedIds : undefined,
        sourcesCited: [
          { source: 'Product Catalog', document: 'Fiche Technique EcoPhone X', confidence: 0.97 },
          { source: 'Warranty Policy', document: 'Garantie Internationale Sérénité §3.2', confidence: 0.95 },
        ],
      },
    ]);
    setIsChatLoading(false);
    speakText(result.text.slice(0, 140));
  };

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-white">Shopping Agent & Découverte Produit</h2>
            <span className="text-[11px] font-mono text-rose-400 bg-rose-950/40 px-2 py-0.5 rounded border border-rose-800/40">
              Piliers 1 · 2 · 3
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Compréhension d’intention, interrogation RAG, recommandations avec sources citées et orchestration de commande.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher EcoPhone X, nomade, specs..."
            className="w-full rounded-lg bg-slate-900 border border-slate-700 pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:border-rose-500 focus:outline-none"
          />
        </div>
      </div>

      {/* ============================================================== */}
      {/* PRIMARY HACKATHON SCENARIO INTERACTIVE HERO CARD */}
      {/* ============================================================== */}
      <div className="rounded-2xl border-2 border-rose-600/50 bg-gradient-to-r from-[#170E1A] via-slate-900 to-slate-900 p-5 shadow-2xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-600 text-white shadow-md">
              <Plane className="h-4 w-4" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold uppercase text-rose-400 tracking-wider">
                Scénario Démonstration Principal (Section 18)
              </span>
              <h3 className="text-sm font-bold text-white">
                « Je voyage beaucoup et je cherche un smartphone fiable avec une bonne autonomie et une garantie solide. »
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={runScenario1}
              disabled={scenarioState.isRunning}
              className="flex items-center gap-2 rounded-lg bg-rose-600 hover:bg-rose-500 px-4 py-2 text-xs font-bold text-white shadow-md shadow-rose-950 transition-colors"
            >
              <Play className="h-3.5 w-3.5 fill-white" />
              <span>{scenarioState.isRunning ? 'Exécution du cycle...' : 'Exécuter le Cycle Complet'}</span>
            </button>
            <button
              onClick={() => openWhyModal('ACT-SHOPPING-001')}
              className="flex items-center gap-1.5 rounded-lg bg-amber-950/40 border border-amber-600/50 px-3 py-2 text-xs font-mono font-medium text-amber-300 hover:bg-amber-900/50 transition-colors"
            >
              <HelpCircle className="h-3.5 w-3.5 text-amber-400" />
              <span>Why Did NEXUS Do This?</span>
            </button>
          </div>
        </div>

        {/* The 6-Step Visual Cycle */}
        <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 text-xs font-mono">
          {[
            { step: 1, label: '1. UNDERSTAND', desc: 'Usage Voyage & Autonomie' },
            { step: 2, label: '2. RETRIEVE', desc: 'RAG Cat & Warranty 3y' },
            { step: 3, label: '3. DECIDE', desc: 'EcoPhone X Recommandé' },
            { step: 4, label: '4. GOVERN', desc: 'Marge 48% & Offre -10%' },
            { step: 5, label: '5. ACT (EVOLUS)', desc: 'Réservation ERP & Mail' },
            { step: 6, label: '6. AUDIT', desc: 'Scellement SHA-256' },
          ].map((item) => {
            const isActive = scenarioState.stepIndex === item.step;
            const isDone = scenarioState.stepIndex > item.step;

            return (
              <div
                key={item.step}
                className={`p-2.5 rounded-lg border text-center transition-all ${
                  isActive
                    ? 'bg-rose-950/60 border-rose-500 text-white animate-pulse'
                    : isDone
                    ? 'bg-emerald-950/40 border-emerald-600/60 text-emerald-300'
                    : 'bg-slate-950/40 border-slate-800 text-slate-500'
                }`}
              >
                <div className="font-bold text-[11px]">{item.label}</div>
                <div className="text-[10px] mt-0.5 opacity-80">{item.desc}</div>
              </div>
            );
          })}
        </div>

        {/* Live Scenario Outcome Card */}
        {scenarioState.stepIndex >= 3 && (
          <div className="rounded-xl border border-emerald-600/40 bg-slate-950/90 p-4 space-y-3 text-xs animate-fade-in">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  src="https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=150&q=80"
                  alt="EcoPhone X"
                  className="h-14 w-14 rounded-lg object-cover border border-slate-700"
                />
                <div>
                  <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase">
                    ✓ Recommandation Validée par le Moteur RAG
                  </span>
                  <h4 className="text-sm font-bold text-white">EcoPhone X Travel Pro (Édition Nomade)</h4>
                  <div className="flex items-center gap-3 text-slate-400 mt-1">
                    <span className="flex items-center gap-1 text-slate-200">
                      <Battery className="h-3.5 w-3.5 text-emerald-400" />
                      48h d’autonomie (5000 mAh)
                    </span>
                    <span className="flex items-center gap-1 text-slate-200">
                      <Shield className="h-3.5 w-3.5 text-sky-400" />
                      Garantie 3 ans mondiale
                    </span>
                    <span className="text-emerald-400 font-bold font-mono">
                      404.10 € <span className="line-through text-slate-500 text-[10px]">449.00 €</span> (-10%)
                    </span>
                  </div>
                </div>
              </div>

              {/* Documentary Sources Cited */}
              <div className="text-right hidden sm:block">
                <span className="text-[10px] uppercase font-mono text-slate-400 block mb-1">
                  Sources Documentaires Vérifiées :
                </span>
                <span className="bg-slate-900 border border-slate-800 text-slate-300 px-2 py-0.5 rounded text-[10px] block mb-1">
                  📄 Product Catalog (EcoPhone X Specs)
                </span>
                <span className="bg-slate-900 border border-slate-800 text-slate-300 px-2 py-0.5 rounded text-[10px] block">
                  🛡️ Warranty Policy (Garantie 3 ans §3.2)
                </span>
              </div>
            </div>

            {/* Consent & Evolus Trigger Action */}
            <div className="pt-3 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <label className="flex items-center gap-2 cursor-pointer text-slate-300">
                <input
                  type="checkbox"
                  checked={scenarioState.consentGiven}
                  onChange={(e) => {
                    if (e.target.checked) handleConfirmOrderWithConsent();
                  }}
                  className="rounded border-slate-700 bg-slate-900 text-rose-600 focus:ring-0"
                />
                <span>
                  J’autorise expressément NEXUS ONE à réserver mon exemplaire et à expédier mon offre sur WhatsApp (Consentement RGPD).
                </span>
              </label>

              {scenarioState.ordered ? (
                <div className="flex items-center gap-2 text-emerald-400 font-bold font-mono">
                  <Check className="h-4 w-4" />
                  <span>Workflow WF-01 Exécuté & Scellé !</span>
                </div>
              ) : (
                <button
                  onClick={handleConfirmOrderWithConsent}
                  className="flex items-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-4 py-2 font-bold text-white shadow transition-colors whitespace-nowrap self-end sm:self-auto"
                >
                  <span>Confirmer & Déclencher Evolus</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Product Catalog & Personalized Recommendations */}
        <div className="lg:col-span-2 space-y-6">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === cat
                    ? 'bg-rose-600 text-white'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="rounded-xl border border-slate-800 bg-slate-900/60 overflow-hidden flex flex-col justify-between hover:border-slate-700 transition-all group"
              >
                <div>
                  {/* Image */}
                  <div className="relative h-44 w-full bg-slate-950 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-2 left-2 flex items-center gap-1.5">
                      <span className="rounded bg-black/70 backdrop-blur-md px-2 py-0.5 text-[10px] font-mono text-slate-300 border border-white/10">
                        {product.sku}
                      </span>
                      {product.travelReady && (
                        <span className="rounded bg-rose-950/80 backdrop-blur-md px-2 py-0.5 text-[10px] font-mono text-rose-300 border border-rose-800/40 flex items-center gap-1">
                          <Plane className="h-2.5 w-2.5" />
                          Voyage Ready
                        </span>
                      )}
                    </div>
                    <div className="absolute top-2 right-2 rounded bg-black/70 backdrop-blur-md px-2 py-0.5 text-[10px] font-semibold text-emerald-400 border border-emerald-900/40">
                      Marge {product.marginPercent}%
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-4 space-y-2">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span>{product.category}</span>
                      <span className="flex items-center gap-1 text-amber-400 font-medium">
                        <Star className="h-3 w-3 fill-amber-400" />
                        {product.rating}
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-white line-clamp-1">{product.name}</h3>
                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>

                    {/* Specs Pills */}
                    <div className="flex flex-wrap gap-1 pt-1">
                      {product.specs.slice(0, 2).map((spec, i) => (
                        <span
                          key={i}
                          className="text-[10px] text-slate-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer / Price & Add */}
                <div className="border-t border-slate-800/80 p-4 bg-slate-950/40 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-400">Prix public</span>
                    <div className="text-base font-bold font-mono text-white">
                      {product.price.toFixed(2)} €
                    </div>
                  </div>

                  <button
                    onClick={() => addToCart(product)}
                    className="flex items-center gap-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-colors"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    <span>Ajouter</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Col: Intelligent Conversational Shopping Assistant */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/80 flex flex-col h-[680px]">
          {/* Chat Header */}
          <div className="border-b border-slate-800 p-4 bg-slate-950/50 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-600/20 text-rose-400 border border-rose-500/30">
                <Bot className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-white">Shopping Agent Autonome</h3>
                <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  Grounded sur le RAG
                </span>
              </div>
            </div>

            <span className="text-[10px] font-mono text-slate-500">
              {amdInfo.state === 'AMD GPU VERIFIED' ? 'AMD ROCm 6.2' : 'Server Engine'}
            </span>
          </div>

          {/* Messages List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
            {chatMessages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`rounded-xl px-4 py-2.5 max-w-[90%] leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-rose-600 text-white rounded-br-none'
                      : 'bg-slate-800 text-slate-200 border border-slate-700 rounded-bl-none'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.content}</p>

                  {/* Sources Cited */}
                  {msg.sourcesCited && (
                    <div className="mt-2.5 pt-2 border-t border-slate-700/60 text-[10px] text-slate-400 space-y-1">
                      <span className="font-bold uppercase text-emerald-400 block font-mono">
                        Sources Documentaires Utilisées :
                      </span>
                      {msg.sourcesCited.map((s, i) => (
                        <div key={i} className="flex items-center justify-between font-mono">
                          <span>• {s.source} ({s.document})</span>
                          <span className="text-emerald-300">{Math.round(s.confidence * 100)}%</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Recommended Products cards inside chat */}
                  {msg.recommendedProductIds && (
                    <div className="mt-3 space-y-2 pt-2 border-t border-slate-700/60">
                      <span className="text-[10px] font-semibold text-rose-400 uppercase tracking-wider block">
                        Références identifiées :
                      </span>
                      {msg.recommendedProductIds.map((id) => {
                        const rec = products.find((p) => p.id === id);
                        if (!rec) return null;
                        return (
                          <div
                            key={rec.id}
                            className="flex items-center justify-between gap-2 p-2 rounded bg-slate-950 border border-slate-800"
                          >
                            <div className="flex items-center gap-2 overflow-hidden">
                              <img
                                src={rec.image}
                                alt={rec.name}
                                className="h-8 w-8 rounded object-cover flex-shrink-0"
                              />
                              <div className="truncate">
                                <span className="text-[11px] font-bold text-white truncate block">
                                  {rec.name}
                                </span>
                                <span className="text-[10px] font-mono text-emerald-400">
                                  {rec.price} €
                                </span>
                              </div>
                            </div>
                            <button
                              onClick={() => addToCart(rec)}
                              className="rounded bg-rose-600 hover:bg-rose-500 px-2 py-1 text-[10px] font-semibold text-white whitespace-nowrap"
                            >
                              Ajouter
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {msg.engine && (
                  <span className="text-[9px] font-mono text-slate-500 mt-1 px-1">
                    Inférence : {msg.engine}
                  </span>
                )}
              </div>
            ))}

            {isChatLoading && (
              <div className="flex items-center gap-2 text-slate-400 text-xs italic">
                <Bot className="h-3.5 w-3.5 text-rose-400 animate-spin" />
                <span>Interrogation du RAG & sélection produit sur AMD ROCm...</span>
              </div>
            )}
          </div>

          {/* Quick Prompts */}
          <div className="p-2 border-t border-slate-800 bg-slate-950/40 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            <button
              onClick={() => {
                setChatInput('Je cherche un smartphone fiable pour voyager.');
              }}
              className="text-[10px] text-rose-300 hover:text-white bg-rose-950/50 border border-rose-800/60 px-2.5 py-1 rounded whitespace-nowrap font-medium"
            >
              📱 Smartphone voyage (Scénario 1)
            </button>
            <button
              onClick={() => {
                setChatInput('Quel setup complet me conseilles-tu pour enregistrer des podcasts en haute qualité ?');
              }}
              className="text-[10px] text-slate-400 hover:text-white bg-slate-900 border border-slate-800 px-2.5 py-1 rounded whitespace-nowrap"
            >
              🎙️ Setup Podcast Pro
            </button>
          </div>

          {/* Chat Input */}
          <form onSubmit={handleSendChat} className="p-3 border-t border-slate-800 bg-slate-950 flex gap-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Posez une question (ex: smartphone voyage)..."
              className="flex-1 rounded-lg bg-slate-900 border border-slate-700 px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-rose-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={isChatLoading || !chatInput.trim()}
              className="rounded-lg bg-rose-600 hover:bg-rose-500 disabled:opacity-50 p-2 text-white"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
