# Guide de Démonstration — NEXUS ONE V2

> **Pour le Jury AMD × EVOLUS :** Ce document détaille les 3 scénarios majeurs à exécuter en direct pour évaluer la plateforme.

---

## Scénario 1 (Principal) : Shopping Autonome & Recherche Smartphone Voyage

### 1. Entrée Utilisateur
> *« Je voyage beaucoup et je cherche un smartphone fiable avec une bonne autonomie et une garantie solide. »*

### 2. Déroulement du Cycle Autonome
1. **UNDERSTAND :** L'agent analyse l'intention :
   - Usage : Voyage / déplacements fréquents (nécessite robustesse, autonomie $\ge 40$h, double SIM/eSIM).
   - Contrainte : Garantie solide (recherche garantie étendue ou internationale).
2. **RETRIEVE (RAG) :** L'agent interroge la base documentaire :
   - Extrait 1 : *Catalogue Produit* ➔ **EcoPhone X Travel Pro** (Batterie 5000mAh, autonomie 48h certifiée, certification IP68, 449€, marge brute 48%).
   - Extrait 2 : *Warranty Policy* ➔ Clause de garantie internationale 3 ans avec remplacement express à l'étranger sous 48h.
3. **DECIDE :**
   - Sélection du produit idéal : EcoPhone X Travel Pro.
   - Justification factuelle basée sur les preuves documentaires RAG.
   - Vérification de la disponibilité immédiate en stock (24 unités en stock).
4. **GOVERN (Trust Gate) :**
   - Proposition d'une offre de bienvenue (-10% avec marge restante de 42.8% $\ge 20\%$).
   - Demande de consentement explicite du client avant envoi des informations de commande.
5. **ACT (Evolus Workflow WF-01) :**
   - Réservation de l'unité dans l'inventaire ERP.
   - Envoi du récapitulatif par canal choisi (WhatsApp / E-mail).
6. **AUDIT :**
   - Enregistrement immédiat dans le journal avec hash SHA-256 et affichage du panneau *"Why did NEXUS ONE do this?"*.

---

## Scénario 2 : Product Intake → Promotion Flash Rentable

### 1. Entrée
Intake d'un nouveau lot de 190 supports ergonomiques aluminium en surstock.

### 2. Déroulement
- **Product Agent :** Normalisation, génération du titre SEO et calcul de marge brute.
- **RAG Check :** Vérification du prix plancher et des règles de marge.
- **Promotion Agent :** Proposition d'une remise flash de 35% pour accélérer l'écoulement.
- **Trust Gate :** La remise de 35% dépasse le plafond autonome de 30% ➔ suspension automatique de l'action.
- **Human Approval (HITL) :** Le directeur commercial visualise l'impact financier (+6 173€ de trésorerie débloquée, marge unitaire 50.7%) et clique sur **"Approuver"**.
- **Evolus Workflow (WF-02) :** Déploiement instantané sur le storefront et envoi de la campagne ciblée.
- **Audit :** Journalisation de l'override humain certifié.

---

## Scénario 3 : Rétention Client Proactive & Prévention du Churn

### 1. Déclenchement
Calcul RFM en continu repérant le client VIP Alexandre Moreau (3 150€ d'achats passés, aucune commande depuis 74 jours, score d'attrition = 81%).

### 2. Déroulement
- **Customer Agent :** Analyse des préférences (catégorie Informatique/Accessoires, canal préféré WhatsApp).
- **RAG Check :** Charte relation client et règles de fidélité.
- **Trust Gate :** Vérification du consentement opt-in RGPD.
- **Evolus Workflow (WF-03) :** Génération d'un coupon nominatif de 15€ sans minimum d'achat expédié sur WhatsApp Business.
- **Audit :** Empreinte SHA-256 scellée.

---

## Real Mode vs Demo Mode

| Fonctionnalité | Demo Mode (`DEMO_MODE=true`) | Real Mode (`DEMO_MODE=false`) |
|---|---|---|
| **Exécution LLM** | Inférence locale déterministe ou fallback Cloud, badge `DEMO / SIMULATION` | Connexion réelle au serveur vLLM AMD ROCm sur port 8000 |
| **Workflows** | Simulation DAG étape par étape avec calcul des vrais hash SHA-256 | Appels d'API réels vers les endpoints d'exécution Evolus |
| **Erreurs** | Scénarios guidés sans blocage pour la présentation | Les erreurs réseau et d'accès sont exposées en clair |
| **Statut AMD** | Respect strict des 3 états (affiche `AMD RUNTIME NOT CONFIGURED` si aucun GPU) | `AMD GPU VERIFIED` dès validation par le health-check `/v1/models` |
