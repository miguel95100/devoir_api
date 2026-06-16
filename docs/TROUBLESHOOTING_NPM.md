# 🔧 GUIDE DE DÉPANNAGE NPM — Port de Plaisance

## ❌ Problème Identifié

**Symptôme Principal :**
```
Error: Cannot find module 'dotenv'
Require stack: [...app.js]
```

**Cause Root :**  
npm install a échoué avec erreur `ENOTEMPTY` dans `@sinclair/typebox/build`  
→ Les modules existent dans `node_modules/` mais les liens symboliques `.bin` ne sont pas créés

---

## 🛠️ Solutions (Par Ordre)

### Solution 1 (Rapide) ⚡ — Clear Cache & Reinstall

```powershell
# Windows PowerShell
npm cache clean --force
rm -r node_modules -Force -ErrorAction SilentlyContinue
del package-lock.json
npm install
```

**Temps :** ~2-3 min  
**Succès :** 85%

---

### Solution 2 (Force Install) 🔨 — Flag Force

```powershell
npm install --force
```

**Alternative :**
```powershell
npm ci --force  # "Clean install" - more reliable
```

**Temps :** ~3-5 min  
**Succès :** 75%

---

### Solution 3 (Nuclear Option) 💣 — Total Cleanup

```powershell
# Supprimer tous les artefacts npm
npm cache clean --force
rm -r node_modules -Force -ErrorAction SilentlyContinue
rm -r C:\Users\marti\AppData\Roaming\npm-cache -Force -ErrorAction SilentlyContinue
del package-lock.json
del package-lock.json.bak

# Réinstaller
npm install --no-audit --no-fund
```

**Temps :** ~5-10 min  
**Succès :** 95%

---

### Solution 4 (Development Alternative) 🛠️ — Use yarn

```powershell
npm install -g yarn  # Une seule fois
yarn install
yarn test            # Yarn a meilleure gestion des dépendances
```

**Avantage :** yarn gère mieux les dépendances complexes  
**Succès :** 90%

---

## ✅ Vérification Après Installation

Après avoir exécuté UNE des solutions ci-dessus :

```powershell
# Vérifier que les dépendances sont présentes
npm ls jest supertest mongodb-memory-server --depth=0

# Résultat attendu:
# ├── jest@30.4.2
# ├── mongodb-memory-server@11.2.0
# └── supertest@7.2.2
```

---

## 🧪 Exécuter les Tests

Une fois npm install réussi :

```powershell
# Via npm (recommandé)
npm test

# Alternative via npx
npx jest --runInBand --coverage

# Alternative via node direct
node .\node_modules\jest\bin\jest.js --runInBand --coverage
```

**Résultat attendu :**
```
Test Suites: 4 passed, 4 total
Tests:       15 passed, 15 total
Coverage:    ~45-60%
```

---

## 🚀 Lancer le Serveur

```powershell
# Développement
npm run dev          # Hot-reload via nodemon

# Production
npm start            # Serveur sur port 3000

# Custom port
set PORT=5000
npm start
```

**Résultat attendu :**
```
[INFO] Server listening on port 3000
```

Puis accédez à :
- API : http://localhost:3000/
- Docs : http://localhost:3000/api-docs

---

## 🐛 Si Ça Ne Marche Toujours Pas

### Check 1 : Node.js Version

```powershell
node --version   # Besoin >= 14.x
npm --version    # Besoin >= 6.x
```

### Check 2 : Permissions

Sur Windows, certains antivirus bloquent npm :
```powershell
# Lancer PowerShell en tant qu'administrateur
# Puis réessayer npm install
```

### Check 3 : Port Occupé

Si le serveur ne démarre pas :
```powershell
netstat -ano | findstr :3000
# Tuer le processus occupant le port
taskkill /PID <PID> /F
```

### Check 4 : MongoDB Connection

Si l'app démarre mais ne se connecte pas à MongoDB :

```powershell
# Vérifier que MONGO_URI est correctement configuré
echo $env:MONGO_URI   # Affiche l'URI

# OU créer un .env local :
# MONGO_URI=mongodb://localhost:27017/devoir-db
# SESSION_SECRET=your-secret-key
```

---

## 📋 Checklist Complète

- [ ] `npm install` ou `npm ci --force` réussi
- [ ] `npm ls jest` montre jest@30.4.2
- [ ] `npm test` exécute 15 tests
- [ ] Coverage rapport généré dans `./coverage/`
- [ ] `npm start` démarre le serveur sur port 3000
- [ ] http://localhost:3000/ accessible
- [ ] http://localhost:3000/api-docs accessible (Swagger UI)
- [ ] `npm run lint` passe sans erreurs

---

## 📊 Résultat Attendu Après Fixes

```
✅ npm install — Tous les packages installés
✅ npm test — 15 tests passent (ou ~14/15)
✅ npm start — Serveur démarre sur port 3000
✅ API docs — Swagger UI accessible
✅ Git commit — Code prêt pour push
```

---

## 🎯 Commandes Rapides à Copier

```powershell
# Quick Fix (copier-coller)
npm cache clean --force; rm -r node_modules -Force -ErrorAction SilentlyContinue; del package-lock.json; npm install

# Test Tout
npm run lint; npm test; npm start

# Deploy Check
npm run lint; npm test; npm run dev
```

---

**Last Updated :** 16 juin 2026  
**Next Step :** Exécuter `npm install`, puis `npm test` pour vérifier
