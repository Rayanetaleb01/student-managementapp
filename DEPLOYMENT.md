# 🚀 Guide De Déploiement Sur Vercel

Ce guide vous montre comment déployer l'application de gestion d'étudiants sur Vercel avec une base de données PostgreSQL.

## 🎯 Prérequis

1. ✅ Compte GitHub (gratuit sur https://github.com)
2. ✅ Compte Vercel (gratuit sur https://vercel.com)
3. ✅ Code poussé sur GitHub
4. ✅ Service PostgreSQL cloud (recommandé : Supabase)

## 📦 Étape 1 : Préparation du code

### 1.1 Initialiser Git (si pas déjà fait)

```bash
git init
git add .
git commit -m "Initial commit"
```

### 1.2 Créer un dépôt GitHub

1. Allez sur https://github.com/new
2. Nommez le dépôt `student-management`
3. Cliquez sur "Create repository"
4. Suivez les instructions pour pousser votre code

```bash
git branch -M main
git remote add origin https://github.com/VOTRE_USERNAME/student-management.git
git push -u origin main
```

## 🗄️ Étape 2 : Configurer PostgreSQL Cloud

### Option A : **Supabase** (Recommandé - Gratuit)

1. Allez sur https://supabase.com
2. Cliquez sur "Start your project"
3. Connectez-vous avec GitHub
4. Créez une nouvelle organisation
5. Créez un nouveau projet :
   - **Name** : student-management
   - **Password** : Notez-le (vous en aurez besoin)
   - **Region** : Choisissez le plus proche de vous
6. Une fois créé, allez dans "Settings" → "Database"
7. Copiez la **Connection string** (type "Nodejs")
8. Remplacez la variable `[YOUR-PASSWORD]` par le mot de passe que vous avez défini

### Option B : **Railway** (Alternative)

1. Allez sur https://railway.app
2. Créez un compte
3. Créez un nouveau projet
4. Ajoutez PostgreSQL
5. Copiez la connection string depuis "Connect"

### Option C : **Render** (Alternative)

1. Allez sur https://render.com
2. Créez un compte
3. Créez une "PostgreSQL Database"
4. Attendez que la base de données soit prête
5. Copiez la "Internal Database URL"

## 🚀 Étape 3 : Déployer sur Vercel

### 3.1 Connecter GitHub à Vercel

1. Allez sur https://vercel.com/new
2. Cliquez sur "Continue with GitHub"
3. Autorisez Vercel à accéder à GitHub
4. Sélectionnez votre dépôt `student-management`
5. Cliquez sur "Import"

### 3.2 Configurer les variables d'environnement

Avant de déployer, configurez les variables :

1. Dans la section "Environment Variables", ajoutez :

| Variable | Valeur |
|----------|--------|
| `DATABASE_URL` | Votre URL PostgreSQL cloud |
| `JWT_SECRET` | Une clé aléatoire sécurisée |
| `NEXT_PUBLIC_API_URL` | `https://your-domain.vercel.app` |

**Générer une clé JWT sécurisée :**
```powershell
# Windows (PowerShell)
[Convert]::ToBase64String([System.Security.Cryptography.RNGCryptoServiceProvider]::new().GetBytes(32))
```

```bash
# Mac/Linux
openssl rand -base64 32
```

### 3.3 Déployer

1. Laissez tous les paramètres de build par défaut
2. Cliquez sur "Deploy"
3. Vercel commencera le déploiement (environ 2-3 minutes)
4. Une fois terminé, votre app sera disponible à `https://your-project.vercel.app`

## 🗄️ Étape 4 : Initialiser la base de données

Après le succès du déploiement, vous devez créer les tables :

### Option A : Utiliser VS Code Terminal

1. Ouvrez le terminal VS Code
2. Exécutez :
```bash
DATABASE_URL="votre_url_postgresql_cloud" npm run prisma:migrate
```

### Option B : Utiliser Vercel CLI

```bash
# Installer Vercel CLI
npm install -g vercel

# Connectez-vous
vercel login

# Allez dans le répertoire du projet
cd "c:\Users\Rayane\OneDrive\Desktop\stydent manage"

# Liez le projet
vercel link

# Exécutez les migrations
vercel env pull
npm run prisma:migrate -- --skip-generate
```

### Option C : Prisma Studio

```bash
DATABASE_URL="votre_url_cloud" npm run prisma:studio
```

## ✅ Étape 5 : Vérifier le déploiement

1. Ouvrez votre domaine Vercel
2. Vous devriez voir une redirection automatique vers `/login`
3. Cliquez sur "S'inscrire" pour créer un compte
4. Testez la création et la modification d'un étudiant

## 🔄 Déploiements futurs (automatiques)

À partir de maintenant, chaque fois que vous pushez du code sur GitHub :

```bash
git add .
git commit -m "Description des changements"
git push
```

Vercel détectera automatiquement les changements et redéploiera l'application en quelques secondes!

## 🛠️ Résolution des problèmes

### ❌ Erreur : "DATABASE_URL is invalid"

**Solution :**
- Vérifiez que la DATABASE_URL est correctement copié
- Assurez-vous que PostgreSQL est accessible depuis Internet
- Vérifiez les paramètres de pare-feu

### ❌ Erreur : "Migration failed"

**Solution :**
```bash
# Réinitialiser les migrations
npx prisma migrate reset --force

# Ou réexécuter
npm run prisma:migrate
```

### ❌ Erreur : "Cannot connect to database"

**Solution :**
- Vérifiez que la base de données cloud est en cours d'exécution
- Attendez quelques minutes après la création
- Testez la connection localement d'abord

### ❌ Le site montre un écran blanc

**Solution :**
1. Ouvrez les outils de développement (F12)
2. Allez dans l'onglet "Console"
3. Cherchez les erreurs en rouge
4. Vérifiez que `NEXT_PUBLIC_API_URL` est correct

## 📊 Monitoring Et Logs

### Voir les logs de déploiement

1. Allez sur https://vercel.com/dashboard
2. Sélectionnez votre projet
3. Cliquez sur "Deployments"
4. Sélectionnez un déploiement
5. Cliquez sur "Logs"

### Voir les erreurs en temps réel

```bash
vercel logs
```

## 🔐 Sécurité

**Important :**
- ✅ Changez `JWT_SECRET` pour chaque environnement
- ✅ Ne committez jamais `.env.local` sur GitHub
- ✅ Utilisez HTTPS (Vercel le fait automatiquement)
- ✅ Gardez les variables sensibles dans Vercel seulement

## 💾 Sauvegarder vos données

Pour sauvegarder les données de votre base de données :

```bash
# Exporter les données
pg_dump "postgresql://user:password@host:5432/database" > backup.sql

# Importer les données
psql "postgresql://user:password@host:5432/database" < backup.sql
```

## 📞 Besoin d'aide?

- Documentation Vercel : https://vercel.com/docs
- Support Supabase : https://supabase.com/docs
- Stack Overflow : https://stackoverflow.com

## 🎉 Félicitations!

Votre application est maintenant en ligne! 🚀

**URL de votre app :** `https://your-project.vercel.app`

Partagez-la avec vos amis et collègues!

---

**Prochaines étapes :**
1. ✅ Personnaliser le domaine (custom domain sur Vercel)
2. ✅ Ajouter plus de fonctionnalités
3. ✅ Configurer un CI/CD
4. ✅ Ajouter des tests

Bonne chance! 🚀
