import React, { useState } from 'react';
import { useNexus } from '../../context/NexusContext';
import {
  Search,
  ShoppingBag,
  Sparkles,
  ShieldCheck,
  Check,
  Info,
  X,
  Battery,
  Award,
  Zap,
} from 'lucide-react';
import { Product } from '../../types/nexus';

export const ClientCatalogTab: React.FC = () => {
  const { products, addToCart, cart } = useNexus();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedProductDetails, setSelectedProductDetails] = useState<Product | null>(null);
  const [addedProductId, setAddedProductId] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'Tout le Catalogue' },
    { id: 'Téléphonie & Mobilité', label: 'Téléphonie' },
    { id: 'Audio & Hi-Fi', label: 'Audio & Hi-Fi' },
    { id: 'Informatique & Création', label: 'Informatique' },
    { id: 'Maison Intelligente', label: 'Maison Connectée' },
  ];

  const filteredProducts = products.filter((prod) => {
    const matchesCategory =
      selectedCategory === 'all' || prod.category.toLowerCase().includes(selectedCategory.toLowerCase());
    const matchesSearch =
      searchQuery.trim() === '' ||
      prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (product: Product) => {
    addToCart(product, 1);
    setAddedProductId(product.id);
    setTimeout(() => setAddedProductId(null), 1800);
  };

  return (
    <div className="space-y-6">
      {/* Search & Category Filter Bar */}
      <div className="rounded-2xl border border-slate-800 bg-[#0E1322] p-4 sm:p-5 shadow-lg space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Rechercher un produit, une spécification, une marque..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 transition"
            />
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto text-xs text-slate-400 font-mono">
            <span>{filteredProducts.length} articles disponibles</span>
            <span>·</span>
            <span className="text-emerald-400">Stock temps réel</span>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-1">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition ${
                  isSelected
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-950'
                    : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filteredProducts.map((product) => {
          const inCartCount =
            cart.find((item) => item.product.id === product.id)?.quantity || 0;
          const isJustAdded = addedProductId === product.id;

          return (
            <div
              key={product.id}
              className="group rounded-2xl border border-slate-800/90 bg-[#0E1322] overflow-hidden flex flex-col justify-between hover:border-slate-700 transition-all duration-300 hover:shadow-xl hover:shadow-black/40"
            >
              {/* Product Image & Badges */}
              <div className="relative aspect-[4/3] bg-slate-950 overflow-hidden cursor-pointer" onClick={() => setSelectedProductDetails(product)}>
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                />

                <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-slate-950/80 backdrop-blur-md text-emerald-400 border border-emerald-500/30">
                    {product.stock > 5 ? `${product.stock} en stock` : `Plus que ${product.stock} restants !`}
                  </span>
                </div>

                <div className="absolute top-2.5 right-2.5">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-black/75 backdrop-blur-md text-slate-300 border border-slate-800">
                    ★ {product.rating}
                  </span>
                </div>
              </div>

              {/* Product Body */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="text-[11px] text-slate-400 font-medium">{product.category}</div>
                  <h3
                    onClick={() => setSelectedProductDetails(product)}
                    className="text-sm font-bold text-slate-100 line-clamp-1 mt-0.5 cursor-pointer hover:text-emerald-400 transition"
                  >
                    {product.name}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2 mt-1">
                    {product.description}
                  </p>
                </div>

                {/* Specs metadata */}
                <div className="flex items-center gap-2 text-[10px] text-slate-400 border-t border-slate-800/60 pt-2">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-emerald-400" /> Garantie {product.warrantyYears || 2} ans
                  </span>
                  {product.batteryLifeHours && (
                    <>
                      <span>·</span>
                      <span className="flex items-center gap-1">
                        <Battery className="w-3 h-3 text-blue-400" /> {product.batteryLifeHours}h
                      </span>
                    </>
                  )}
                </div>

                {/* Price and Cart Action */}
                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between gap-2">
                  <div>
                    <div className="text-base font-bold font-mono text-emerald-400">
                      {product.price.toFixed(2)} €
                    </div>
                    <div className="text-[10px] text-slate-500">TVA & éco-part. incluse</div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setSelectedProductDetails(product)}
                      className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800 transition"
                      title="Voir détails"
                    >
                      <Info className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleAddToCart(product)}
                      disabled={product.stock <= 0}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition ${
                        isJustAdded
                          ? 'bg-emerald-500 text-white'
                          : inCartCount > 0
                          ? 'bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-600/40'
                          : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-950/40'
                      } disabled:opacity-30`}
                    >
                      {isJustAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" /> Ajouté !
                        </>
                      ) : inCartCount > 0 ? (
                        <>
                          <ShoppingBag className="w-3.5 h-3.5" /> ({inCartCount})
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-3.5 h-3.5" /> Panier
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Product Details Modal */}
      {selectedProductDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-2xl rounded-2xl border border-slate-700 bg-[#0F1422] p-6 text-slate-100 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedProductDetails(null)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="rounded-xl overflow-hidden bg-black/50 border border-slate-800 aspect-square">
                <img
                  src={selectedProductDetails.image}
                  alt={selectedProductDetails.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-3">
                <span className="text-[10px] font-mono uppercase text-emerald-400 font-semibold">
                  SKU: {selectedProductDetails.sku} · {selectedProductDetails.category}
                </span>
                <h3 className="text-lg font-bold text-slate-100 leading-tight">
                  {selectedProductDetails.name}
                </h3>
                <div className="text-xl font-bold font-mono text-emerald-400">
                  {selectedProductDetails.price.toFixed(2)} €
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {selectedProductDetails.description}
                </p>

                <div className="p-3 bg-slate-900/90 rounded-xl border border-slate-800 space-y-1.5 text-xs">
                  <div className="font-semibold text-slate-200">Garanties & RAG Certifiés :</div>
                  <div className="text-slate-400 text-[11px] flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Remplacement à neuf sous 48h mondial
                  </div>
                  <div className="text-slate-400 text-[11px] flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-blue-400" /> Score Éco-Responsable A+
                  </div>
                </div>
              </div>
            </div>

            {/* Specs List */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Spécifications Techniques Complètes
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                {selectedProductDetails.specs.map((spec, idx) => (
                  <li
                    key={idx}
                    className="p-2.5 rounded-lg bg-slate-900 border border-slate-800/80 flex items-start gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-400">
                Disponibilité :{' '}
                <strong className="text-emerald-400">{selectedProductDetails.stock} unités</strong> en magasin
              </span>
              <button
                onClick={() => {
                  handleAddToCart(selectedProductDetails);
                  setSelectedProductDetails(null);
                }}
                className="py-2.5 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition flex items-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                Ajouter au Panier ({selectedProductDetails.price.toFixed(2)} €)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
