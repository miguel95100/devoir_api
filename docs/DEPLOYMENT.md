# Déploiement — Render & Railway

Cette documentation décrit comment déployer l'application `devoir` sur Render ou Railway, configurer MongoDB Atlas, et définir les variables d'environnement nécessaires.

## Prérequis
- Compte GitHub (dépôt du projet)
- Compte Render (https://render.com) ou Railway (https://railway.app)
- Compte MongoDB Atlas (https://cloud.mongodb.com)

## 1) Variables d'environnement requises
Dans les plateformes Render/Railway, configure les variables suivantes (elles correspondent à `.env.example`):

- `NODE_ENV` — `production`
- `PORT` — `3000` (Render/Railway fournisse automatiquement un port via `PORT`, laisse-le par défaut)
- `MONGO_URI` — chaîne de connexion MongoDB Atlas (voir section MongoDB Atlas)
- `SESSION_SECRET` — secret aléatoire (min 32+ caractères)
- `APP_URL` — URL publique de l'app (ex: `https://my-app.onrender.com`)
- `COOKIE_SECURE` — `true` pour cookies sécurisés (HTTPS)

Optionnel:
- `SENTRY_DSN` — si tu utilises Sentry
- `LOG_LEVEL` — `info` / `warn` / `error`

## 2) Connexion MongoDB Atlas
1. Crée un cluster sur MongoDB Atlas.
2. Dans **Database Access** → **Add New Database User**, crée un utilisateur (rôle `readWrite` ou `atlasAdmin` selon besoin) et copie l'username/password.
3. Dans **Network Access** → **IP Whitelist**, ajoute `0.0.0.0/0` pour tests (RECOMMANDÉ: restreindre aux IPs de ta plateforme en production).
4. Récupère la chaîne de connexion (Connection String) depuis **Connect** → **Connect your application**. Copie la valeur `mongodb+srv://<user>:<password>@<cluster>.mongodb.net/<dbname>?retryWrites=true&w=majority` et colle-la dans `MONGO_URI` sur Render/Railway.

Remarques de sécurité:
- Ne partage jamais les identifiants Atlas.
- Restreins la liste des IP autorisées en production.
- Active l'authentification MFA sur ton compte Atlas.

## 3) Déployer sur Render
1. Connecte ton dépôt GitHub à Render.
2. Crée un nouveau **Web Service**.
   - Branch: `main` (ou autre)
   - Build Command: `npm install && npm run build || true` (il n'y a pas de build step, `npm install` suffit)
   - Start Command: `npm start`
   - Env: `NODE_ENV=production` (ajoute les autres variables dans le panneau Env)
3. Dans **Environment**, ajoute les variables listées ci‑dessus (`MONGO_URI`, `SESSION_SECRET`, `APP_URL`, etc.).
4. Déploie. Render exécute `npm start` et lance ton application.

Particularités Render:
- Render fournit un certificat TLS automatique pour le domaine `.onrender.com`.
- Assure-toi que `APP_URL` correspond au domaine Render (HTTPS).

## 4) Déployer sur Railway
1. Connecte ton repo à Railway.
2. Crée un nouveau project et un service Web.
   - Start Command: `npm start`
   - Env variables: configure `MONGO_URI`, `SESSION_SECRET`, `APP_URL`, `NODE_ENV=production`, etc.
3. Railway propose également un add-on MongoDB intégré (optionnel). Tu peux utiliser leur add-on ou connecter Atlas.

## 5) Sécurité et production
- Active `COOKIE_SECURE=true` pour forcer les cookies sur HTTPS.
- `SESSION_SECRET` doit être long, unique et stocké dans les variables d'environnement de la plateforme.
- Vérifie le paramètre `trust proxy` — l'application active `trust proxy` en production via `src/config/production.js`.
- Limite les origines CORS si tu exposes une API publique.

## 6) Logs et monitoring
- Render / Railway fournissent les logs d'application.
- Considère l'ajout d'un outil de monitoring (Sentry, LogDNA, Datadog).

## 7) Rollback
- Render et Railway gardent les déploiements précédents. En cas d'échec, effectue un rollback depuis le dashboard.

## 8) Vérifications post-déploiement
- Accéder à `https://<your-app>/api-docs` pour vérifier la documentation Swagger.
- Tester endpoints principaux (login/register, /catways, /reservations).

---

Pour toute étape spécifique (certificat custom, domaine, DNS), je peux générer des instructions précises si tu me donnes le fournisseur DNS et le domaine.
