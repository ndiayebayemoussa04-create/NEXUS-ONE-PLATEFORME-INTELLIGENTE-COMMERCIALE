import React, { useState } from 'react';
import { useNexus } from '../../context/NexusContext';
import {
  Camera,
  Scan,
  MapPin,
  CheckCircle,
  Zap,
  Sparkles,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  Search,
  Navigation,
  Info,
} from 'lucide-react';
import { Product } from '../../types/nexus';

export const ClientInStoreScanTab: React.FC = () => {
  const { products, addToCart, t } = useNexus();

  const [isScanning, setIsScanning] = useState(false);
  const [scannedProduct, setScannedProduct] = useState<Product | null>(products[0] || null);
  const [scanSuccessMessage, setScanSuccessMessage] = useState<string | null>(null);
  const [selectedAisle, setSelectedAisle] = useState<string>('A');
  const [searchQuery, setSearchQuery] = useState('');

  // Pre-configured store aisle mapping
  const storeAisles = [
    {
      id: 'A',
      name: 'Allée A · Smartphones & Mobilité Nomade',
      category: 'Téléphonie & Mobilité',
      description: 'Terminaux certifiés autonomie longue durée, eSIM et accessoires voyageurs.',
      color: 'from-blue-500/20 to-indigo-500/20 border-blue-500/40',
      tagColor: 'text-blue-400',
    },
    {
      id: 'B',
      name: 'Allée B · Audio Haute-Fidélité & Casques ANC',
      category: 'Audio & Hi-Fi',
      description: 'Écouteurs sans fil, casques antibruit actif certifiés LDAC et enceintes portables.',
      color: 'from-purple-500/20 to-pink-500/20 border-purple-500/40',
      tagColor: 'text-purple-400',
    },
    {
      id: 'C',
      name: 'Allée C · Informatique & Postes AMD Ryzen™ AI',
      category: 'Informatique & Création',
      description: 'Laptops IA nouvelle génération avec NPU embarqué et calcul local ROCm.',
      color: 'from-rose-500/20 to-red-500/20 border-rose-500/40',
      tagColor: 'text-rose-400',
    },
    {
      id: 'D',
      name: 'Allée D · Maison Connectée & Objets Éco-Énergie',
      category: 'Maison Intelligente',
      description: 'Capteurs connectés, optimisation thermique et domotique basse consommation.',
      color: 'from-emerald-500/20 to-teal-500/20 border-emerald-500/40',
      tagColor: 'text-emerald-400',
    },
  ];

  const handleSimulateScan = (product: Product) => {
    setIsScanning(true);
    setScanSuccessMessage(null);
    setTimeout(() => {
      setScannedProduct(product);
      setIsScanning(false);
      setScanSuccessMessage(`Article identifié : ${product.name}`);
    }, 700);
  };

  const handleAddScannedToCart = () => {
    if (!scannedProduct) return;
    addToCart(scannedProduct, 1);
    setScanSuccessMessage(`✓ ${scannedProduct.name} ajouté à votre panier Scan & Go !`);
    setTimeout(() => setScanSuccessMessage(null), 3500);
  };

  // Filter products by selected aisle or search
  const aisleProducts = products.filter((p) => {
    const currentAisleCategory = storeAisles.find((a) => a.id === selectedAisle)?.category;
    const matchCategory = currentAisleCategory ? p.category === currentAisleCategory : true;
    if (searchQuery.trim()) {
      return (
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.sku.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return matchCategory;
  });

  return (
    <div className="space-y-6">
      {/* Banner / Store status */}
      <div className="rounded-2xl border border-slate-800 bg-gradient-to-r from-emerald-950/40 via-slate-900 to-slate-900 p-4 sm:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center justify-center shrink-0">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-slate-100">
                Mode Scan & Go · Boutique Paris Haussmann
              </h2>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                Géolocalisation Active
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Scannez directement vos articles en rayon, réglez sur votre smartphone et sortez par
              le portique express sans faire la queue.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-stretch md:self-auto justify-end">
          <div className="text-right text-xs">
            <div className="text-slate-400 text-[11px]">Capteurs IA en magasin</div>
            <div className="font-mono text-emerald-400 font-semibold">Vision 4K & RFID Connectés</div>
          </div>
        </div>
      </div>

      {/* Main Grid: Scanner Left, Indoor Map & Guidance Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Interactive Mobile Scanner Viewfinder */}
        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-2xl border border-slate-800 bg-[#0E1322] p-5 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Camera className="w-4 h-4 text-emerald-400" />
                <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider">
                  Scanner IA En Rayon
                </h3>
              </div>
              <span className="text-[11px] font-mono text-slate-400">
                Vision & Code-barres
              </span>
            </div>

            {/* Viewfinder simulation */}
            <div className="relative mt-4 rounded-xl overflow-hidden bg-black/90 aspect-[4/3] flex flex-col items-center justify-center border border-slate-800">
              {/* Scan video background / mock viewfinder */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900/60 to-black/95 opacity-80" />

              {/* Grid overlay */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293710_1px,transparent_1px),linear-gradient(to_bottom,#1f293710_1px,transparent_1px)] bg-[size:24px_24px]" />

              {/* Laser animation */}
              <div
                className={`absolute inset-x-8 h-0.5 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_12px_#34d399] transition-all duration-700 ${
                  isScanning ? 'top-1/2 animate-pulse' : 'top-1/3'
                }`}
              />

              {/* Reticle brackets */}
              <div className="relative w-48 h-48 border-2 border-dashed border-emerald-500/50 rounded-2xl flex flex-col items-center justify-center p-3">
                <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-emerald-400" />
                <div className="absolute -top-2 -right-2 w-6 h-6 border-t-2 border-r-2 border-emerald-400" />
                <div className="absolute -bottom-2 -left-2 w-6 h-6 border-b-2 border-l-2 border-emerald-400" />
                <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-emerald-400" />

                {scannedProduct ? (
                  <img
                    src={scannedProduct.image}
                    alt={scannedProduct.name}
                    className="w-32 h-32 object-contain drop-shadow-2xl rounded-lg animate-fadeIn"
                  />
                ) : (
                  <Scan className="w-12 h-12 text-slate-600 animate-pulse" />
                )}
              </div>

              {/* Scanner prompt / trigger buttons */}
              <div className="absolute bottom-3 inset-x-3 flex items-center justify-between bg-slate-900/90 backdrop-blur-md border border-slate-800 p-2 rounded-xl text-xs">
                <span className="text-[11px] text-slate-300 pl-2">
                  {isScanning ? 'Analyse du produit en cours...' : 'Pointez l’appareil vers le produit'}
                </span>
                <button
                  onClick={() => {
                    const randomProd = products[Math.floor(Math.random() * products.length)];
                    handleSimulateScan(randomProd);
                  }}
                  disabled={isScanning}
                  className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs transition flex items-center gap-1.5 shadow-md shadow-emerald-950"
                >
                  <Scan className="w-3.5 h-3.5" />
                  Scanner un rayon
                </button>
              </div>
            </div>

            {/* Scanned product live detail card */}
            {scannedProduct && (
              <div className="mt-4 p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3 animate-fadeIn">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-mono uppercase text-emerald-400 font-semibold tracking-wider">
                      Identifié en magasin · SKU: {scannedProduct.sku}
                    </span>
                    <h4 className="text-sm font-bold text-slate-100">{scannedProduct.name}</h4>
                    <p className="text-xs text-slate-400 line-clamp-2 mt-0.5">
                      {scannedProduct.description}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-base font-bold font-mono text-emerald-400">
                      {scannedProduct.price.toFixed(2)} €
                    </div>
                    <div className="text-[10px] text-slate-400">
                      Stock rayon :{' '}
                      <span className="text-emerald-400 font-semibold font-mono">
                        {scannedProduct.stock} ex.
                      </span>
                    </div>
                  </div>
                </div>

                {/* Specs highlights */}
                <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-300 pt-1">
                  <div className="flex items-center gap-1.5 bg-slate-800/60 p-2 rounded-lg border border-slate-800">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="truncate">
                      Garantie {scannedProduct.warrantyYears || 2} ans incluse
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-slate-800/60 p-2 rounded-lg border border-slate-800">
                    <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    <span className="truncate">Rayon A2 · Étagère 1</span>
                  </div>
                </div>

                {scanSuccessMessage && (
                  <div className="p-2 rounded-lg bg-emerald-950/40 border border-emerald-800/60 text-emerald-300 text-xs flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{scanSuccessMessage}</span>
                  </div>
                )}

                {/* Action button */}
                <button
                  onClick={handleAddScannedToCart}
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold text-xs transition flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/50"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Ajouter au Panier Scan & Go ({scannedProduct.price.toFixed(2)} €)
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Indoor Map & Aisle Selector */}
        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-2xl border border-slate-800 bg-[#0E1322] p-5 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Navigation className="w-4 h-4 text-blue-400" />
                <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider">
                  Plan Interactif du Magasin
                </h3>
              </div>
              <span className="text-[11px] text-slate-400">4 Allées Connectées</span>
            </div>

            {/* Quick search in aisles */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Trouver un produit ou un rayon précis..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
              />
            </div>

            {/* Visual Store Map Matrix */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              {storeAisles.map((aisle) => {
                const isSelected = selectedAisle === aisle.id;
                return (
                  <button
                    key={aisle.id}
                    onClick={() => {
                      setSelectedAisle(aisle.id);
                      setSearchQuery('');
                    }}
                    className={`p-3.5 rounded-xl border text-left transition-all relative overflow-hidden flex flex-col justify-between ${
                      isSelected
                        ? `bg-slate-800/90 ${aisle.color} shadow-md`
                        : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span
                          className={`font-mono text-xs font-bold px-2 py-0.5 rounded-md bg-slate-800 border border-slate-700 ${aisle.tagColor}`}
                        >
                          Allée {aisle.id}
                        </span>
                        {isSelected && (
                          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                        )}
                      </div>
                      <div className="text-xs font-bold text-slate-200">{aisle.category}</div>
                      <p className="text-[10px] text-slate-400 mt-1 line-clamp-2">
                        {aisle.description}
                      </p>
                    </div>

                    <div className="mt-2 pt-2 border-t border-slate-800/60 flex items-center justify-between text-[10px] text-slate-400">
                      <span>Capteurs actifs</span>
                      <span className="text-emerald-400 font-mono">100% Stock</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Exit Turnstile banner */}
            <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 text-slate-300">
                <div className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>Portique Sortie Sans Caisse (Fast Exit)</span>
              </div>
              <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                Voie Libre · 0 min d’attente
              </span>
            </div>

            {/* Shelf products in this aisle */}
            <div className="space-y-2 pt-2">
              <div className="text-xs font-semibold text-slate-300 flex items-center justify-between">
                <span>Articles présents dans cette allée :</span>
                <span className="text-[11px] text-slate-500 font-mono">
                  {aisleProducts.length} référence(s)
                </span>
              </div>

              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {aisleProducts.map((prod) => (
                  <div
                    key={prod.id}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/70 border border-slate-800/80 hover:border-slate-700 transition"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={prod.image}
                        alt={prod.name}
                        className="w-10 h-10 rounded-lg object-cover border border-slate-700"
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-slate-200 truncate">
                          {prod.name}
                        </div>
                        <div className="text-[10px] text-slate-400 flex items-center gap-1.5 mt-0.5">
                          <span className="text-emerald-400 font-mono font-bold">
                            {prod.price.toFixed(2)} €
                          </span>
                          <span>·</span>
                          <span>En rayon : {prod.stock} ex.</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => handleSimulateScan(prod)}
                        className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] font-medium transition"
                      >
                        Localiser
                      </button>
                      <button
                        onClick={() => addToCart(prod, 1)}
                        className="p-1.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/40 text-emerald-400 border border-emerald-500/30 transition"
                        title="Ajouter au Scan & Go"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
