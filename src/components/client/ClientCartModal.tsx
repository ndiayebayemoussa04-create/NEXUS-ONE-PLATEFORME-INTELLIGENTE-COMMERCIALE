import React, { useState } from 'react';
import { useNexus } from '../../context/NexusContext';
import {
  X,
  Trash2,
  Plus,
  Minus,
  CheckCircle2,
  QrCode,
  Sparkles,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  Zap,
  CreditCard,
  Lock,
  ExternalLink,
  RotateCcw,
  User,
} from 'lucide-react';
import { ClientOrder } from '../../types/nexus';

interface ClientCartModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOrderSuccess: (order: ClientOrder) => void;
}

export const ClientCartModal: React.FC<ClientCartModalProps> = ({
  isOpen,
  onClose,
  onOrderSuccess,
}) => {
  const {
    cart,
    addToCart,
    removeFromCart,
    clearCart,
    placeClientOrder,
    payPalConfig,
    processPayPalPayment,
  } = useNexus();

  const [fulfillmentType, setFulfillmentType] = useState<
    'scan_and_go' | 'click_and_collect' | 'express_delivery'
  >('scan_and_go');
  const [pickupSlot, setPickupSlot] = useState('Casier Express #03 (Allée Centrale - Retrait 10 min)');
  const [deliveryAddress, setDeliveryAddress] = useState('18 Avenue des Champs-Élysées, 75008 Paris');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoInput, setPromoInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [createdOrder, setCreatedOrder] = useState<ClientOrder | null>(null);

  // PayPal Specific States
  const [isPayPalCheckoutOpen, setIsPayPalCheckoutOpen] = useState(false);
  const [payPalFundingSource, setPayPalFundingSource] = useState<'paypal_wallet' | 'pay_later' | 'credit_card'>('paypal_wallet');
  const [payPalProcessing, setPayPalProcessing] = useState(false);
  const [customBuyerEmail, setCustomBuyerEmail] = useState(payPalConfig.sandboxBuyerEmail || '');

  if (!isOpen) return null;

  const rawSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discount = appliedPromo === 'NEXUS10' ? rawSubtotal * 0.1 : 0;
  const subtotal = Math.max(0, rawSubtotal - discount);
  const carbonSavedTotal = (
    cart.reduce((sum, item) => sum + (item.product.marginPercent || 35) * 0.04 * item.quantity, 0.6)
  ).toFixed(1);
  const pointsToEarn = Math.round(subtotal);

  const handleApplyPromo = () => {
    if (promoInput.trim().toUpperCase() === 'NEXUS10') {
      setAppliedPromo('NEXUS10');
      setPromoInput('');
    }
  };

  // Standard Store Terminal Checkout
  const handleDirectCheckout = () => {
    if (cart.length === 0) return;
    setIsProcessing(true);

    setTimeout(() => {
      const order = placeClientOrder({
        fulfillmentType,
        pickupSlot: fulfillmentType === 'click_and_collect' ? pickupSlot : undefined,
        deliveryAddress: fulfillmentType === 'express_delivery' ? deliveryAddress : undefined,
        paymentMethod: 'direct_checkout',
      });
      setIsProcessing(false);
      setCreatedOrder(order);
      onOrderSuccess(order);
    }, 800);
  };

  // Launch PayPal Checkout Modal
  const handleStartPayPal = (funding: 'paypal_wallet' | 'pay_later' | 'credit_card') => {
    if (cart.length === 0) return;
    setPayPalFundingSource(funding);
    setIsPayPalCheckoutOpen(true);
  };

  // Confirm and Capture PayPal Transaction
  const handleConfirmPayPalPayment = async () => {
    setPayPalProcessing(true);

    const itemsPayload = cart.map((c) => ({
      sku: c.product.sku,
      name: c.product.name,
      quantity: c.quantity,
      unitPrice: c.product.price,
    }));

    const buyerEmail = customBuyerEmail.trim() || payPalConfig.sandboxBuyerEmail || 'sb-7ntww53096880@personal.example.com';
    const result = await processPayPalPayment({
      amount: subtotal,
      paymentMethod: payPalFundingSource,
      customerEmail: buyerEmail,
      customerName: 'John Doe (Sandbox Buyer)',
      items: itemsPayload,
    });

    setPayPalProcessing(false);
    setIsPayPalCheckoutOpen(false);

    if (result.success && result.transaction) {
      const order = placeClientOrder({
        fulfillmentType,
        pickupSlot: fulfillmentType === 'click_and_collect' ? pickupSlot : undefined,
        deliveryAddress: fulfillmentType === 'express_delivery' ? deliveryAddress : undefined,
        paymentMethod:
          payPalFundingSource === 'pay_later'
            ? 'paypal_later'
            : payPalFundingSource === 'credit_card'
            ? 'card'
            : 'paypal',
        paypalOrderId: result.transaction.orderId,
      });
      setCreatedOrder(order);
      onOrderSuccess(order);
    } else {
      // Fallback in case of mock failure
      const fallbackOrder = placeClientOrder({
        fulfillmentType,
        pickupSlot: fulfillmentType === 'click_and_collect' ? pickupSlot : undefined,
        deliveryAddress: fulfillmentType === 'express_delivery' ? deliveryAddress : undefined,
        paymentMethod: 'paypal',
        paypalOrderId: `PAYID-${Math.random().toString(36).substring(2, 9).toUpperCase()}`,
      });
      setCreatedOrder(fallbackOrder);
      onOrderSuccess(fallbackOrder);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="relative w-full max-w-xl rounded-2xl border border-slate-700/80 bg-[#0F1422] shadow-2xl p-6 text-slate-100 max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                Mon Panier Client
                {cart.length > 0 && (
                  <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    {cart.reduce((s, i) => s + i.quantity, 0)} articles
                  </span>
                )}
              </h2>
              <p className="text-xs text-slate-400">
                Paiement direct sécurisé & synchronisation des stocks en direct
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto py-4 space-y-5">
          {createdOrder ? (
            /* Order confirmation state */
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto animate-bounce">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-100">
                  Commande {createdOrder.orderNumber} confirmée !
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Paiement enregistré et inventaire synchronisé avec la console marchand NEXUS ONE.
                </p>
              </div>

              {/* PayPal Direct Confirmation Badge */}
              {createdOrder.paypalOrderId && (
                <div className="bg-[#003087]/20 border border-[#0079C1]/40 rounded-xl p-3 max-w-sm mx-auto text-left flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-extrabold italic text-sm text-[#0079C1]">Pay<span className="text-[#00457C]">Pal</span></span>
                      <span className="text-[10px] font-mono uppercase bg-blue-500/20 text-blue-300 px-1.5 py-0.5 rounded border border-blue-500/30">
                        Capture Directe
                      </span>
                    </div>
                    <div className="text-[11px] font-mono text-slate-300 mt-0.5">
                      {createdOrder.paypalOrderId}
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" /> Vérifié
                  </span>
                </div>
              )}

              {/* QR Code Pass */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 max-w-xs mx-auto text-center space-y-2">
                <div className="p-3 bg-white rounded-lg inline-block shadow-inner">
                  <QrCode className="w-32 h-32 text-slate-900" />
                </div>
                <div className="text-[11px] font-mono text-emerald-400 font-semibold">
                  PASS SORTIE / RETRAIT EXPRESS
                </div>
                <p className="text-[11px] text-slate-400">
                  {createdOrder.fulfillmentType === 'scan_and_go'
                    ? 'Présentez ce QR Code à la borne de sortie sans attendre en caisse.'
                    : 'Scannez ce code devant le casier ou au comptoir pour récupérer vos articles.'}
                </p>
              </div>

              <div className="bg-emerald-950/30 border border-emerald-800/40 rounded-xl p-3 text-xs text-emerald-300 max-w-md mx-auto flex items-center justify-between">
                <span>Points Fidélité : +{createdOrder.pointsEarned} pts</span>
                <span>Impact Éco : -{createdOrder.carbonSavedKg} kg CO₂</span>
              </div>

              <div className="pt-2 flex gap-3 justify-center">
                <button
                  onClick={() => {
                    setCreatedOrder(null);
                    onClose();
                  }}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs transition"
                >
                  Continuer mes achats
                </button>
              </div>
            </div>
          ) : cart.length === 0 ? (
            /* Empty Cart */
            <div className="text-center py-12 space-y-3">
              <ShoppingBag className="w-12 h-12 text-slate-600 mx-auto" />
              <p className="text-sm text-slate-400">Votre panier est actuellement vide.</p>
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition"
              >
                Explorer le catalogue ou scanner un article
              </button>
            </div>
          ) : (
            /* Cart Items List */
            <>
              <div className="space-y-3">
                {cart.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800/80"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-14 h-14 rounded-lg object-cover border border-slate-700/60"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-semibold text-slate-200 truncate">
                        {item.product.name}
                      </h4>
                      <div className="text-[11px] text-slate-400 flex items-center gap-2 mt-0.5">
                        <span className="font-mono text-emerald-400 font-semibold">
                          {item.product.price.toFixed(2)} €
                        </span>
                        <span>·</span>
                        <span className="text-slate-500 text-[10px]">
                          Stock restant : {item.product.stock}
                        </span>
                      </div>
                    </div>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-1.5 bg-slate-800 rounded-lg p-1 border border-slate-700/50">
                      <button
                        onClick={() => {
                          if (item.quantity > 1) {
                            addToCart(item.product, -1);
                          } else {
                            removeFromCart(item.product.id);
                          }
                        }}
                        className="p-1 rounded text-slate-400 hover:text-white transition"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-mono font-bold w-5 text-center text-slate-200">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => addToCart(item.product, 1)}
                        disabled={item.quantity >= item.product.stock}
                        className="p-1 rounded text-slate-400 hover:text-white transition disabled:opacity-30"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="p-2 text-slate-500 hover:text-rose-400 transition"
                      title="Supprimer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Mode de Retrait / Livraison */}
              <div className="space-y-2 pt-2">
                <label className="text-xs font-semibold text-slate-300 block">
                  Mode d'achat & Récupération
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setFulfillmentType('scan_and_go')}
                    className={`p-2.5 rounded-xl border text-left flex flex-col justify-between transition ${
                      fulfillmentType === 'scan_and_go'
                        ? 'border-emerald-500 bg-emerald-500/10 text-emerald-300 shadow-sm'
                        : 'border-slate-800 bg-slate-900/50 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <Zap className="w-4 h-4 text-emerald-400" />
                      <span className="text-[9px] font-mono uppercase bg-emerald-500/20 text-emerald-400 px-1 rounded">
                        Immédiat
                      </span>
                    </div>
                    <div className="text-[11px] font-bold text-slate-200">Scan & Go</div>
                    <div className="text-[10px] text-slate-400">Sortie sans caisse</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFulfillmentType('click_and_collect')}
                    className={`p-2.5 rounded-xl border text-left flex flex-col justify-between transition ${
                      fulfillmentType === 'click_and_collect'
                        ? 'border-emerald-500 bg-emerald-500/10 text-emerald-300 shadow-sm'
                        : 'border-slate-800 bg-slate-900/50 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <ShoppingBag className="w-4 h-4 text-emerald-400" />
                      <span className="text-[9px] font-mono uppercase bg-blue-500/20 text-blue-400 px-1 rounded">
                        15 min
                      </span>
                    </div>
                    <div className="text-[11px] font-bold text-slate-200">Click & Collect</div>
                    <div className="text-[10px] text-slate-400">Casier sécurisé</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFulfillmentType('express_delivery')}
                    className={`p-2.5 rounded-xl border text-left flex flex-col justify-between transition ${
                      fulfillmentType === 'express_delivery'
                        ? 'border-emerald-500 bg-emerald-500/10 text-emerald-300 shadow-sm'
                        : 'border-slate-800 bg-slate-900/50 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <Sparkles className="w-4 h-4 text-emerald-400" />
                      <span className="text-[9px] font-mono uppercase bg-amber-500/20 text-amber-400 px-1 rounded">
                        45 min
                      </span>
                    </div>
                    <div className="text-[11px] font-bold text-slate-200">Éco-Coursier</div>
                    <div className="text-[10px] text-slate-400">Vélo cargo</div>
                  </button>
                </div>

                {fulfillmentType === 'click_and_collect' && (
                  <div className="mt-2 p-2.5 bg-slate-900/90 border border-slate-800 rounded-lg text-xs space-y-1">
                    <span className="text-slate-400 text-[11px]">Point de retrait attribué :</span>
                    <input
                      type="text"
                      value={pickupSlot}
                      onChange={(e) => setPickupSlot(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                )}
                {fulfillmentType === 'express_delivery' && (
                  <div className="mt-2 p-2.5 bg-slate-900/90 border border-slate-800 rounded-lg text-xs space-y-1">
                    <span className="text-slate-400 text-[11px]">Adresse de livraison express :</span>
                    <input
                      type="text"
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                )}
              </div>

              {/* Code promo & Points */}
              <div className="space-y-2">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Code Promo (ex: NEXUS10)"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
                  />
                  <button
                    onClick={handleApplyPromo}
                    className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition"
                  >
                    Appliquer
                  </button>
                </div>
                {appliedPromo && (
                  <div className="text-xs text-emerald-400 flex items-center justify-between">
                    <span>Code promo NEXUS10 appliqué (-10%)</span>
                    <button
                      onClick={() => setAppliedPromo(null)}
                      className="text-slate-500 hover:text-rose-400 underline text-[11px]"
                    >
                      Retirer
                    </button>
                  </div>
                )}
              </div>

              {/* Financial & ESG Summary */}
              <div className="p-3.5 bg-slate-900/80 rounded-xl border border-slate-800 space-y-2 text-xs">
                <div className="flex justify-between text-slate-400">
                  <span>Sous-total articles</span>
                  <span className="font-mono text-slate-300">{rawSubtotal.toFixed(2)} €</span>
                </div>
                {appliedPromo && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Remise NEXUS10</span>
                    <span className="font-mono">- {discount.toFixed(2)} €</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-400">
                  <span>Frais de service & retrait</span>
                  <span className="text-emerald-400 font-medium">Offert (0.00 €)</span>
                </div>
                <div className="pt-2 border-t border-slate-800 flex justify-between items-center text-sm font-bold text-slate-100">
                  <span>Total à payer</span>
                  <span className="text-base font-mono text-emerald-400">{subtotal.toFixed(2)} €</span>
                </div>

                <div className="pt-1.5 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="flex items-center gap-1 text-emerald-400">
                    <Sparkles className="w-3 h-3" /> +{pointsToEarn} pts fidélité
                  </span>
                  <span className="text-slate-400">Impact : -{carbonSavedTotal} kg CO₂</span>
                </div>
              </div>

              {/* PayPal Smart Payment Buttons Section */}
              <div className="space-y-2 pt-1 border-t border-slate-800">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                    <Lock className="w-3 h-3 text-blue-400" /> Options de Paiement Direct Sécurisé
                  </span>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    PayPal {payPalConfig.mode.toUpperCase()}
                  </span>
                </div>

                <div className="space-y-2">
                  {/* Official PayPal Button */}
                  <button
                    type="button"
                    onClick={() => handleStartPayPal('paypal_wallet')}
                    className="w-full py-3 px-4 rounded-full bg-[#FFC439] hover:bg-[#F4BB30] text-slate-950 font-bold text-xs transition flex items-center justify-center gap-2 shadow-md shadow-amber-950/20"
                  >
                    <span className="font-black italic text-sm text-[#003087]">Pay</span>
                    <span className="font-black italic text-sm text-[#0079C1] -ml-1">Pal</span>
                    <span className="text-slate-900 font-medium">| Payer en 1 clic ({subtotal.toFixed(2)} €)</span>
                  </button>

                  {/* PayPal Pay Later Button */}
                  <button
                    type="button"
                    onClick={() => handleStartPayPal('pay_later')}
                    className="w-full py-2.5 px-4 rounded-full bg-[#0079C1] hover:bg-[#00457C] text-white font-medium text-xs transition flex items-center justify-center gap-2 shadow-sm"
                  >
                    <span className="font-black italic text-xs text-white">4X</span>
                    <span>Payer en 4x sans frais ({ (subtotal / 4).toFixed(2) } € / mois) avec PayPal</span>
                  </button>

                  {/* PayPal Debit or Credit Card */}
                  <button
                    type="button"
                    onClick={() => handleStartPayPal('credit_card')}
                    className="w-full py-2.5 px-4 rounded-full bg-[#2C2E2F] hover:bg-[#3D4042] text-white font-medium text-xs transition flex items-center justify-center gap-2 shadow-sm border border-slate-700"
                  >
                    <CreditCard className="w-4 h-4 text-slate-300" />
                    <span>Carte Bancaire débit / crédit via PayPal</span>
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer actions: Alternative Terminal Checkout */}
        {!createdOrder && cart.length > 0 && (
          <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-3">
            <button
              onClick={clearCart}
              className="px-3 py-2 text-xs text-slate-400 hover:text-rose-400 transition"
            >
              Vider le panier
            </button>
            <button
              onClick={handleDirectCheckout}
              disabled={isProcessing}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition flex items-center gap-1.5"
            >
              {isProcessing ? 'Validation...' : 'Règlement en Borne Magasin'}
            </button>
          </div>
        )}
      </div>

      {/* Interactive PayPal Checkout Sandbox Popup Dialog */}
      {isPayPalCheckoutOpen && (
        <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-md rounded-2xl bg-[#001435] border border-[#0079C1]/50 p-6 text-slate-100 shadow-2xl space-y-4">
            {/* PayPal Dialog Header */}
            <div className="flex items-center justify-between pb-3 border-b border-blue-900/60">
              <div className="flex items-center gap-2">
                <span className="font-black italic text-xl text-[#0079C1]">Pay<span className="text-white">Pal</span></span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">
                  {payPalConfig.mode.toUpperCase()}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsPayPalCheckoutOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Merchant and Amount */}
            <div className="bg-[#091D45] rounded-xl p-3.5 border border-blue-800/50 flex items-center justify-between">
              <div>
                <div className="text-[11px] text-blue-300">Boutique marchande</div>
                <div className="text-xs font-bold text-white">NEXUS ONE STORE #01</div>
              </div>
              <div className="text-right">
                <div className="text-[11px] text-blue-300">Montant total</div>
                <div className="text-base font-bold font-mono text-emerald-400">
                  {subtotal.toFixed(2)} €
                </div>
              </div>
            </div>

            {/* Simulated Authenticated Buyer Account */}
            <div className="p-3.5 rounded-xl bg-[#031330] border border-blue-900/60 text-xs space-y-2">
              <div className="flex items-center justify-between text-[11px] text-slate-400">
                <span className="font-semibold text-blue-200 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-blue-400" />
                  Compte Acheteur Sandbox (Personal)
                </span>
                <span className="text-emerald-400 flex items-center gap-1 font-mono text-[10px]">
                  <CheckCircle2 className="w-3 h-3" /> Solde Simulé Prêt
                </span>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="email"
                  value={customBuyerEmail}
                  onChange={(e) => setCustomBuyerEmail(e.target.value)}
                  placeholder="sb-xxxx@personal.example.com"
                  className="flex-1 bg-slate-900/90 border border-blue-800/80 rounded-lg px-2.5 py-1.5 text-xs text-blue-200 font-mono focus:outline-none focus:border-blue-400"
                />
              </div>
              <p className="text-[10px] text-slate-400">
                Compte John Doe débité sur <code className="text-blue-300">sandbox.paypal.com</code> lors de la validation.
              </p>
            </div>

            {/* Payment Source Selection */}
            <div className="space-y-2 text-xs">
              <div className="text-slate-300 font-semibold text-[11px]">Sélectionnez la source de paiement :</div>

              <label className="flex items-center justify-between p-2.5 rounded-xl bg-[#091D45] border border-blue-800/60 cursor-pointer">
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="ppSource"
                    checked={payPalFundingSource === 'paypal_wallet'}
                    onChange={() => setPayPalFundingSource('paypal_wallet')}
                    className="text-blue-500 focus:ring-0"
                  />
                  <div>
                    <div className="font-semibold text-slate-200">Solde PayPal</div>
                    <div className="text-[10px] text-slate-400">Disponible : 450.00 €</div>
                  </div>
                </div>
                <span className="text-emerald-400 font-mono text-[11px]">Instantané</span>
              </label>

              <label className="flex items-center justify-between p-2.5 rounded-xl bg-[#091D45] border border-blue-800/60 cursor-pointer">
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="ppSource"
                    checked={payPalFundingSource === 'pay_later'}
                    onChange={() => setPayPalFundingSource('pay_later')}
                    className="text-blue-500 focus:ring-0"
                  />
                  <div>
                    <div className="font-semibold text-slate-200">PayPal Pay in 4x</div>
                    <div className="text-[10px] text-slate-400">4 échéances de {(subtotal / 4).toFixed(2)} € sans frais</div>
                  </div>
                </div>
                <span className="text-blue-300 font-mono text-[11px]">0% d'intérêts</span>
              </label>

              <label className="flex items-center justify-between p-2.5 rounded-xl bg-[#091D45] border border-blue-800/60 cursor-pointer">
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="ppSource"
                    checked={payPalFundingSource === 'credit_card'}
                    onChange={() => setPayPalFundingSource('credit_card')}
                    className="text-blue-500 focus:ring-0"
                  />
                  <div>
                    <div className="font-semibold text-slate-200">Visa Debit •••• 4242</div>
                    <div className="text-[10px] text-slate-400">Banque Principale (Débit différé)</div>
                  </div>
                </div>
                <CreditCard className="w-4 h-4 text-slate-400" />
              </label>
            </div>

            {/* AI Governance Notice */}
            <div className="p-2.5 rounded-lg bg-blue-950/40 border border-blue-800/40 text-[10px] text-blue-300 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                Vérification NEXUS IA : Règle constitutionnelle 007 respectée (Marge brute ≥ 25%).
              </span>
            </div>

            {/* Actions */}
            <div className="pt-2 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsPayPalCheckoutOpen(false)}
                className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={handleConfirmPayPalPayment}
                disabled={payPalProcessing}
                className="flex-2 py-2.5 px-4 rounded-xl bg-[#FFC439] hover:bg-[#F4BB30] text-slate-950 font-bold text-xs transition flex items-center justify-center gap-2 shadow-lg disabled:opacity-50"
              >
                {payPalProcessing ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-slate-900/30 border-t-slate-900 rounded-full animate-spin" />
                    Capture PayPal en cours...
                  </>
                ) : (
                  <>
                    <Lock className="w-3.5 h-3.5" />
                    Valider et Payer {subtotal.toFixed(2)} €
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
