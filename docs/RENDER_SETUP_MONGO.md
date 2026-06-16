# 🔧 CONFIGURER MONGO_URI SUR RENDER

## Le Problème

L'erreur `Cannot init client. Please provide correct options` signifie que **MONGO_URI n'est pas définie** sur Render.

---

## ✅ Solution : Ajouter Variables d'Environnement

### Étape 1 : Aller au Dashboard Render

1. Connexion sur **https://render.com/dashboard**
2. Clique sur ton **Web Service** (devoir)
3. Onglet **Environment** (ou **Settings** → **Environment**)

### Étape 2 : Ajouter les Variables

Clique sur **"Add Environment Variable"** et ajoute :

```
KEY                  VALUE
─────────────────────────────────────────
MONGO_URI            mongodb+srv://user:pass@cluster.mongodb.net/devoir?retryWrites=true&w=majority
SESSION_SECRET       your-long-random-secret-key-here-min-32-chars
NODE_ENV             production
```

### Étape 3 : Récupérer ta MONGO_URI MongoDB Atlas

Si tu n'as pas encore créé ton cluster :

1. Connexion sur **https://www.mongodb.com/cloud/atlas**
2. Créer un **Cluster** (Free tier OK)
3. Clique sur **Connect** → **Drivers** → Copier la string
4. Remplace `<username>` et `<password>` par tes credentials
5. Remplace `<dbname>` par `devoir`

**Exemple complet :**
```
mongodb+srv://marti:mySecurePass123@cluster0.abc123.mongodb.net/devoir?retryWrites=true&w=majority
```

### Étape 4 : Générer SESSION_SECRET

Dans PowerShell, génère une clé sécurisée :
```powershell
$random = -join ((0..31) | ForEach-Object { [char](Get-Random -Min 65 -Max 123) })
Write-Host $random
```

Ou copie une clé d'au moins 32 caractères :
```
super_secret_key_at_least_32_characters_long_for_security_123456789
```

---

## 📋 Variables Complètes (Copier-Coller)

```
MONGO_URI=mongodb+srv://user:password@cluster0.abc123.mongodb.net/devoir?retryWrites=true&w=majority
SESSION_SECRET=your-long-random-secret-key-here-min-32-chars
NODE_ENV=production
PORT=3000
```

---

## 🚀 Après Ajout des Variables

1. Clique **"Save"**
2. Render **redéploie automatiquement**
3. Vérifie les **logs** (Logs onglet)
4. Attends ~2-3 min pour le déploiement

---

## ✅ Vérifier que Ça Marche

Une fois déployé, visite ton URL Render :
- Homepage : `https://your-app.onrender.com/`
- Swagger API : `https://your-app.onrender.com/api-docs`

**Si tu vois la page d'accueil, c'est bon !** ✅

---

## 🔒 Sécurité : Notes Importantes

- ⚠️ **Ne partage JAMAIS ta MONGO_URI en public** (contient mot de passe)
- ✅ Sur Render, les env vars sont **chiffrées**
- ✅ Session Secret doit être **long et aléatoire**
- ✅ Rends IP whitelist **restrictive** dans MongoDB Atlas

---

## 🐛 Troubleshooting

**Si toujours erreur :**

```
Error: Cannot init client
```

Vérification :
1. ✅ MONGO_URI configurée dans Render Dashboard
2. ✅ MongoDB Atlas cluster **UP** et accessible
3. ✅ Credentials **correctes** (user:password)
4. ✅ Network Access → **IP whitelist** (ou 0.0.0.0/0 temporaire)
5. ✅ Render **redéployé** après changement env

**Force redeploy :**
1. Render Dashboard → Web Service
2. Clique **"Manual Deploy"**
3. Sélectionne la branche **main**
4. Clique **"Deploy"**

---

**Une fois MONGO_URI configurée, ton app doit fonctionner ! 🎉**
