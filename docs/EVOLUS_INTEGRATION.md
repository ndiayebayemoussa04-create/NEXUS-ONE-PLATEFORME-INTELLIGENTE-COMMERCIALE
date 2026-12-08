# NEXUS ONE × Evolus Workflow Engine Integration

> **Positionnement :** Intégration déterministe entre l'IA de décision (AMD ROCm) et les moteurs d'exécution d'entreprise Evolus.

---

## 1. Vue d'Ensemble des Building Blocks Evolus

NEXUS ONE tire parti de la suite d'automatisation d'Evolus pour transformer les décisions des agents en actions opérationnelles sécurisées :

| Composant Evolus | Rôle dans NEXUS ONE |
|---|---|
| **Evolus Workflow** | Moteur d'exécution DAG orchestrant triggers, conditions et actions métier. |
| **Knowledge Library** | Stockage et indexation vectorielle des politiques de retour, garanties et grilles tarifaires. |
| **AI Tool** | Connecteur direct vers l'inférence locale vLLM sur GPU AMD Instinct MI300X. |
| **Document Extractor** | Normalisation multimodale des fiches produits, factures et photos de rayonnage. |
| **MCP (Model Context Protocol)** | Interface standardisée entre les agents autonomes et l'ERP / CRM de l'entreprise. |
| **Chat Widget** | Composant frontal de support et d'assistance d'achat conversationnelle. |

---

## 2. Les 4 Workflows Principaux Implémentés

### Workflow 1 : Shopping & Order Orchestration (`WF-SHOPPING-01`)
- **Déclencheur :** Intention d'achat validée (ex: client recherchant un smartphone fiable pour voyager).
- **RAG Check :** Vérification de l'autonomie batterie, garantie internationale et disponibilité en stock.
- **Trust Gate :** Validation du consentement client et vérification de marge minimale ($\ge 20\%$).
- **Action :** Réservation d'inventaire, génération du panier assisté, et émission d'un bon d'achat personnalisé.
- **Audit :** Calcul du hash SHA-256 et archivage immuable.

### Workflow 2 : Product Intake → Dynamic Promotion (`WF-PROMO-CLEARANCE`)
- **Déclencheur :** Détection de surstock (&gt; 150 unités) ou nouveau produit brut ingéré.
- **Normalisation :** Génération automatique de fiche technique, SEO et hooks marketing.
- **Trust Gate :** Plafond d'autonomie fixé à 30% de remise. Si remise demandée &gt; 30%, suspension automatique pour validation humaine.
- **Action :** Publication sur le catalogue, push e-mail/SMS et mise à jour de la tarification ERP.

### Workflow 3 : Customer Retention & Anti-Churn (`WF-CHURN-VIP`)
- **Déclencheur :** Score d'attrition $\ge 70\%$ sur un profil VIP (segment RFM 4-5).
- **Analyse RAG :** Historique de commandes, canal préféré (WhatsApp/Email/SMS).
- **Trust Gate :** Contrôle des données personnelles (masquage PII) et éligibilité à l'incitation.
- **Action :** Envoi d'un message hyper-personnalisé avec bon d'achat unique valable 7 jours.

### Workflow 4 : Customer Support RMA & Warranty (`WF-SUPPORT-RMA`)
- **Déclencheur :** Ticket de réclamation client (panne sous 14 jours, avarie de transport).
- **RAG Check :** Extraction de la politique légale de retour (échange à neuf ou avoir majoré 10%).
- **Trust Gate :** Si montant supérieur à 500€, passage obligatoire en Human Approval.
- **Action :** Génération de l'étiquette de retour prépayée et notification de remboursement dans le CRM.

---

## 3. Spécification des Endpoints d'API Evolus

```http
POST /v1/workflows/execute
Authorization: Bearer <EVOLUS_API_KEY>
Content-Type: application/json

{
  "workspace_id": "ws_nexus_one_enterprise",
  "workflow_code": "WF-CHURN-VIP",
  "execution_mode": "SYNC_WITH_TRUST_GATE",
  "payload": {
    "customer_id": "cust-102",
    "risk_score": 0.81,
    "channel": "WhatsApp",
    "incentive_amount": 15.00
  }
}
```

---

## 4. Mode Réel vs Mode Démo

- En **Mode Démo (`DEMO_MODE=true`)** : Les workflows exécutent le pipeline DAG en simulation locale fidèle avec délais réalistes, calcul d'audit SHA-256 et affichage clair de l'indicateur `DEMO / SIMULATION`.
- En **Mode Réel (`DEMO_MODE=false`)** : L'appel HTTP est dirigé vers l'instance Evolus configurée via `EVOLUS_API_ENDPOINT`. Si l'endpoint ne répond pas, l'erreur exacte est exposée sans artifice.
