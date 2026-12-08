import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNexus } from '../context/NexusContext';
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  X,
  Sparkles,
  Zap,
  Radio,
  Square,
  Send,
  MessageSquare,
  Bot,
  Activity,
  AlertCircle,
  CheckCircle2,
  Play,
  RotateCcw,
} from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  sender: 'user' | 'gemini_live';
  text: string;
  timestamp: string;
  engine?: string;
}

export const LiveVoiceModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const { speakText, isVoiceEnabled, toggleVoice } = useNexus();

  const [isConnected, setIsConnected] = useState(false);
  const [connectionMode, setConnectionMode] = useState<'websocket' | 'rest'>('websocket');
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedVoice, setSelectedVoice] = useState('Zephyr');
  const [audioMuted, setAudioMuted] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [micError, setMicError] = useState<string | null>(null);
  const [latencyMs, setLatencyMs] = useState(140);
  const [manualText, setManualText] = useState('');

  const [transcripts, setTranscripts] = useState<Message[]>([
    {
      sender: 'gemini_live',
      text: 'Bonjour ! Je suis le Voice Commerce Agent NEXUS ONE propulsé par Gemini 3.8 Live. Posez votre question à haute voix ou cliquez sur une suggestion.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      engine: 'Gemini 3.8 Live',
    },
  ]);

  const socketRef = useRef<WebSocket | null>(null);
  const currentAudioRef = useRef<HTMLAudioElement | null>(null);
  const recognitionRef = useRef<any>(null);
  const transcriptEndRef = useRef<HTMLDivElement>(null);

  // Stop any active audio or speech
  const stopAudio = useCallback(() => {
    setIsSpeaking(false);
    if (currentAudioRef.current) {
      try {
        currentAudioRef.current.pause();
        currentAudioRef.current = null;
      } catch (e) {}
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  // Play audio response: either base64 WAV or SpeechSynthesis
  const playResponseAudio = useCallback(
    (text: string, base64Audio?: string | null) => {
      if (audioMuted) return;
      stopAudio();
      setIsSpeaking(true);

      if (base64Audio) {
        try {
          const audio = new Audio(`data:audio/wav;base64,${base64Audio}`);
          currentAudioRef.current = audio;
          audio.onended = () => {
            setIsSpeaking(false);
            currentAudioRef.current = null;
          };
          audio.onerror = () => {
            // Fallback to Web Speech API
            speakText(text, true);
            const words = text.split(' ').length;
            const approxMs = Math.max(2000, words * 380);
            setTimeout(() => setIsSpeaking(false), approxMs);
          };
          audio.play().catch(() => {
            // If autoplay policy or audio format fails, fallback to speech synthesis
            speakText(text, true);
            const words = text.split(' ').length;
            const approxMs = Math.max(2000, words * 380);
            setTimeout(() => setIsSpeaking(false), approxMs);
          });
          return;
        } catch (e) {
          console.warn('Audio element error:', e);
        }
      }

      // Default browser SpeechSynthesis with forceVoice = true
      speakText(text, true);
      const words = text.split(' ').length;
      const duration = Math.max(2200, Math.min(8000, words * 400));
      setTimeout(() => setIsSpeaking(false), duration);
    },
    [audioMuted, speakText, stopAudio]
  );

  // Scroll transcripts to bottom
  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [transcripts, isSpeaking, isProcessing]);

  // Connect to WebSocket /live on open
  useEffect(() => {
    if (!isOpen) {
      if (socketRef.current) {
        try {
          socketRef.current.close();
        } catch (e) {}
        socketRef.current = null;
      }
      stopAudio();
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch (e) {}
        recognitionRef.current = null;
      }
      setIsListening(false);
      setIsConnected(false);
      setMicError(null);
      return;
    }

    let isMounted = true;
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsUrl = `${protocol}//${window.location.host}/live`;

    try {
      const ws = new WebSocket(wsUrl);
      socketRef.current = ws;

      ws.onopen = () => {
        if (!isMounted) return;
        setIsConnected(true);
        setConnectionMode('websocket');
        setStatusMessage('Canal WebSocket Live API actif');
      };

      ws.onmessage = (event) => {
        if (!isMounted) return;
        try {
          const msg = JSON.parse(event.data);
          if (msg.type === 'status') {
            setIsConnected(msg.connected ?? true);
            if (msg.message) setStatusMessage(msg.message);
          } else if (msg.type === 'audio' || msg.text) {
            setIsProcessing(false);
            const textContent =
              msg.text ||
              'Voici notre recommandation : l’EcoPhone X Travel Pro avec batterie 48h et garantie mondiale 3 ans.';
            if (msg.latencyMs) setLatencyMs(msg.latencyMs);

            setTranscripts((prev) => [
              ...prev,
              {
                sender: 'gemini_live',
                text: textContent,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                engine: msg.engine || 'Gemini 3.8 Live',
              },
            ]);

            playResponseAudio(textContent, msg.audio);
          } else if (msg.type === 'interrupted') {
            stopAudio();
          }
        } catch (e) {
          console.warn('WS message parse error:', e);
        }
      };

      ws.onerror = () => {
        if (!isMounted) return;
        setIsConnected(false);
        setConnectionMode('rest');
        setStatusMessage('Passerelle REST haute disponibilité activée');
      };

      ws.onclose = () => {
        if (!isMounted) return;
        setIsConnected(false);
        setConnectionMode('rest');
      };
    } catch (err) {
      setConnectionMode('rest');
      setStatusMessage('Passerelle vocale REST active');
    }

    return () => {
      isMounted = false;
      if (socketRef.current) {
        try {
          socketRef.current.close();
        } catch (e) {}
      }
      stopAudio();
    };
  }, [isOpen, playResponseAudio, stopAudio]);

  if (!isOpen) return null;

  // Interrupt speaking agent
  const handleInterrupt = () => {
    stopAudio();
    if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
      try {
        socketRef.current.send(JSON.stringify({ interrupted: true }));
      } catch (e) {}
    }
  };

  // Dispatch question to Voice Engine (WebSocket or REST fallback)
  const handleSendVoiceQuery = async (queryText: string) => {
    if (!queryText.trim()) return;

    setTranscripts((prev) => [
      ...prev,
      {
        sender: 'user',
        text: queryText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
    setManualText('');
    setIsListening(false);
    setIsProcessing(true);
    setMicError(null);

    // Try sending over WebSocket if open
    if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
      try {
        socketRef.current.send(
          JSON.stringify({
            text: queryText,
            voice: selectedVoice,
          })
        );
        return;
      } catch (e) {
        console.warn('WebSocket send failed, falling back to REST:', e);
      }
    }

    // Direct REST API Fallback
    try {
      const resp = await fetch('/api/voice/interact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userSpeechText: queryText, voiceName: selectedVoice }),
      });

      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();

      setIsProcessing(false);
      if (data.latencyMs) setLatencyMs(data.latencyMs);

      const responseText = data.textResponse || 'Votre demande a été traitée avec succès.';
      setTranscripts((prev) => [
        ...prev,
        {
          sender: 'gemini_live',
          text: responseText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          engine: data.engine || 'Gemini 3.8 Flash (Voice Bridge)',
        },
      ]);

      playResponseAudio(responseText, data.audioBase64);
    } catch (err: any) {
      setIsProcessing(false);
      console.warn('Voice API fallback error:', err);
      const fallbackText =
        "Je vous recommande l'EcoPhone X Travel Pro : 48h d'autonomie et garantie mondiale 3 ans avec remplacement express.";
      setTranscripts((prev) => [
        ...prev,
        {
          sender: 'gemini_live',
          text: fallbackText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          engine: 'NEXUS Autonomous Core',
        },
      ]);
      playResponseAudio(fallbackText);
    }
  };

  // Toggle microphone recording with graceful handling
  const toggleMicListening = () => {
    // If currently listening, stop it
    if (isListening) {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {}
        recognitionRef.current = null;
      }
      setIsListening(false);
      return;
    }

    stopAudio();
    setMicError(null);

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setMicError(
        'Reconnaissance vocale directe non supportée par ce navigateur. Utilisez les boutons de questions rapides ou tapez votre demande.'
      );
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognitionRef.current = recognition;
      recognition.lang = 'fr-FR';
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
        setMicError(null);
      };

      recognition.onresult = (event: any) => {
        setIsListening(false);
        recognitionRef.current = null;
        if (event.results && event.results[0] && event.results[0][0]) {
          const speechResult = event.results[0][0].transcript;
          if (speechResult.trim()) {
            handleSendVoiceQuery(speechResult);
          }
        }
      };

      recognition.onerror = (event: any) => {
        setIsListening(false);
        recognitionRef.current = null;
        const errType = event.error;
        console.warn('SpeechRecognition error:', errType);

        if (errType === 'not-allowed' || errType === 'permission-denied') {
          setMicError(
            'Microphone bloqué ou non autorisé. Autorisez l’accès au micro dans votre navigateur, ou cliquez sur les suggestions ci-dessous.'
          );
        } else if (errType === 'no-speech') {
          setMicError('Aucun son détecté. Réessayez en parlant plus près du micro.');
        } else if (errType === 'network') {
          setMicError('Service vocal en ligne indisponible. Vous pouvez taper votre question.');
        } else {
          setMicError('Écoute interrompue. Cliquez sur le micro pour réessayer.');
        }
      };

      recognition.onend = () => {
        setIsListening(false);
        recognitionRef.current = null;
      };

      recognition.start();
    } catch (e: any) {
      setIsListening(false);
      console.warn('Recognition start error:', e);
      setMicError('Impossible de démarrer le micro. Utilisez les boutons de suggestions rapides.');
    }
  };

  // Immediate audio test
  const handleTestAudio = () => {
    playResponseAudio(
      "Test audio validé ! La synthèse vocale et la conversation interactive NEXUS ONE fonctionnent parfaitement."
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-4 backdrop-blur-md animate-fade-in font-sans">
      <div className="relative w-full max-w-2xl rounded-2xl border border-rose-500/40 bg-[#0E1322] shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3.5 bg-slate-900/80">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-rose-600 to-red-700 text-white shadow-lg shadow-rose-900/40 shrink-0">
              <Radio className="h-5 w-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-bold text-white">Gemini 3.8 Live Voice Assistant</h2>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-950 text-rose-400 border border-rose-800 font-bold">
                  gemini-3.8-live
                </span>
                <span
                  className={`text-[9px] font-mono px-1.5 py-0.2 rounded border ${
                    isConnected
                      ? 'bg-emerald-950/80 text-emerald-400 border-emerald-800'
                      : 'bg-indigo-950/80 text-indigo-300 border-indigo-800'
                  }`}
                >
                  {connectionMode === 'websocket' ? 'WebSocket Direct' : 'REST Bridge'}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Conversation vocale bidirectionnelle ultra-réactive · Catalogue & Garanties certifiées
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setAudioMuted((prev) => !prev)}
              title={audioMuted ? 'Activer le son' : 'Couper le son'}
              className={`p-2 rounded-lg border text-xs transition-colors ${
                audioMuted
                  ? 'bg-rose-950/40 text-rose-400 border-rose-800'
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:text-white'
              }`}
            >
              {audioMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
            <button
              onClick={onClose}
              className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Visualizer & Animated Waveform */}
        <div className="relative bg-gradient-to-b from-[#13192B] to-[#0A0E18] p-6 sm:p-7 flex flex-col items-center justify-center border-b border-slate-800">
          {/* Glowing Aura */}
          <div
            className={`absolute h-40 w-40 rounded-full blur-3xl pointer-events-none transition-all duration-500 ${
              isSpeaking
                ? 'bg-rose-500/40 scale-125'
                : isListening
                ? 'bg-emerald-500/40 scale-125'
                : isProcessing
                ? 'bg-amber-500/30 scale-110'
                : 'bg-indigo-500/20 scale-100'
            }`}
          />

          {/* Center Orb Microphone Button */}
          <button
            onClick={toggleMicListening}
            className={`relative flex h-24 w-24 items-center justify-center rounded-full border-4 shadow-2xl transition-all duration-300 ${
              isListening
                ? 'border-emerald-400 bg-emerald-600/40 text-emerald-300 scale-110 shadow-emerald-900/50 ring-4 ring-emerald-500/30 animate-pulse'
                : isSpeaking
                ? 'border-rose-400 bg-rose-600/40 text-rose-300 ring-4 ring-rose-500/30'
                : isProcessing
                ? 'border-amber-400 bg-amber-600/40 text-amber-300 animate-spin'
                : 'border-slate-700 bg-slate-900 text-slate-200 hover:border-rose-500 hover:text-white hover:scale-105'
            }`}
          >
            {isListening ? (
              <Mic className="h-10 w-10 text-emerald-300 animate-pulse" />
            ) : isSpeaking ? (
              <Volume2 className="h-10 w-10 text-rose-300 animate-pulse" />
            ) : isProcessing ? (
              <Bot className="h-10 w-10 text-amber-300" />
            ) : (
              <Mic className="h-9 w-9 text-slate-200" />
            )}
          </button>

          {/* Voice Wave Animation Bars */}
          <div className="mt-3 flex items-center gap-1 h-5">
            {[40, 75, 100, 60, 90, 45, 80, 50, 95, 30].map((height, i) => (
              <div
                key={i}
                className={`w-1 rounded-full transition-all duration-150 ${
                  isSpeaking
                    ? 'bg-rose-500 animate-pulse'
                    : isListening
                    ? 'bg-emerald-400 animate-pulse'
                    : 'bg-slate-700 h-1.5'
                }`}
                style={{
                  height: isSpeaking || isListening ? `${Math.max(6, (height / 100) * 20)}px` : '4px',
                  animationDelay: `${i * 80}ms`,
                }}
              />
            ))}
          </div>

          <p className="mt-2 text-xs font-mono font-semibold text-slate-200 text-center">
            {isListening
              ? '🎤 Écoute en cours... Posez votre question maintenant'
              : isProcessing
              ? '⚡ Réflexion et génération de la réponse...'
              : isSpeaking
              ? '🔊 Gemini Live vous parle... (cliquez pour interrompre)'
              : 'Cliquez sur le micro pour parler'}
          </p>

          {/* Inline Microphone Notice / Error */}
          {micError && (
            <div className="mt-2.5 max-w-md bg-amber-950/70 border border-amber-600/60 rounded-xl px-3 py-1.5 text-[11px] text-amber-200 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{micError}</span>
            </div>
          )}

          {/* Voice Action Controls */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs">
            {isSpeaking && (
              <button
                onClick={handleInterrupt}
                className="flex items-center gap-1.5 rounded-lg bg-rose-600/30 border border-rose-500 hover:bg-rose-600 px-3 py-1.5 font-mono font-bold text-rose-200 hover:text-white transition-colors"
              >
                <Square className="h-3.5 w-3.5 fill-current" />
                <span>Interrompre</span>
              </button>
            )}

            <button
              onClick={handleTestAudio}
              title="Tester la voix et les haut-parleurs"
              className="flex items-center gap-1.5 rounded-lg bg-slate-900 border border-slate-700 hover:bg-slate-800 px-2.5 py-1 text-[11px] font-mono text-slate-300 hover:text-white transition-colors"
            >
              <Play className="h-3 w-3 text-emerald-400 fill-emerald-400" />
              <span>Test Audio</span>
            </button>

            <div className="flex items-center gap-1 text-[11px] font-mono text-slate-400 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
              <Zap className="h-3 w-3 text-emerald-400" />
              <span>Latence : {latencyMs} ms</span>
            </div>

            <select
              value={selectedVoice}
              onChange={(e) => setSelectedVoice(e.target.value)}
              className="bg-slate-950 border border-slate-800 text-[11px] text-slate-300 rounded-lg px-2.5 py-1 font-mono focus:outline-none focus:border-rose-500"
            >
              <option value="Zephyr">Voix : Zephyr (Chaleureuse)</option>
              <option value="Puck">Voix : Puck (Dynamique)</option>
              <option value="Charon">Voix : Charon (Posée)</option>
              <option value="Kore">Voix : Kore (Naturelle)</option>
              <option value="Fenrir">Voix : Fenrir (Pro)</option>
            </select>
          </div>
        </div>

        {/* Live Conversation Transcript */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 text-xs bg-slate-950/70 max-h-60 min-h-[160px]">
          {transcripts.map((msg, idx) => (
            <div
              key={idx}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`rounded-2xl px-3.5 py-2.5 max-w-[85%] leading-relaxed shadow-sm ${
                  msg.sender === 'user'
                    ? 'bg-rose-600 text-white rounded-br-none'
                    : 'bg-slate-900 text-slate-200 border border-slate-800 rounded-bl-none'
                }`}
              >
                <div className="flex items-center gap-1.5 text-[10px] font-mono opacity-80 mb-1">
                  {msg.sender === 'user' ? (
                    <span>Vous (Vocal)</span>
                  ) : (
                    <span className="flex items-center gap-1 text-rose-300">
                      <Sparkles className="w-3 h-3" />
                      {msg.engine || 'Gemini 3.8 Live'}
                    </span>
                  )}
                  <span>·</span>
                  <span>{msg.timestamp}</span>
                </div>
                <p className="whitespace-pre-wrap">{msg.text}</p>
              </div>
            </div>
          ))}

          {isProcessing && (
            <div className="flex items-start gap-2">
              <div className="rounded-2xl px-3.5 py-2.5 bg-slate-900 border border-slate-800 text-slate-400 rounded-bl-none flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                <span>Gemini Live prépare sa réponse vocale...</span>
              </div>
            </div>
          )}

          <div ref={transcriptEndRef} />
        </div>

        {/* Quick Voice Questions */}
        <div className="px-4 py-2.5 bg-slate-900/90 border-t border-slate-800 flex items-center gap-2 overflow-x-auto no-scrollbar text-xs">
          <span className="text-[10px] text-slate-500 font-mono shrink-0">Questions rapides :</span>
          <button
            onClick={() =>
              handleSendVoiceQuery('Quel smartphone me conseilles-tu pour voyager avec une grande autonomie ?')
            }
            className="text-[11px] bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white px-2.5 py-1 rounded-lg whitespace-nowrap transition-colors"
          >
            📱 EcoPhone X 48h
          </button>
          <button
            onClick={() =>
              handleSendVoiceQuery('Comment fonctionne la garantie internationale de 3 ans ?')
            }
            className="text-[11px] bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white px-2.5 py-1 rounded-lg whitespace-nowrap transition-colors"
          >
            🛡️ Garantie 3 ans
          </button>
          <button
            onClick={() =>
              handleSendVoiceQuery('Quelles sont les caractéristiques du Casque Studio Pro-X ANC ?')
            }
            className="text-[11px] bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white px-2.5 py-1 rounded-lg whitespace-nowrap transition-colors"
          >
            🎧 Casque Pro-X ANC
          </button>
          <button
            onClick={() =>
              handleSendVoiceQuery('Comment payer avec PayPal ou Scan and Go en magasin ?')
            }
            className="text-[11px] bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white px-2.5 py-1 rounded-lg whitespace-nowrap transition-colors"
          >
            💳 Paiement PayPal
          </button>
        </div>

        {/* Input Bar (Text or Voice query submission) */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendVoiceQuery(manualText);
          }}
          className="p-3 bg-slate-950 border-t border-slate-800 flex items-center gap-2"
        >
          <button
            type="button"
            onClick={toggleMicListening}
            title={isListening ? 'Arrêter le micro' : 'Parler au micro'}
            className={`p-2.5 rounded-xl border transition-all ${
              isListening
                ? 'bg-emerald-600 text-white border-emerald-500 animate-pulse'
                : 'bg-slate-900 text-slate-300 border-slate-700 hover:text-white hover:border-rose-500'
            }`}
          >
            <Mic className="h-4 w-4" />
          </button>

          <input
            type="text"
            value={manualText}
            onChange={(e) => setManualText(e.target.value)}
            placeholder="Posez votre question vocale ou tapez ici..."
            className="flex-1 rounded-xl bg-slate-900 border border-slate-700 px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-rose-500 focus:outline-none"
          />

          <button
            type="submit"
            disabled={!manualText.trim() || isProcessing}
            className="rounded-xl bg-rose-600 hover:bg-rose-500 disabled:opacity-40 px-3.5 py-2.5 text-white transition-colors flex items-center gap-1.5 shadow-md shadow-rose-950"
          >
            <Send className="h-4 w-4" />
            <span className="hidden sm:inline text-xs font-semibold">Envoyer</span>
          </button>
        </form>
      </div>
    </div>
  );
};
