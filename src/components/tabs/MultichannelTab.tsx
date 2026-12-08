import React, { useState } from 'react';
import { useNexus } from '../../context/NexusContext';
import {
  Send,
  Mail,
  MessageSquare,
  Smartphone,
  Bell,
  Terminal,
  CheckCircle,
  Copy,
  Check,
  Sparkles,
} from 'lucide-react';

export const MultichannelTab: React.FC = () => {
  const { customers, products, speakText } = useNexus();

  const [activeChannel, setActiveChannel] = useState<'whatsapp' | 'email' | 'sms' | 'in_app' | 'slack'>('whatsapp');
  const [selectedCustomer, setSelectedCustomer] = useState(customers[1]); // Alexandre Moreau
  const [discountCode, setDiscountCode] = useState('NX-RETENTION-15');
  const [isCopied, setIsCopied] = useState(false);
  const [isDispatched, setIsDispatched] = useState(false);

  const handleSimulateDispatch = () => {
    setIsDispatched(true);
    speakText(`Message expédié avec succès via le canal ${activeChannel.toUpperCase()}.`);
    setTimeout(() => setIsDispatched(false), 3000);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-white">Communication Multicanale & Dispatch Métier</h2>
            <span className="text-[11px] font-mono text-rose-400 bg-rose-950/40 px-2 py-0.5 rounded border border-rose-800/40">
              Pilier 12
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Génération autonome de messages contextuels et routage intelligent vers WhatsApp, E-mail, SMS et Slack opérationnel.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleSimulateDispatch}
            className="flex items-center gap-2 rounded-lg bg-rose-600 hover:bg-rose-500 px-4 py-2 text-xs font-semibold text-white shadow-md transition-colors"
          >
            <Send className="h-4 w-4" />
            <span>{isDispatched ? 'Message Expédié en Live !' : 'Tester Envoi Réel'}</span>
          </button>
        </div>
      </div>

      {/* Channel Switcher */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2 overflow-x-auto no-scrollbar">
        <button
          onClick={() => setActiveChannel('whatsapp')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
            activeChannel === 'whatsapp'
              ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/40 shadow-sm'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <MessageSquare className="h-4 w-4 text-emerald-400" />
          <span>WhatsApp Business</span>
        </button>

        <button
          onClick={() => setActiveChannel('email')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
            activeChannel === 'email'
              ? 'bg-sky-600/20 text-sky-400 border border-sky-500/40 shadow-sm'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <Mail className="h-4 w-4 text-sky-400" />
          <span>E-mail Transactionnel</span>
        </button>

        <button
          onClick={() => setActiveChannel('sms')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
            activeChannel === 'sms'
              ? 'bg-amber-600/20 text-amber-400 border border-amber-500/40 shadow-sm'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <Smartphone className="h-4 w-4 text-amber-400" />
          <span>SMS Urgent</span>
        </button>

        <button
          onClick={() => setActiveChannel('in_app')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
            activeChannel === 'in_app'
              ? 'bg-purple-600/20 text-purple-400 border border-purple-500/40 shadow-sm'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <Bell className="h-4 w-4 text-purple-400" />
          <span>Push In-App</span>
        </button>

        <button
          onClick={() => setActiveChannel('slack')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
            activeChannel === 'slack'
              ? 'bg-rose-600/20 text-rose-400 border border-rose-500/40 shadow-sm'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <Terminal className="h-4 w-4 text-rose-400" />
          <span>Webhook Slack Interne</span>
        </button>
      </div>

      {/* Interactive Mockup Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Col: Channel Variables */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 space-y-4 text-xs">
          <h3 className="text-sm font-bold text-white">Variables Contextuelles Injectées</h3>

          <div>
            <label className="block text-slate-400 mb-1">Destinataire Cible</label>
            <select
              value={selectedCustomer.id}
              onChange={(e) => {
                const found = customers.find((c) => c.id === e.target.value);
                if (found) setSelectedCustomer(found);
              }}
              className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-white font-mono"
            >
              {customers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.email}) · Churn {Math.round(c.churnProbability * 100)}%
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-slate-400 mb-1">Coupon Unique Généré</label>
            <input
              type="text"
              value={discountCode}
              onChange={(e) => setDiscountCode(e.target.value)}
              className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 font-mono text-emerald-400"
            />
          </div>

          <div className="p-3 rounded bg-slate-950 border border-slate-800 space-y-2">
            <span className="text-[10px] font-mono uppercase text-slate-400 block">
              Garde-Fou PII & Délivrabilité
            </span>
            <div className="text-slate-300 space-y-1">
              <div className="flex items-center gap-1.5 text-emerald-400">
                <CheckCircle className="h-3.5 w-3.5" />
                <span>RGPD : Consentement opt-in vérifié</span>
              </div>
              <div className="flex items-center gap-1.5 text-emerald-400">
                <CheckCircle className="h-3.5 w-3.5" />
                <span>Formatage E.164 (+33 6...) conforme</span>
              </div>
              <div className="flex items-center gap-1.5 text-emerald-400">
                <CheckCircle className="h-3.5 w-3.5" />
                <span>Lien de désinscription automatique inclus</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right 2 Cols: High-Fidelity Device Mockup */}
        <div className="lg:col-span-2 rounded-xl border border-slate-800 bg-slate-950 p-6 flex flex-col justify-center items-center">
          {/* WHATSAPP MOCKUP */}
          {activeChannel === 'whatsapp' && (
            <div className="w-full max-w-md rounded-2xl border-4 border-slate-800 bg-[#0B141A] shadow-2xl overflow-hidden font-sans">
              {/* Phone Header */}
              <div className="bg-[#202C33] px-4 py-3 flex items-center justify-between text-white">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-emerald-600 flex items-center justify-center font-bold text-white">
                    NX
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold flex items-center gap-1.5">
                      NEXUS ONE Store
                      <span className="text-emerald-400 text-xs">✓</span>
                    </h4>
                    <p className="text-[10px] text-slate-400">Compte professionnel officiel</p>
                  </div>
                </div>
              </div>

              {/* Chat Body */}
              <div className="p-4 space-y-3 bg-[#0B141A] min-h-[300px] text-xs">
                <div className="bg-[#005C4B] text-white p-3 rounded-xl rounded-tl-none max-w-[85%] shadow space-y-2">
                  <p>
                    Bonjour <strong>{selectedCustomer.name.split(' ')[0]}</strong> ! 👋
                  </p>
                  <p>
                    Nous avons remarqué que vous vous intéressiez récemment à nos nouveautés{' '}
                    <strong>{selectedCustomer.preferredCategory}</strong>.
                  </p>
                  <p>
                    Pour vous remercier de votre fidélité, voici votre avantage VIP exclusif :{' '}
                    <strong>15€ offerts dès 50€ d’achat</strong> avec le code :
                  </p>
                  <div className="p-2 rounded bg-black/30 border border-white/20 font-mono font-bold text-center text-sm text-emerald-200">
                    {discountCode}
                  </div>
                  <p className="text-[10px] text-slate-300 pt-1">
                    *Valable 7 jours sur l'ensemble de notre catalogue.
                  </p>
                  <span className="text-[9px] text-emerald-200 float-right">14:52 ✓✓</span>
                </div>
              </div>
            </div>
          )}

          {/* EMAIL MOCKUP */}
          {activeChannel === 'email' && (
            <div className="w-full max-w-lg rounded-xl border border-slate-700 bg-white text-slate-900 shadow-2xl overflow-hidden text-xs">
              <div className="bg-slate-100 p-3 border-b border-slate-200 flex items-center justify-between text-slate-600">
                <span>De : service-client@nexus-one.io</span>
                <span>À : {selectedCustomer.email}</span>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
                  <span className="h-6 w-6 rounded bg-rose-600 text-white font-bold flex items-center justify-center text-xs">
                    N
                  </span>
                  <span className="font-extrabold text-sm text-slate-900">NEXUS ONE PRIVILÈGE</span>
                </div>

                <h3 className="text-base font-bold text-slate-900">
                  Votre avantage exclusif {selectedCustomer.name.split(' ')[0]} vous attend
                </h3>

                <p className="text-slate-600 leading-relaxed">
                  En tant que membre privilégié de notre communauté, nous souhaitons vous faire découvrir en avant-première nos dernières innovations dans l'univers {selectedCustomer.preferredCategory}.
                </p>

                <div className="rounded-lg bg-rose-50 border border-rose-200 p-4 text-center">
                  <span className="text-xs uppercase font-semibold text-rose-600">Votre Code Privilège</span>
                  <div className="text-xl font-mono font-black text-rose-700 mt-1">{discountCode}</div>
                </div>

                <button className="w-full rounded bg-rose-600 text-white py-2.5 font-bold hover:bg-rose-700">
                  Découvrir mes sélections sur le Store
                </button>
              </div>
            </div>
          )}

          {/* SLACK MOCKUP */}
          {activeChannel === 'slack' && (
            <div className="w-full max-w-lg rounded-xl border border-slate-700 bg-[#1A1D21] p-4 text-xs font-sans text-slate-200 space-y-3">
              <div className="flex items-center gap-2 text-slate-400 border-b border-slate-800 pb-2">
                <span>#nexus-ops-alerts</span>
                <span>·</span>
                <span className="text-[10px]">Evolus Webhook Integration</span>
              </div>

              <div className="flex items-start gap-3">
                <div className="h-9 w-9 rounded-lg bg-rose-600 flex items-center justify-center font-bold text-white flex-shrink-0">
                  NX
                </div>
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white">NEXUS Orchestrator</span>
                    <span className="text-[10px] bg-slate-800 text-slate-400 px-1 rounded">APP</span>
                    <span className="text-[10px] text-slate-500">Aujourd'hui à 14:55</span>
                  </div>

                  <p className="text-rose-400 font-semibold">
                    🚨 Intervention Store Agent requise : Réassort Rayon A-03
                  </p>

                  <div className="border-l-4 border-rose-500 pl-3 py-1 space-y-1 text-slate-300 bg-slate-900/60 rounded-r">
                    <div><strong>SKU:</strong> NX-AUDIO-902 (Casque Studio Pro-X)</div>
                    <div><strong>Détection:</strong> Caméra Rayon 01 (Confiance CV: 94%)</div>
                    <div><strong>Action:</strong> Équipe Réserve notifiée · Priorité Haute</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SMS MOCKUP */}
          {activeChannel === 'sms' && (
            <div className="w-full max-w-sm rounded-2xl border-4 border-slate-800 bg-slate-950 p-4 text-xs shadow-2xl space-y-3">
              <div className="text-center font-semibold text-slate-400 text-[11px]">
                NEXUS-ALERT · SMS
              </div>
              <div className="bg-slate-800 text-white p-3.5 rounded-2xl rounded-bl-none leading-relaxed">
                NEXUS ONE: Bonjour {selectedCustomer.name.split(' ')[0]}, votre commande #NX-9402 est expédiée et prête au retrait. Code retrait : {discountCode}. STOP au 36111
              </div>
            </div>
          )}

          {/* IN-APP PUSH MOCKUP */}
          {activeChannel === 'in_app' && (
            <div className="w-full max-w-md rounded-xl border border-slate-700 bg-slate-900/90 backdrop-blur-md p-4 shadow-2xl text-xs flex items-start gap-3">
              <div className="h-9 w-9 rounded-lg bg-purple-600 flex items-center justify-center font-bold text-white flex-shrink-0">
                <Bell className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white">NEXUS ONE · Flash Deal</span>
                  <span className="text-[10px] text-slate-400">À l'instant</span>
                </div>
                <p className="text-slate-300 mt-1 leading-relaxed">
                  Offre exclusive en magasin : -20% sur la gamme Audio aujourd'hui avec le coupon {discountCode}.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
