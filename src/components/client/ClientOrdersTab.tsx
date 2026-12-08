import React, { useState } from 'react';
import { useNexus } from '../../context/NexusContext';
import {
  Package,
  QrCode,
  Clock,
  CheckCircle2,
  MapPin,
  Sparkles,
  Download,
  AlertCircle,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';
import { ClientOrder } from '../../types/nexus';

export const ClientOrdersTab: React.FC = () => {
  const { clientOrders, t } = useNexus();

  const [selectedOrder, setSelectedOrder] = useState<ClientOrder | null>(
    clientOrders[0] || null
  );
  const [showQrModal, setShowQrModal] = useState<boolean>(false);

  return (
    <div className="space-y-6">
      {/* Top summary card */}
      <div className="rounded-2xl border border-slate-800 bg-[#0E1322] p-5 shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center justify-center shrink-0">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-100">
              Mes Achats & Suivi en Direct
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Suivi de préparation automatisé par l'orchestrateur de commandes NEXUS
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono">
          <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300">
            <span className="text-slate-500 block text-[10px]">Commandes Actives</span>
            <span className="font-bold text-emerald-400">
              {clientOrders.filter((o) => o.status !== 'completed').length} en cours
            </span>
          </div>
          <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300">
            <span className="text-slate-500 block text-[10px]">Total Historique</span>
            <span className="font-bold text-slate-200">{clientOrders.length} commandes</span>
          </div>
        </div>
      </div>

      {/* Main orders layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Orders list */}
        <div className="lg:col-span-5 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Historique & En cours
          </h3>

          {clientOrders.length === 0 ? (
            <div className="p-8 text-center bg-[#0E1322] rounded-2xl border border-slate-800 text-slate-500 text-xs">
              Aucune commande trouvée. Réalisez un achat via le Scan & Go ou le catalogue.
            </div>
          ) : (
            clientOrders.map((order) => {
              const isSelected = selectedOrder?.id === order.id;

              return (
                <div
                  key={order.id}
                  onClick={() => setSelectedOrder(order)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all duration-200 space-y-2.5 ${
                    isSelected
                      ? 'bg-slate-800/90 border-emerald-500/80 shadow-lg shadow-emerald-950/20'
                      : 'bg-[#0E1322] border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-slate-200">
                      {order.orderNumber}
                    </span>
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                        order.status === 'ready_pickup'
                          ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                          : order.status === 'preparing'
                          ? 'bg-blue-500/20 text-blue-400 border-blue-500/40 animate-pulse'
                          : 'bg-slate-700/30 text-slate-300 border-slate-600'
                      }`}
                    >
                      {order.status === 'ready_pickup'
                        ? '✓ Prêt pour retrait / sortie'
                        : order.status === 'preparing'
                        ? '⚙️ Préparation en cours'
                        : order.status}
                    </span>
                  </div>

                  <div className="text-xs text-slate-400 flex items-center justify-between">
                    <span>{order.createdAt}</span>
                    <span className="font-mono text-emerald-400 font-bold">
                      {order.total.toFixed(2)} €
                    </span>
                  </div>

                  <div className="text-[11px] text-slate-500 flex items-center gap-1.5 pt-1 border-t border-slate-800/60">
                    <span className="capitalize">{order.fulfillmentType.replace(/_/g, ' ')}</span>
                    <span>·</span>
                    <span>{order.items.length} article(s)</span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Right: Selected Order Detail with Live Progress & Pass */}
        <div className="lg:col-span-7">
          {selectedOrder ? (
            <div className="rounded-2xl border border-slate-800 bg-[#0E1322] p-6 shadow-xl space-y-6">
              {/* Header */}
              <div className="flex items-start justify-between pb-4 border-b border-slate-800">
                <div>
                  <span className="text-[10px] font-mono uppercase text-emerald-400 font-semibold tracking-wider">
                    Détail Commande · {selectedOrder.createdAt}
                  </span>
                  <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2 mt-0.5">
                    {selectedOrder.orderNumber}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Mode : <strong className="text-slate-200 capitalize">{selectedOrder.fulfillmentType.replace(/_/g, ' ')}</strong>
                  </p>
                </div>

                <button
                  onClick={() => setShowQrModal(true)}
                  className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs transition flex items-center gap-2 shadow-md shadow-emerald-950"
                >
                  <QrCode className="w-4 h-4" />
                  Pass Retrait / Sortie
                </button>
              </div>

              {/* Real-time Order Progress Stepper */}
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
                  <span>Progression en temps réel</span>
                  <span className="text-emerald-400 font-mono text-[11px]">
                    {selectedOrder.status === 'ready_pickup'
                      ? 'Étape 3/3 : Disponible'
                      : 'Étape 2/3 : En cours'}
                  </span>
                </div>

                {/* Progress track */}
                <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
                  <div className="p-2 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-medium">
                    1. Enregistrée
                  </div>
                  <div
                    className={`p-2 rounded-lg border font-medium ${
                      selectedOrder.status === 'preparing' || selectedOrder.status === 'ready_pickup'
                        ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                        : 'bg-slate-800/40 border-slate-800 text-slate-500'
                    }`}
                  >
                    2. Préparation Robot
                  </div>
                  <div
                    className={`p-2 rounded-lg border font-medium ${
                      selectedOrder.status === 'ready_pickup'
                        ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300 animate-pulse'
                        : 'bg-slate-800/40 border-slate-800 text-slate-500'
                    }`}
                  >
                    3. Prêt au Casier
                  </div>
                </div>

                {selectedOrder.pickupSlot && (
                  <div className="text-xs text-slate-300 flex items-center gap-2 pt-1">
                    <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Emplacement : <strong className="text-white">{selectedOrder.pickupSlot}</strong></span>
                  </div>
                )}
              </div>

              {/* Items in this order */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Articles Commandés
                </h4>
                <div className="space-y-2">
                  {selectedOrder.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between gap-3"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-12 h-12 rounded-lg object-cover border border-slate-700"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold text-slate-200 truncate">
                          {item.product.name}
                        </div>
                        <div className="text-[11px] text-slate-400 mt-0.5">
                          Quantité : <span className="font-mono font-bold text-slate-300">{item.quantity}</span> · Prix unitaire :{' '}
                          <span className="font-mono text-emerald-400">{item.unitPrice.toFixed(2)} €</span>
                        </div>
                      </div>
                      <div className="text-right font-mono font-bold text-xs text-slate-200">
                        {(item.quantity * item.unitPrice).toFixed(2)} €
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Summary and Perks */}
              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2 text-xs">
                {selectedOrder.paypalOrderId && (
                  <div className="p-2.5 rounded-lg bg-[#003087]/20 border border-[#0079C1]/40 flex items-center justify-between text-blue-300">
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold italic text-sm text-[#0079C1]">Pay<span className="text-[#00457C]">Pal</span></span>
                      <span className="font-mono text-[11px] text-slate-300">Réf: {selectedOrder.paypalOrderId}</span>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      Capture Directe Vérifiée
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-slate-400">
                  <span>Montant Total Réglé</span>
                  <span className="font-mono text-base font-bold text-emerald-400">
                    {selectedOrder.total.toFixed(2)} €
                  </span>
                </div>
                <div className="flex justify-between text-slate-400 pt-1 border-t border-slate-800/60">
                  <span className="flex items-center gap-1 text-emerald-400">
                    <Sparkles className="w-3.5 h-3.5" /> Points fidélité crédités
                  </span>
                  <span className="font-mono text-emerald-400 font-bold">
                    +{selectedOrder.pointsEarned} pts
                  </span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Émissions de CO₂ évitées (Circuit Court)</span>
                  <span className="font-mono text-slate-300">
                    -{selectedOrder.carbonSavedKg} kg CO₂
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-12 text-center bg-[#0E1322] rounded-2xl border border-slate-800 text-slate-400 text-xs">
              Sélectionnez une commande pour afficher les détails et le pass de retrait.
            </div>
          )}
        </div>
      </div>

      {/* QR Code Pass Modal */}
      {showQrModal && selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-sm rounded-2xl border border-slate-700 bg-[#0F1422] p-6 text-center text-slate-100 shadow-2xl space-y-4">
            <div className="p-4 bg-white rounded-xl inline-block shadow-inner">
              <QrCode className="w-48 h-48 text-slate-900" />
            </div>

            <div>
              <div className="text-xs font-mono text-emerald-400 font-bold tracking-wider">
                {selectedOrder.orderNumber}
              </div>
              <h3 className="text-base font-bold text-slate-100 mt-1">
                Pass Sortie & Retrait
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Scannez cette clé numérique devant le portique ou le casier sécurisé.
              </p>
            </div>

            <button
              onClick={() => setShowQrModal(false)}
              className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition"
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
