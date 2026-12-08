# NEXUS ONE V4 — THE AUTONOMOUS COMMERCE OPERATING SYSTEM

> **“Give AI the objective. NEXUS ONE plans, reasons, governs, executes and learns.”**  
> *Hackathon AMD × EVOLUS — Édition V4 (Video Intelligence & Mission Engine)*  

---

## ⚡ 1. Positionnement & Vision

**NEXUS ONE n’est PAS un chatbot.**  
NEXUS ONE reçoit une mission commerciale de haut niveau, délibère avec 10 agents IA spécialisés, ingère des flux de données multimodaux (texte, documents, audio et **flux vidéo en direct**), simule les profits avec un jumeau numérique, applique les 10 règles inaliénables de la Constitution NEXUS, et orchestre des actions concrètes via le **Evolus Workflow Engine** scellées par empreinte cryptographique SHA-256.

```
OBJECTIVE / MISSION
        ↓
GOAL & CONSTRAINTS EXTRACTION
        ↓
MULTIMODAL PERCEPTION (Text, Documents, Live Video & Audio)
        ↓
10-AGENT COLLABORATIVE DEBATE (Strategy, Sales, Pricing, Finance, Customer, Vision...)
        ↓
COMMERCE DIGITAL TWIN (Comparative Scenarios A, B, C, D)
        ↓
NEXUS CONSTITUTION TRUST GATE (Rules 001 - 010)
        ↓
HUMAN-IN-THE-LOOP APPROVAL (if risk > threshold)
        ↓
AUTONOMOUS EVOLUS EXECUTION (Restock, Catalog, CRM, WhatsApp)
        ↓
MEASUREMENT & CONTINUOUS LEARNING LOOP
```

---

## 🏆 2. Alignement avec les 4 Critères du Jury

### A. Application of Technology
- **AMD AI Core & ROCm 6.2 :** Pipeline d'inférence open-weight (`Llama-3.3-70B-Instruct`) sur vLLM avec distinction stricte des 3 états réels (`AMD GPU VERIFIED`, `AMD ENDPOINT CONFIGURED`, `AMD RUNTIME NOT CONFIGURED`).
- **Video Intelligence Engine :** Ingestion MP4/MOV/WEBM, extraction audio, transcription horodatée, OCR in-video de labels et prix, frame sampling et intégration au RAG.
- **Evolus DAG Engine :** Déclenchement de workflows opérationnels (réassortiment de rayon, enrichissement catalogue, rétention client).
- **Gemini 3.8 Live API :** Interaction vocale bidirectionnelle ultra basse latence via WebSocket (`/live`).

### B. Presentation & UX
- Interface Enterprise Dark futuriste et intuitive, navigable au clavier et accessible (WCAG 7.2:1).
- Studio **Video Intelligence** interactif avec timeline cliquable (00:00 - 03:00) et barre d'interrogation *"Ask This Video"*.
- Modal explicatif *"Why did NEXUS ONE do this?"* justifiant chaque action sans fuite de pensée privée.

### C. Business Value & Profit Intelligence
- **Protection constitutionnelle des marges :** Plancher inviolable à 25% (Règle 007).
- **Commerce Digital Twin :** Comparaison de 4 scénarios d'élasticité-prix avant le moindre euro dépensé.
- **Résolution proactive des ruptures en rayon :** Détection automatique d'étagère vide par vision et réassortiment immédiat.

### D. Originality
- Dépasser le paradigme du *"chatbot bavard"* : le commerçant confie un objectif commercial de haut niveau et l'IA opère sous gouvernance déterministe.

---

## 🚀 3. Lancement Rapide & Commandes

### Mode Développement Local
```bash
# Installation
npm install

# Démarrage du serveur et de l'interface (Port 3000)
npm run dev

# Exécution de la suite de 15 tests automatisés
npm test
```

### Script de Benchmark AMD ROCm
```bash
python3 scripts/bench_amd.py --endpoint http://localhost:8000/v1 --model meta-llama/Llama-3.3-70B-Instruct
```

---

## 📚 4. Documentation Complète

- [Architecture Système](docs/ARCHITECTURE.md)
- [Video Intelligence Engine](docs/VIDEO_INTELLIGENCE.md)
- [Script de Démonstration Vidéo (3 min)](docs/VIDEO_DEMO.md)
- [Mission Engine & Débat Multi-Agents](docs/MISSION_ENGINE.md)
- [Commerce Digital Twin & Simulation](docs/SIMULATION.md)
- [Constitution & Gouvernance](docs/TRUST.md)
- [Matrice Réel vs Simulé](docs/REAL_VS_SIMULATED.md)
- [Guide de Déploiement AMD ROCm](docs/AMD_DEPLOYMENT.md)
- [Intégration Evolus](docs/EVOLUS_INTEGRATION.md)
