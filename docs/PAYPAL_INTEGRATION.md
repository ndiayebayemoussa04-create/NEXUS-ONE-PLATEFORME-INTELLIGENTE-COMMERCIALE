# INTÉGRATION PAYPAL DIRECT & AGENT IA — NEXUS ONE V4

> **Passerelle de Paiement Direct PayPal REST API v2 & Agent Autonome Anti-Fraude / Règle 007**  
> *Commerce Autonome sans Caisse (Scan & Go) & Smart Payment Buttons*

---

## ⚡ 1. Vue d'Ensemble & Fonctionnalités

L'intégration PayPal au sein de **NEXUS ONE** ne se limite pas à un simple bouton de redirection : elle constitue un **système de paiement direct complet, orchestré par un Agent IA autonome sous gouvernance constitutionnelle**.

### Capacités Clés :
1. **Smart Payment Buttons Officiels :**
   - **Solde PayPal (Direct Wallet) :** Débit instantané en 1 clic.
   - **PayPal Pay in 4x (4 x sans frais) :** Financement échelonné pour le client, règlement immédiat à 100% pour le commerçant.
   - **Cartes Bancaires Débit/Crédit :** Traitées directement via la passerelle sécurisée PayPal.
2. **Paiement In-Store sans Caisse (Scan & Go) :**
   - Le client scanne un produit en rayon avec son smartphone, valide le panier via PayPal en 1 clic, et reçoit son QR Code Pass de sortie sécurisé.
3. **Agent IA "PayPal Guardian & Anti-Fraude" :**
   - **Règle Constitutionnelle 007 :** L'agent vérifie avant toute capture que la marge résiduelle du panier reste supérieure au plancher de 25%.
   - **Règle Constitutionnelle 004 (Vérification Stock Réel) :** L'agent contrôle les capteurs de rayon (Computer Vision / Store Vision) avant de débiter le compte pour prévenir tout litige d'inventaire.
   - **Rapprochement & Audit SHA-256 :** Chaque transaction PayPal est scellée cryptographiquement et inscrite dans le journal d'audit immuable.
   - **Remboursement Autonome :** L'agent peut déclencher un remboursement direct via l'API PayPal en cas de rupture imprévue.

---

## 🛠️ 2. Configuration Rapide des Identifiants PayPal

### Étape 1 : Obtenir vos clés sur le portail Développeur
1. Rendez-vous sur le tableau de bord officiel : [https://developer.paypal.com/dashboard/applications/sandbox](https://developer.paypal.com/dashboard/applications/sandbox)
2. Connectez-vous avec vos identifiants PayPal.
3. Dans la section **Apps & Credentials**, cliquez sur **Create App**.
4. Définissez :
   - **App Name :** `NEXUS-ONE-COMMERCE`
   - **App Type :** `Merchant`
5. Vous obtenez immédiatement :
   - **Client ID :** (ex: `AeA123_SANDBOX_NEXUS_CLIENT_ID...`)
   - **Secret Key :** (ex: `EL987_SECRET_KEY...`)

### Étape 2 : Renseigner les identifiants dans NEXUS ONE
* **Dans l'interface graphique :**
  - Ouvrez l'onglet **« 💳 PayPal Direct & IA »** dans la barre de navigation.
  - Choisissez le mode (**Sandbox** pour vos tests ou **Production** pour de vrais paiements).
  - Collez votre `Client ID` et votre `Secret Key`.
  - Cliquez sur **« Tester Connexion API »** puis sur **« Sauvegarder la Configuration »**.
* **Ou via les variables d'environnement (`.env`) :**
  ```env
  PAYPAL_MODE=sandbox # ou live
  PAYPAL_CLIENT_ID=AeA123_VOTRE_CLIENT_ID
  PAYPAL_CLIENT_SECRET=EL987_VOTRE_SECRET_KEY
  PAYPAL_CURRENCY=EUR
  ```

---

## 🌐 3. Endpoints de l'API Backend (`server.ts`)

L'application expose les routes REST suivantes pour interagir directement avec PayPal :

| Méthode | Route | Rôle |
|---|---|---|
| `GET` | `/api/paypal/config` | Récupère l'état de configuration, mode (Sandbox/Live) et statut de connexion. |
| `POST` | `/api/paypal/configure` | Met à jour les identifiants et bascule entre Sandbox et Live en direct. |
| `POST` | `/api/paypal/test-connection` | Valide la connexion OAuth2 auprès des serveurs PayPal (`/v1/oauth2/token`). |
| `POST` | `/api/paypal/create-order` | Crée l'ordre de paiement avec détection du risque par l'Agent IA. |
| `POST` | `/api/paypal/capture-order` | Effectue la capture directe, décrémente les stocks et génère l'audit SHA-256. |
| `POST` | `/api/paypal/refund` | Remboursement direct initié manuellement ou par l'Agent IA. |
| `GET` | `/api/paypal/transactions` | Historique temps réel des transactions, commissions et revenus nets. |

---

## 🔒 4. Sécurité & Respect de la Constitution NEXUS

```
CLIENT ACHAT (Scan & Go / Panier)
               ↓
    Smart Button PayPal cliqué
               ↓
     NEXUS AI RISK GUARDIAN
   [Contrôle Règle 007 : Marge ≥ 25%]
   [Contrôle Règle 004 : Stock Rayon OK]
               ↓
  Si OK → Capture Directe API PayPal
               ↓
  Émission Empreinte SHA-256 & Pass QR
```

Tout le cycle est transparent, auditable et autonome.
