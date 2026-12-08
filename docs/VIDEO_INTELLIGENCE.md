# NEXUS ONE V4 — VIDEO INTELLIGENCE ENGINE

## 1. Vision et Positionnement
NEXUS ONE V4 introduit le **Video Intelligence Engine**, étendant les capacités du système d'exploitation commercial autonome à la perception visuelle et sonore multimodale :

```
VIDEO
  ↓
METADATA EXTRACTION (Format, FPS, Codec, Durée)
  ↓
AUDIO EXTRACTION & TRANSCRIPTION HORODATÉE
  ↓
OCR IN-VIDEO (Détection prix, étiquettes, SKU, garanties)
  ↓
FRAME SAMPLING & VISION ANALYSIS (Objets, scènes, anomalies)
  ↓
STRUCTURED EVIDENCE & CITATIONS HORODATÉES
  ↓
VIDEO RAG INDEXER
  ↓
AI AGENTS DEBATE & REASONING
  ↓
TRUST LAYER & CONSTITUTION RULES (008, 009, 010)
  ↓
EVOLUS WORKFLOW DISPATCH
  ↓
CRYPTOGRAPHIC SHA-256 AUDIT
```

---

## 2. Les 3 Scénarios d'Application Opérationnelle

### Scénario 1 : Vidéo Produit & Enrichissement Catalogue
- **Fichier :** `EcoPhone_X_demo.mp4`
- **Détection Audio :** Mention de l'autonomie 48h (00:18) et de la garantie mondiale 3 ans (01:42).
- **Détection OCR :** `3-YEAR WORLDWIDE WARRANTY` (01:45) et `PRIX : 449€` (02:18).
- **Action Déclenchée :** Mise à jour automatique des fiches ERP/catalogue via le workflow `WF-CATALOG-ENRICHMENT`.

### Scénario 2 : Vidéo Surveillance Magasin & Réassort Rayon
- **Fichier :** `Store_Aisle_Camera_04.mp4`
- **Détection Vision :** Rupture de rayon constatée sur le présentoir central EcoPhone X (Frame 01:15, 0 unités en linéaire).
- **Contrôle Stock :** Rapprochement ERP confirmant 24 unités disponibles en réserve centrale.
- **Action Déclenchée :** Ordre de réassortiment immédiat généré et dispatché via Evolus (`WF-STORE-RESTOCK`).

### Scénario 3 : Campagne Marketing & Validation des Engagements
- **Fichier :** `Campaign_Teaser_AudioVisual.mp4`
- **Contrôle Constitution :** Vérification de la véracité des arguments publicitaires par rapport aux fiches techniques certifiées.

---

## 3. Endpoints de l'API Video Intelligence

| Méthode | Endpoint | Description |
|---|---|---|
| `GET` | `/api/video` | Liste des flux vidéo ingérés et métadonnées |
| `GET` | `/api/video/:id` | Détails d'un actif vidéo |
| `POST` | `/api/video/upload` | Ingestion d'un flux vidéo (MP4, MOV, WEBM) |
| `POST` | `/api/video/transcribe` | Transcription audio horodatée avec indices de confiance |
| `POST` | `/api/video/ocr` | Extraction de texte incrusté avec boîtes englobantes |
| `POST` | `/api/video/analyze` | Analyse visuelle des frames échantillonnées |
| `POST` | `/api/video/query` | Interrogation sémantique (*"Ask This Video"*) avec preuve horodatée |
| `POST` | `/api/video/rag` | Indexation vectorielle multimodale des segments |
| `POST` | `/api/video/workflow` | Déclenchement d'un workflow Evolus scellé SHA-256 |
| `GET` | `/api/video/:id/timeline` | Ligne de temps interactive des événements (00:00 - 03:00) |
| `GET` | `/api/video/:id/evidence` | Registre des preuves certifiées |
