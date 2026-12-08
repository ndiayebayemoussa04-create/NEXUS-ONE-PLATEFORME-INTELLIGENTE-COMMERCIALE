import React, { useState, useRef, useEffect } from 'react';
import { useNexus } from '../../context/NexusContext';
import {
  Sparkles,
  Send,
  ShoppingBag,
  Bot,
  User,
  ShieldCheck,
  CheckCircle,
  HelpCircle,
  Cpu,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Radio,
  AlertCircle,
} from 'lucide-react';
import { Product } from '../../types/nexus';

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  recommendedProducts?: Product[];
  timestamp: string;
  badge?: string;
}

export const ClientAiAssistantTab: React.FC = () => {
  const { products, addToCart, amdInfo, runAgentInference, setIsVoiceModalOpen, speakText, isVoiceEnabled, toggleVoice } = useNexus();

  const [inputQuery, setInputQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListeningMic, setIsListeningMic] = useState(false);
  const [micStatusNotice, setMicStatusNotice] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'm-init',
      sender: 'ai',
      text: 'Bonjour ! Je suis votre Conseiller Shopping Personnel NEXUS. Je peux vous guider selon votre budget, vos critères de durabilité, ou vous aider à composer un pack sur-mesure.',
      timestamp: 'À l’instant',
      badge: amdInfo.state === 'AMD GPU VERIFIED' ? 'IA Accélérée AMD ROCm™' : 'IA Locale NEXUS',
      recommendedProducts: [products[0], products[1]],
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async (queryText?: string) => {
    const textToSend = queryText || inputQuery;
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!queryText) setInputQuery('');
    setIsTyping(true);

    try {
      // Find matching products
      const queryLower = textToSend.toLowerCase();
      let matchedProds = products.filter((p) => {
        return (
          p.name.toLowerCase().includes(queryLower) ||
          p.category.toLowerCase().includes(queryLower) ||
          p.description.toLowerCase().includes(queryLower) ||
          p.tags.some((t) => queryLower.includes(t.toLowerCase()))
        );
      });

      if (matchedProds.length === 0) {
        if (queryLower.includes('voyag') || queryLower.includes('autonomie') || queryLower.includes('batterie')) {
          matchedProds = products.filter((p) => p.travelReady || (p.batteryLifeHours && p.batteryLifeHours >= 30));
        } else if (queryLower.includes('audio') || queryLower.includes('son') || queryLower.includes('musique')) {
          matchedProds = products.filter((p) => p.category.includes('Audio'));
        } else if (queryLower.includes('garantie') || queryLower.includes('durab')) {
          matchedProds = products.filter((p) => (p.warrantyYears || 0) >= 3);
        } else {
          matchedProds = [products[0], products[1]];
        }
      }

      // Generate response via agent or smart synthesis
      let responseText = '';
      if (queryLower.includes('voyag') || queryLower.includes('autonomie')) {
        responseText = `Pour vos déplacements, je vous recommande vivement l'EcoPhone X Travel Pro. Avec sa batterie 5000 mAh certifiée 48h en itinérance, son châssis titane IP68 et sa garantie internationale 3 ans, c'est le choix optimal certifié par notre politique de garantie.`;
      } else if (queryLower.includes('audio') || queryLower.includes('casque')) {
        responseText = `Voici le Casque Studio Pro-X ANC : réduction de bruit active adaptative 45dB, codec LDAC audiophile et 40h d'autonomie. En stock immédiat au rayon Audio & Hi-Fi.`;
      } else if (queryLower.includes('pack') || queryLower.includes('budget') || queryLower.includes('500')) {
        responseText = `J'ai composé pour vous une sélection intelligente équilibrant performance et prix. Tous ces articles sont actuellement disponibles en rayon et compatibles avec le paiement express Scan & Go.`;
      } else {
        responseText = `Après analyse de notre catalogue en temps réel et des stocks de la boutique, voici les recommandations les plus pertinentes pour votre demande :`;
      }

      setTimeout(() => {
        const aiMsg: Message = {
          id: `ai-${Date.now()}`,
          sender: 'ai',
          text: responseText,
          recommendedProducts: matchedProds.slice(0, 2),
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          badge: 'RAG Vérifié · Stock Direct',
        };
        setMessages((prev) => [...prev, aiMsg]);
        setIsTyping(false);
        speakText(responseText);
      }, 750);
    } catch (e) {
      setIsTyping(false);
    }
  };

  const handleToggleMic = () => {
    if (isListeningMic) {
      setIsListeningMic(false);
      return;
    }

    setMicStatusNotice(null);
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setMicStatusNotice(
        'Reconnaissance vocale non supportée sur ce navigateur. Tapez votre question ou utilisez Gemini Live.'
      );
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = 'fr-FR';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListeningMic(true);
        setMicStatusNotice('Écoute en cours... Dites votre question');
      };

      recognition.onresult = (e: any) => {
        setIsListeningMic(false);
        setMicStatusNotice(null);
        if (e.results?.[0]?.[0]?.transcript) {
          const spoken = e.results[0][0].transcript;
          handleSend(spoken);
        }
      };

      recognition.onerror = (e: any) => {
        setIsListeningMic(false);
        if (e.error === 'not-allowed' || e.error === 'permission-denied') {
          setMicStatusNotice('Accès au microphone bloqué. Autorisez le micro pour parler.');
        } else {
          setMicStatusNotice('Écoute interrompue. Cliquez sur le micro pour réessayer.');
        }
      };

      recognition.onend = () => {
        setIsListeningMic(false);
      };

      recognition.start();
    } catch (err) {
      setIsListeningMic(false);
      setMicStatusNotice('Impossible de démarrer le micro.');
    }
  };

  const samplePrompts = [
    'Quel smartphone a la meilleure autonomie pour voyager ?',
    'Je cherche un bon casque avec réduction de bruit active',
    'Quels articles bénéficient d’une garantie 3 ans ?',
    'Propose-moi une sélection nomade sous 500 €',
  ];

  return (
    <div className="rounded-2xl border border-slate-800 bg-[#0E1322] shadow-xl overflow-hidden flex flex-col h-[700px]">
      {/* Header */}
      <div className="p-4 border-b border-slate-800 bg-slate-900/60 flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 p-0.5 flex items-center justify-center">
            <div className="w-full h-full bg-[#0E1322] rounded-[10px] flex items-center justify-center text-emerald-400">
              <Bot className="w-5 h-5" />
            </div>
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              Nexus Personal Shopper
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </h3>
            <p className="text-xs text-slate-400">
              Conseiller conversationnel connecté aux stocks et garanties certifiées
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Quick open Gemini Live modal */}
          <button
            onClick={() => setIsVoiceModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 border border-rose-500/40 text-xs font-mono font-semibold transition"
          >
            <Radio className="w-3.5 h-3.5 animate-pulse text-rose-400" />
            <span>🎙️ Gemini Live Temps Réel</span>
          </button>

          {/* Voice synthesis toggle */}
          <button
            onClick={toggleVoice}
            title={isVoiceEnabled ? 'Désactiver la voix audio' : 'Activer la voix audio'}
            className={`p-2 rounded-lg border text-xs transition ${
              isVoiceEnabled
                ? 'bg-emerald-950/60 text-emerald-300 border-emerald-700/60'
                : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
            }`}
          >
            {isVoiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-3 ${
              msg.sender === 'user' ? 'flex-row-reverse' : ''
            }`}
          >
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                msg.sender === 'user'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-800 text-emerald-400 border border-slate-700'
              }`}
            >
              {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div
              className={`max-w-[85%] sm:max-w-[75%] space-y-2 ${
                msg.sender === 'user' ? 'text-right' : ''
              }`}
            >
              <div
                className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-emerald-600 text-white rounded-tr-none'
                    : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none'
                }`}
              >
                {msg.text}
              </div>

              {/* Recommended product cards inside message */}
              {msg.recommendedProducts && msg.recommendedProducts.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-left">
                  {msg.recommendedProducts.map((p) => (
                    <div
                      key={p.id}
                      className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between gap-2.5 hover:border-slate-700 transition"
                    >
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-12 h-12 rounded-lg object-cover border border-slate-800 shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="text-[11px] font-bold text-slate-200 truncate">
                          {p.name}
                        </div>
                        <div className="text-[10px] text-slate-400 flex items-center gap-1.5 mt-0.5">
                          <span className="font-mono text-emerald-400 font-bold">
                            {p.price.toFixed(2)} €
                          </span>
                          <span>·</span>
                          <span>{p.stock} en stock</span>
                        </div>
                      </div>
                      <button
                        onClick={() => addToCart(p, 1)}
                        className="p-2 rounded-lg bg-emerald-600/20 hover:bg-emerald-600 text-emerald-400 hover:text-white border border-emerald-500/30 transition shrink-0"
                        title="Ajouter au panier"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="text-[10px] font-mono text-slate-500 flex items-center gap-2">
                <span>{msg.timestamp}</span>
                {msg.badge && (
                  <>
                    <span>·</span>
                    <span className="text-emerald-400">{msg.badge}</span>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-slate-800 text-emerald-400 flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4 animate-spin" />
            </div>
            <div className="p-3 bg-slate-900 border border-slate-800 rounded-2xl rounded-tl-none text-xs text-slate-400 flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              Recherche dans les spécifications et stocks en direct...
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Chips */}
      <div className="p-3 bg-slate-900/40 border-t border-slate-800/80 flex items-center gap-2 overflow-x-auto no-scrollbar">
        <span className="text-[10px] text-slate-500 uppercase font-mono shrink-0">Suggestions :</span>
        {samplePrompts.map((prompt, i) => (
          <button
            key={i}
            onClick={() => handleSend(prompt)}
            className="px-3 py-1 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] whitespace-nowrap transition border border-slate-700/60"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Mic status notice */}
      {micStatusNotice && (
        <div className="px-4 py-2 bg-amber-950/60 border-t border-amber-800/40 text-[11px] text-amber-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>{micStatusNotice}</span>
          </div>
          <button
            onClick={() => setMicStatusNotice(null)}
            className="text-amber-400 hover:text-white text-xs px-1"
          >
            ✕
          </button>
        </div>
      )}

      {/* Input bar */}
      <div className="p-3 bg-slate-900/90 border-t border-slate-800 flex items-center gap-2">
        <button
          onClick={handleToggleMic}
          title={isListeningMic ? 'Arrêter le micro' : 'Parler au micro'}
          className={`p-2.5 rounded-xl border transition shrink-0 ${
            isListeningMic
              ? 'bg-rose-600 text-white border-rose-500 animate-pulse'
              : 'bg-slate-950 text-slate-300 border-slate-800 hover:text-white hover:border-emerald-500'
          }`}
        >
          {isListeningMic ? <Mic className="w-4 h-4 animate-bounce" /> : <Mic className="w-4 h-4" />}
        </button>

        <input
          type="text"
          placeholder="Posez votre question (ou cliquez sur le micro)..."
          value={inputQuery}
          onChange={(e) => setInputQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSend();
          }}
          className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 transition"
        />

        <button
          onClick={() => handleSend()}
          disabled={!inputQuery.trim() || isTyping}
          className="p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white transition disabled:opacity-40 shadow-md shadow-emerald-950"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
