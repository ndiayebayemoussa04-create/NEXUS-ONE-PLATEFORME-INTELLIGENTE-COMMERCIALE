# Spécification des Workflows Evolus pour NEXUS ONE

Le **Evolus Workflow Engine** est le composant d'exécution déterministe qui prend les décisions des agents IA, applique les règles de Trust & Governance, et déclenche les actions métier.

---

## 1. Structure d'un Workflow Evolus

Chaque workflow suit un graphe orienté acyclique (DAG) composé des étapes suivantes :
1. **Trigger** : Événement déclencheur (ex: `CART_ABANDONED`, `SHELF_EMPTY_DETECTED`, `VIP_CHURN_RISK`, `PROMO_MARGIN_OPPORTUNITY`).
2. **Context Retrieval (RAG)** : Récupération des politiques, profils et contraintes applicables.
3. **Agent Decision** : Raisonnement du LLM (sur GPU AMD ROCm vLLM) avec sorties typées JSON.
4. **Trust Gate** : Validation de conformité (marge minimale $\ge 20\%$, pas d'injection, pas de remise $> 30\%$ sans humain).
5. **Human Approval Gate (Optionnel / Conditionnel)** : Suspension pour validation humaine si le score de risque $> 0.7$ ou montant $> 500€$.
6. **Business Actions** : Exécution multicanale (Dispatch CRM, Envoi WhatsApp, Mise à jour catalogue, Alerte équipe magasin).
7. **Audit Seal** : Calcul de l'empreinte cryptographique SHA-256 de la décision et enregistrement immuable.

---

## 2. Workflows Principaux Intégrés

### WF-01 : Anti-Churn VIP & Réengagement Personnalisé
- **Trigger :** Client Segment Gold/Platinum sans commande depuis $> 60$ jours avec baisse de visites.
- **RAG :** Historique d'achats, catégories favorites, politique de fidélité.
- **Décision Agent :** Offre sur-mesure (ex: remise 15% sur sa catégorie de prédilection).
- **Action :** Message WhatsApp personnalisé + Coupon ERP unique valable 7 jours.

### WF-02 : Réassort Immédiat par Computer Vision
- **Trigger :** Caméra rayon détecte SKU "Casque Noise Cancelling Pro" à 0 unité visible $> 5$ min.
- **RAG :** Stock réserve ERP, priorité d'étalage.
- **Décision Agent :** Alerte réassort urgent envoyé au terminal employé en réserve.
- **Action :** Notification push Store Associate + notification écran réserve.

### WF-03 : Promotion Dynamique Anti-Surstock
- **Trigger :** Stock $> 150$ unités sur SKU à rotation lente avec fin de saison proche.
- **RAG :** Matrice de marges et prix plancher.
- **Décision Agent :** Proposition bundle promotionnel -20% avec produit vedette.
- **Trust Gate :** Vérification marge brute combinée $\ge 24\%$.
- **Action :** Publication bannière promo sur le Storefront + campagne e-mail ciblée.
