import React, { useState } from 'react';
import { useNexus } from '../../context/NexusContext';
import { RagDocument } from '../../types/nexus';
import {
  BookOpen,
  Search,
  FileText,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  Sparkles,
  Layers,
  Database,
  ArrowRight,
} from 'lucide-react';

export const RagKnowledgeTab: React.FC = () => {
  const { ragDocs } = useNexus();

  const [searchQuery, setSearchQuery] = useState('panne au déballage moins de 14 jours');
  const [selectedDocId, setSelectedDocId] = useState<string>('rag-01');
  const [isQuerying, setIsQuerying] = useState(false);
  const [retrievedResults, setRetrievedResults] = useState<{
    docTitle: string;
    chunkText: string;
    similarityScore: number;
    citation: string;
  }[]>([
    {
      docTitle: 'Politique de Retour & Remboursement (E-Commerce & Magasin)',
      chunkText:
        'Panne au déballage / défectueux (<14 jours) : Échange immédiat neuf ou avoir majoré de 10% pris en charge par NEXUS ONE sans frais de port retour.',
      similarityScore: 0.94,
      citation: 'DOC-RAG-01 §2.4 (Garanties & Litiges)',
    },
    {
      docTitle: 'Gouvernance des Prix, Remises et Protection des Marges',
      chunkText:
        'Plafond d\'autonomie des remises : Maximum 30% de remise en décision autonome. Au-delà, blocage et suspension pour Human Approval.',
      similarityScore: 0.78,
      citation: 'DOC-RAG-02 §1.1 (Trust Gates & Finance)',
    },
  ]);

  const selectedDoc = ragDocs.find((d) => d.id === selectedDocId) || ragDocs[0];

  const handleTestSemanticSearch = () => {
    setIsQuerying(true);
    setTimeout(() => {
      // Dynamic semantic-like match
      const q = searchQuery.toLowerCase();
      const results: {
        docTitle: string;
        chunkText: string;
        similarityScore: number;
        citation: string;
      }[] = [];

      ragDocs.forEach((doc) => {
        doc.chunks.forEach((chunk) => {
          let score = 0.55;
          const matchCount = chunk.keywords.filter((kw) => q.includes(kw.toLowerCase())).length;
          if (matchCount > 0) score += matchCount * 0.18;
          if (chunk.text.toLowerCase().includes(q)) score += 0.25;
          score = Math.min(Number(score.toFixed(2)), 0.98);

          if (score > 0.6) {
            results.push({
              docTitle: doc.title,
              chunkText: chunk.text,
              similarityScore: score,
              citation: `REF-${doc.id.toUpperCase()} (Chunk #${chunk.id})`,
            });
          }
        });
      });

      setRetrievedResults(results.sort((a, b) => b.similarityScore - a.similarityScore));
      setIsQuerying(false);
    }, 400);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-white">RAG · Base de Connaissances Vectorielle</h2>
            <span className="text-[11px] font-mono text-indigo-400 bg-indigo-950/40 px-2 py-0.5 rounded border border-indigo-800/40">
              Pilier 9
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Ancrage documentaire strict : garantit que toutes les décisions des agents reposent sur les règles et politiques officielles.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
          <Database className="h-4 w-4 text-indigo-400" />
          <span>4 Documents Indexés · Embeddings Hybrides</span>
        </div>
      </div>

      {/* Semantic Search Tester Bar */}
      <div className="rounded-xl border border-indigo-900/40 bg-slate-900/70 p-4 space-y-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-indigo-300 flex items-center gap-2">
          <Sparkles className="h-3.5 w-3.5" />
          Testeur de Récupération Sémantique (Vector Search Simulator)
        </span>

        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tapez une question ou un terme de recherche légale..."
              className="w-full rounded-lg bg-slate-950 border border-slate-700 pl-9 pr-3 py-2 text-xs text-white focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <button
            onClick={handleTestSemanticSearch}
            disabled={isQuerying}
            className="flex items-center gap-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 px-4 py-2 text-xs font-semibold text-white shadow transition-colors"
          >
            <span>{isQuerying ? 'Recherche...' : 'Interroger le RAG'}</span>
          </button>
        </div>

        {/* Results of query */}
        <div className="space-y-2 pt-2">
          <span className="text-[10px] font-mono uppercase text-slate-400 block">
            Chunks RAG extraits et injectés dans le contexte du LLM :
          </span>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {retrievedResults.map((res, i) => (
              <div
                key={i}
                className="rounded-lg border border-slate-800 bg-slate-950 p-3 space-y-1.5 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-200 line-clamp-1">{res.docTitle}</span>
                  <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-900">
                    Score: {Math.round(res.similarityScore * 100)}%
                  </span>
                </div>
                <p className="text-slate-300 leading-relaxed italic text-[11px]">
                  "{res.chunkText}"
                </p>
                <div className="text-[10px] font-mono text-indigo-400 pt-1 border-t border-slate-850">
                  Citation: {res.citation}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Document Library Viewer */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Document List */}
        <div className="space-y-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">
            Dossiers Documentaires Officiels
          </span>

          {ragDocs.map((doc) => {
            const isSelected = selectedDoc.id === doc.id;
            return (
              <div
                key={doc.id}
                onClick={() => setSelectedDocId(doc.id)}
                className={`p-3 rounded-lg border cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-slate-800 border-indigo-500 shadow-md'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-mono text-indigo-400 bg-indigo-950/60 px-1.5 py-0.2 rounded border border-indigo-900/40">
                    {doc.category.toUpperCase()}
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">
                    Mis à jour: {doc.lastUpdated}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-white leading-snug">{doc.title}</h4>
              </div>
            );
          })}
        </div>

        {/* Selected Document Full Text */}
        <div className="lg:col-span-2 rounded-xl border border-slate-800 bg-slate-900/60 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <span className="text-[10px] font-mono text-slate-400">ID: {selectedDoc.id}</span>
              <h3 className="text-sm font-bold text-white">{selectedDoc.title}</h3>
            </div>
            <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
              <ShieldCheck className="h-4 w-4" />
              Certifié Conforme
            </span>
          </div>

          <div className="rounded-lg bg-slate-950 p-4 border border-slate-800 text-xs text-slate-300 leading-relaxed font-mono whitespace-pre-line">
            {selectedDoc.content}
          </div>

          {/* Chunks inspector */}
          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase text-slate-400 block">
              Vector Chunks & Mots-Clés Indexés
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {selectedDoc.chunks.map((chk) => (
                <div
                  key={chk.id}
                  className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs space-y-1.5"
                >
                  <div className="text-[10px] font-mono text-slate-400">ID: {chk.id}</div>
                  <p className="text-slate-300 text-[11px] leading-relaxed">{chk.text}</p>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {chk.keywords.map((kw, i) => (
                      <span
                        key={i}
                        className="text-[9px] bg-slate-900 text-slate-400 px-1.5 py-0.5 rounded border border-slate-800"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
