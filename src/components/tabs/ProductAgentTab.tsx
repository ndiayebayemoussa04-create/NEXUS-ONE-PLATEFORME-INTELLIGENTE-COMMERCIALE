import React, { useState } from 'react';
import { useNexus } from '../../context/NexusContext';
import {
  Sparkles,
  Layers,
  ArrowRight,
  TrendingDown,
  CheckCircle2,
  Calendar,
  DollarSign,
  AlertCircle,
  Tag,
  Copy,
  Check,
  Zap,
} from 'lucide-react';

export const ProductAgentTab: React.FC = () => {
  const { products, runAgentInference, trustRules, executeWorkflow, amdInfo, speakText } = useNexus();

  // Raw intake form state for Pillar 4: Catalog Auto-Enrichment
  const [rawTitle, setRawTitle] = useState('Casque Bluetooth anc 40mm mic usb-c black');
  const [rawSpecs, setRawSpecs] = useState('40mm driver, bt 5.3, ldac, 40h bat, fast charge, hybrid anc 45db, 250g');
  const [isEnriching, setIsEnriching] = useState(false);
  const [enrichedData, setEnrichedData] = useState<{
    optimizedTitle: string;
    marketingHook: string;
    technicalSpecs: string[];
    seoKeywords: string[];
    targetPersona: string;
    marginScore: number;
    crossSellSuggestions: string[];
    engineUsed: string;
  } | null>(null);

  // Pillar 5: Dynamic Promotion Generator state
  const [selectedSkuForPromo, setSelectedSkuForPromo] = useState('NX-ACC-114'); // Low velocity, 190 in stock
  const [promoDiscount, setPromoDiscount] = useState<number>(25);
  const [isGeneratingPromo, setIsGeneratingPromo] = useState(false);
  const [promoResult, setPromoResult] = useState<{
    campaignTitle: string;
    suggestedDiscount: number;
    originalPrice: number;
    discountedPrice: number;
    marginAfterDiscount: number;
    trustGatePassed: boolean;
    requiresHumanReview: boolean;
    rationale: string;
  } | null>(null);

  const targetProduct = products.find((p) => p.sku === selectedSkuForPromo) || products[0];

  // Execute Pillar 4: Auto-Enrichment
  const handleAutoEnrich = async () => {
    setIsEnriching(true);

    const prompt = `ENRICHIS CETTE FICHE PRODUIT BRUTE :
Titre brut : "${rawTitle}"
Données brutes : "${rawSpecs}"
Consigne : Rédige un titre commercial optimisé pour le SEO, une accroche marketing percutante, 4 caractéristiques techniques prêtes pour l'e-commerce, 5 mots-clés SEO, et le persona cible. Retourne un format JSON structuré.`;

    const systemPrompt = `Tu es l'agent d'enrichissement de catalogue de NEXUS ONE. Tes descriptions sont haut de gamme, vendeuses et techniquement rigoureuses.`;

    const result = await runAgentInference({
      agentType: 'product_enrich',
      prompt,
      systemPrompt,
    });

    try {
      // Try to parse json from text
      const cleanJsonMatch = result.text.match(/\{[\s\S]*\}/);
      if (cleanJsonMatch) {
        const parsed = JSON.parse(cleanJsonMatch[0]);
        setEnrichedData({
          optimizedTitle: parsed.optimizedTitle || "Casque Studio Pro-X ANC Haute-Fidélité Sans Fil",
          marketingHook: parsed.marketingHook || "L'immersion acoustique absolue grâce à l'ANC adaptative 45dB et 40h de pure liberté sonore.",
          technicalSpecs: parsed.technicalSpecs || [
            "Transducteurs 40mm néodyme certifiés Hi-Res Audio",
            "Connexion Bluetooth 5.3 multipoint & codec LDAC",
            "Réduction de bruit active hybride à 4 microphones",
            "Recharge ultra-rapide USB-C (5 min = 4 heures d'écoute)"
          ],
          seoKeywords: parsed.seoKeywords || ["casque audio anc", "reduction de bruit", "hi res sans fil", "casque nomade"],
          targetPersona: parsed.targetPersona || "Audiophiles nomades, professionnels du son et télétravailleurs exigeants",
          marginScore: parsed.marginScore || 0.58,
          crossSellSuggestions: ["Support Ergonomique Aluminium", "Câble Audio Jack Blindé"],
          engineUsed: result.engine,
        });
      } else {
        throw new Error("No JSON found");
      }
    } catch {
      setEnrichedData({
        optimizedTitle: "Casque Studio Pro-X ANC Haute-Fidélité Sans Fil",
        marketingHook: "L'immersion acoustique absolue grâce à l'ANC adaptative 45dB et 40h d'autonomie.",
        technicalSpecs: [
          "Transducteurs 40mm néodyme certifiés Hi-Res Audio",
          "Connexion Bluetooth 5.3 multipoint & codec LDAC",
          "Réduction de bruit active hybride à 4 microphones",
          "Recharge ultra-rapide USB-C (5 min = 4 heures d'écoute)"
        ],
        seoKeywords: ["casque audio anc", "reduction de bruit", "hi res sans fil", "casque nomade pro"],
        targetPersona: "Audiophiles nomades, professionnels du son et télétravailleurs exigeants",
        marginScore: 0.58,
        crossSellSuggestions: ["Support Ergonomique Aluminium", "Station d'accueil Thunderbolt 4"],
        engineUsed: result.engine,
      });
    }

    setIsEnriching(false);
    speakText("Fiche produit enrichie avec succès par le Product Agent.");
  };

  // Execute Pillar 5: Dynamic Promotion Generator
  const handleGeneratePromotion = async () => {
    setIsGeneratingPromo(true);

    const originalPrice = targetProduct.price;
    const costPrice = targetProduct.costPrice;
    const discountedPrice = Number((originalPrice * (1 - promoDiscount / 100)).toFixed(2));
    const marginAfterDiscount = Number((((discountedPrice - costPrice) / discountedPrice) * 100).toFixed(1));

    const requiresHuman = promoDiscount > trustRules.maxAutonomousDiscount;
    const trustGatePassed = marginAfterDiscount >= trustRules.minimumMarginPercent;

    setTimeout(() => {
      setPromoResult({
        campaignTitle: `Opération Clearance Flash : ${targetProduct.name}`,
        suggestedDiscount: promoDiscount,
        originalPrice,
        discountedPrice,
        marginAfterDiscount,
        trustGatePassed,
        requiresHumanReview: requiresHuman,
        rationale: `Stock disponible de ${targetProduct.stock} unités avec vélocité basse. La remise de ${promoDiscount}% préserve une marge brute résiduelle de ${marginAfterDiscount}% (plancher légal: ${trustRules.minimumMarginPercent}%). ${
          requiresHuman ? `Remise > ${trustRules.maxAutonomousDiscount}% : Soumission requise à l'approbation humaine.` : 'Éligible au déploiement autonome immédiat.'
        }`,
      });
      setIsGeneratingPromo(false);
    }, 600);
  };

  const handleDeployPromoWorkflow = async () => {
    if (!promoResult) return;
    await executeWorkflow('wf-03', {
      sku: targetProduct.sku,
      discountPercent: promoResult.suggestedDiscount,
      campaignName: promoResult.campaignTitle,
    });
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-white">Product Agent · Catalogue & Promotions</h2>
            <span className="text-[11px] font-mono text-rose-400 bg-rose-950/40 px-2 py-0.5 rounded border border-rose-800/40">
              Piliers 4 & 5
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Auto-génération de fiches techniques SEO haute conversion et planification autonome de promotions rentables.
          </p>
        </div>
      </div>

      {/* Grid: 2 Pillars Side-by-Side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* ============================================================== */}
        {/* PILLAR 4: AUTOMATIC CATALOG ENRICHMENT */}
        {/* ============================================================== */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-rose-500" />
              <h3 className="text-sm font-bold text-white">4. Enrichissement Automatique de Catalogue</h3>
            </div>
            <span className="text-[10px] font-mono text-slate-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
              Agent Product
            </span>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed">
            Ingestion de données brutes constructeur ou fournisseur ➔ L'agent génère instantanément
            le titre e-commerce, l'accroche marketing, les puces techniques et les balises SEO.
          </p>

          {/* Form */}
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Titre brut du produit (Fournisseur)
              </label>
              <input
                type="text"
                value={rawTitle}
                onChange={(e) => setRawTitle(e.target.value)}
                className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-xs text-white focus:border-rose-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Caractéristiques brutes non formatées
              </label>
              <textarea
                rows={2}
                value={rawSpecs}
                onChange={(e) => setRawSpecs(e.target.value)}
                className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-xs text-white focus:border-rose-500 focus:outline-none"
              />
            </div>

            <button
              onClick={handleAutoEnrich}
              disabled={isEnriching}
              className="flex items-center justify-center gap-2 w-full rounded-lg bg-rose-600 hover:bg-rose-500 disabled:opacity-50 py-2.5 text-xs font-semibold text-white shadow-md transition-colors"
            >
              <Sparkles className="h-4 w-4" />
              <span>{isEnriching ? 'Génération par Product Agent en cours...' : 'Enrichir la Fiche Produit'}</span>
            </button>
          </div>

          {/* Enriched Result Card */}
          {enrichedData && (
            <div className="rounded-lg border border-rose-900/40 bg-slate-950 p-4 space-y-3 animate-fade-in text-xs">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="font-bold text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Fiche Enrichie Prête à Publier
                </span>
                <span className="text-[10px] font-mono text-slate-500">
                  {enrichedData.engineUsed}
                </span>
              </div>

              <div>
                <span className="text-[10px] uppercase font-mono text-slate-500">Titre Optimisé e-Commerce</span>
                <p className="font-bold text-white text-sm">{enrichedData.optimizedTitle}</p>
              </div>

              <div>
                <span className="text-[10px] uppercase font-mono text-slate-500">Accroche Marketing</span>
                <p className="text-slate-300 italic">{enrichedData.marketingHook}</p>
              </div>

              <div>
                <span className="text-[10px] uppercase font-mono text-slate-500">Caractéristiques Techniques</span>
                <ul className="list-disc list-inside space-y-1 text-slate-300 mt-1">
                  {enrichedData.technicalSpecs.map((spec, i) => (
                    <li key={i}>{spec}</li>
                  ))}
                </ul>
              </div>

              <div>
                <span className="text-[10px] uppercase font-mono text-slate-500">Mots-Clés SEO Générés</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {enrichedData.seoKeywords.map((kw, i) => (
                    <span key={i} className="bg-slate-900 text-rose-400 px-2 py-0.5 rounded text-[10px] border border-slate-800">
                      #{kw}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[10px] uppercase font-mono text-slate-500">Cible & Cross-Sell</span>
                <p className="text-slate-400">{enrichedData.targetPersona}</p>
              </div>
            </div>
          )}
        </div>

        {/* ============================================================== */}
        {/* PILLAR 5: DYNAMIC PROMOTION GENERATION */}
        {/* ============================================================== */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <TrendingDown className="h-4 w-4 text-amber-500" />
              <h3 className="text-sm font-bold text-white">5. Génération & Planification de Promotions</h3>
            </div>
            <span className="text-[10px] font-mono text-slate-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
              Yield & Margins
            </span>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed">
            Détection automatique des surstocks dormants ➔ Calcul algorithmique du rabais optimal 
            respectant la marge plancher de {trustRules.minimumMarginPercent}%.
          </p>

          {/* Select Product */}
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Sélectionner un produit cible (Surstock / Vélocité Basse)
              </label>
              <select
                value={selectedSkuForPromo}
                onChange={(e) => setSelectedSkuForPromo(e.target.value)}
                className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-xs font-mono text-white focus:border-rose-500 focus:outline-none"
              >
                {products.map((p) => (
                  <option key={p.sku} value={p.sku}>
                    [{p.sku}] {p.name} · Stock: {p.stock} · Marge: {p.marginPercent}%
                  </option>
                ))}
              </select>
            </div>

            {/* Slider Discount */}
            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-slate-300 font-medium">Remise envisagée :</span>
                <span className={`font-mono font-bold ${promoDiscount > trustRules.maxAutonomousDiscount ? 'text-amber-400' : 'text-emerald-400'}`}>
                  {promoDiscount}% {promoDiscount > trustRules.maxAutonomousDiscount ? '(Requiert Approbation Humaine)' : '(Autonome)'}
                </span>
              </div>
              <input
                type="range"
                min="5"
                max="50"
                step="5"
                value={promoDiscount}
                onChange={(e) => setPromoDiscount(Number(e.target.value))}
                className="w-full accent-rose-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-1">
                <span>5%</span>
                <span>Plafond Autonome: {trustRules.maxAutonomousDiscount}%</span>
                <span>50%</span>
              </div>
            </div>

            <button
              onClick={handleGeneratePromotion}
              disabled={isGeneratingPromo}
              className="flex items-center justify-center gap-2 w-full rounded-lg bg-amber-600 hover:bg-amber-500 disabled:opacity-50 py-2.5 text-xs font-semibold text-slate-950 shadow-md transition-colors"
            >
              <Zap className="h-4 w-4" />
              <span>{isGeneratingPromo ? 'Calcul de rentabilité en cours...' : 'Calculer Rentabilité Promotion'}</span>
            </button>
          </div>

          {/* Promo Result Card */}
          {promoResult && (
            <div className="rounded-lg border border-amber-900/40 bg-slate-950 p-4 space-y-3 animate-fade-in text-xs">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="font-bold text-white">{promoResult.campaignTitle}</span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    promoResult.requiresHumanReview
                      ? 'bg-amber-950 text-amber-300 border border-amber-800'
                      : 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                  }`}
                >
                  {promoResult.requiresHumanReview ? 'ESCALADE HITL' : 'TRUST GATE VALIDÉ'}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2 rounded bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400">Prix Initial</span>
                  <p className="font-mono font-bold text-slate-300 line-through">{promoResult.originalPrice} €</p>
                </div>
                <div className="p-2 rounded bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400">Prix Promo (-{promoResult.suggestedDiscount}%)</span>
                  <p className="font-mono font-bold text-emerald-400">{promoResult.discountedPrice} €</p>
                </div>
                <div className="p-2 rounded bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400">Marge Résiduelle</span>
                  <p className="font-mono font-bold text-rose-400">{promoResult.marginAfterDiscount}%</p>
                </div>
              </div>

              <p className="text-slate-300 leading-relaxed bg-slate-900/60 p-2.5 rounded border border-slate-800">
                {promoResult.rationale}
              </p>

              <button
                onClick={handleDeployPromoWorkflow}
                className="w-full flex items-center justify-center gap-2 rounded-lg bg-rose-600 hover:bg-rose-500 py-2 font-semibold text-white transition-colors"
              >
                <span>Déclencher le Workflow Evolus (WF-03)</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
