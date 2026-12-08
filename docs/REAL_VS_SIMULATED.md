# MATRICE OFFICIELLE : REAL MODE VS DEMO MODE (NEXUS ONE V4)

Afin de garantir une transparence totale vis-à-vis du jury du Hackathon AMD × EVOLUS, NEXUS ONE sépare rigoureusement les fonctions exécutées en direct des fonctions simulées.

---

## Tableau de Correspondance Opérationnelle

| Composant | Comportement en DEMO MODE (`DEMO_MODE=true`) | Comportement en REAL MODE (`DEMO_MODE=false`) | Indicateur Visuel UI |
|---|---|---|---|
| **AMD GPU Inference** | Moteur déterministe local sans dépendance externe | Appels HTTP réels vers serveur vLLM joignable (`Llama-3.3-70B-Instruct`) | Badge strict à 3 états : `AMD GPU VERIFIED`, `AMD ENDPOINT CONFIGURED`, `AMD RUNTIME NOT CONFIGURED` |
| **Evolus Workflow Engine** | Simulation locale des retours DAG avec calcul SHA-256 réel | Déclenchement réel via l'API Evolus (`EVOLUS_API_KEY`, `EVOLUS_WORKSPACE_ID`) | `DEMO ACTION` vs `EVOLUS EXECUTED` |
| **Video Intelligence** | Simulation d'extraction audio, OCR et vision sur flux modèles | Ingestion pipeline FFmpeg + Whisper / OCR + modèle Vision open-weights | `VISION MODE: DEMO` vs `VISION MODE: REAL` |
| **Transcription Audio** | Segments horodatés calibrés fidèlement | Inférence audio temps réel | `TRANSCRIPTION SIMULATED` vs `REAL TRANSCRIPTION` |
| **Digital Twin Simulation** | Modélisation multi-scénarios A, B, C, D (élasticités prix calculées) | Même calcul appuyé sur l'historique ERP réel | Badge `SIMULATION` (jamais `REAL FORECAST`) |
| **Audit & Scellement** | Calcul cryptographique réel d'empreinte SHA-256 | Calcul cryptographique réel d'empreinte SHA-256 | Empreinte hexadécimale immuable de 64 caractères |
| **Constitution Trust** | Vérification déterministe réelle des Règles 001 à 010 | Vérification déterministe réelle des Règles 001 à 010 | Statut `ACTIVE_ENFORCED` |

---

> **Règle d'or absolue respectée :**  
> Aucune fausse affirmation n'est tolérée dans l'interface. En l'absence de GPU AMD physique ou de clé Evolus configurée, le système l'affiche explicitement.
