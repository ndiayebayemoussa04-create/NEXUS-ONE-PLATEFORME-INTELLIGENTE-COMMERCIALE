# Architecture Technique — NEXUS ONE V2

> **Positionnement :** Autonomous Commerce Intelligence Platform  
> **Tagline :** *“Understand. Decide. Act.”*

---

## 1. Schéma Global d'Architecture

```
                               ┌─────────────────────────────────────────┐
                               │               NEXUS ONE                 │
                               │ Autonomous Commerce Intelligence System │
                               └────────────────────┬────────────────────┘
                                                    │
                                                    ▼
                               ┌─────────────────────────────────────────┐
                               │          AI ORCHESTRATOR                │
                               └────┬───────────────┼───────────────┬────┘
                                    │               │               │
                                    ▼               ▼               ▼
                           ┌────────────────┐┌──────────────┐┌────────────────┐
                           │ PRODUCT AGENT  ││CUSTOMER AGENT││  STORE AGENT   │
                           ├────────────────┤├──────────────┤├────────────────┤
                           │• Auto-Catalog  ││• Retention   ││• Computer      │
                           │• Dynamic Promo ││• RFM Scoring ││  Vision Shelves│
                           │• Merchandising ││• Support RAG ││• Accessibility │
                           └────────┬───────┘└──────┬───────┘└────────┬───────┘
                                    │               │                 │
                                    └───────────────┼─────────────────┘
                                                    ▼
                               ┌─────────────────────────────────────────┐
                               │          RAG KNOWLEDGE LAYER            │
                               │ Catalog · Warranties · SLAs · Policies  │
                               └────────────────────┬────────────────────┘
                                                    │
                                                    ▼
                               ┌─────────────────────────────────────────┐
                               │            DECISION ENGINE              │
                               │    AMD Instinct MI300X · ROCm · vLLM    │
                               └────────────────────┬────────────────────┘
                                                    │
                                                    ▼
                               ┌─────────────────────────────────────────┐
                               │        TRUST & GOVERNANCE LAYER         │
                               │  Margin Guards · PII Mask · SHA Audit   │
                               │   "Why Did NEXUS ONE Do This?" Engine   │
                               └────────────────────┬────────────────────┘
                                                    │
                                                    ▼
                               ┌─────────────────────────────────────────┐
                               │         EVOLUS WORKFLOW ENGINE          │
                               │  WF-01 Shopping · WF-02 Promo           │
                               │  WF-03 Retention · WF-04 Support RMA    │
                               └────┬───────────────┼───────────────┬────┘
                                    │               │               │
                                    ▼               ▼               ▼
                                ┌───────┐       ┌───────┐       ┌───────┐
                                │  CRM  │       │MARKTG │       │SUPPORT│
                                └───────┘       └───────┘       └───────┘
                                                    │
                                                    ▼
                               ┌─────────────────────────────────────────┐
                               │       HUMAN-IN-THE-LOOP APPROVAL        │
                               │   Mandatory if Discount > 30% or > 500€ │
                               └────────────────────┬────────────────────┘
                                                    │
                                                    ▼
                               ┌─────────────────────────────────────────┐
                               │       IMMUTABLE AUDIT LOG (SHA-256)     │
                               └─────────────────────────────────────────┘
```

---

## 2. Décomposition des 5 Agents Autonomes

1. **Shopping Agent :** Comprend l'intention en langage naturel, interroge le RAG, compare les références, justifie ses choix avec sources citées, et orchestre le passage de commande ou d'offre personnalisée.
2. **Product Agent :** Ingestion multimodale (texte, PDF, fiches techniques), normalisation d'attributs, génération de titres SEO, analyse des marges et propositions de bundles merchandising.
3. **Customer Agent :** Analyse comportementale prédictive (RFM, détection churn), recommandation de la *Next Best Action*, soumise au Trust Gate.
4. **Support Agent :** Résolution autonome de réclamations de garanties et retours, ancrée sur les règles officielles avec citations exactes de clauses.
5. **Store Agent :** Traitement des flux de caméras optiques en magasin : détection des rayons vides, anomalies merchandising, files d'attente et évaluation du **Score d'Accessibilité** de l'espace de vente.

---

## 3. Le Moteur "Why Did NEXUS ONE Do This?"

Pour garantir une gouvernance d'entreprise irréprochable sans exposer de chaînes de pensée privées, chaque action validée génère une fiche de justification opérationnelle en 7 points :

1. **Demande ou Événement Déclencheur**
2. **Données RAG Récupérées & Preuves**
3. **Raisonnement Métier Résumé**
4. **Règle de Gouvernance Appliquée**
5. **Niveau de Confiance ($\%$)**
6. **Statut d'Approbation (Autonome vs Superviseur)**
7. **Action Exécutée & Empreinte SHA-256**
