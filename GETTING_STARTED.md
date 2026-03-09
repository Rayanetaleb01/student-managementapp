# 🚀 Guide de Démarrage - Application de Gestion d'Étudiants

Bienvenue! Ce guide vous aidera à démarrer avec l'application de gestion d'étudiants.

## 📋 Pré-requis

Avant de commencer, assurez-vous d'avoir :
- **Node.js** >= 16.x (télécharger depuis https://nodejs.org)
- **npm** (inclus avec Node.js)
- **PostgreSQL** >= 12 (télécharger depuis https://www.postgresql.org)

## ⚙️ Étapes D'Installation

### 1️⃣ Installer les dépendances

Ouvrez le terminal/CMD dans le dossier du projet et exécutez :

```bash
npm install
```

**Alternative sous Windows :** Double-cliquez sur `install.bat`

### 2️⃣ Configurer PostgreSQL

#### Installation de PostgreSQL
1. Téléchargez PostgreSQL depuis https://www.postgresql.org/download/
2. Installez-le avec les paramètres par défaut
3. Notez le **mot de passe du superutilisateur**

#### Créer une base de données

Ouvrez `pgAdmin` (installé avec PostgreSQL) ou utilisez le terminal :

```sql
-- Connectez-vous à PostgreSQL
psql -U postgres

-- Créez la base de données
CREATE DATABASE student_management;

-- Vérifiez (optionnel)
\l
```

### 3️⃣ Configurer les variables d'environnement

Éditer (ou créer) le fichier `.env.local` à la racine du projet :

```env
# ⚠️ IMPORTANT : Remplacez par vos vraies données

# Format : postgresql://utilisateur:motdepasse@localhost:5432/nombasedonnees
DATABASE_URL="postgresql://postgres:votre_mot_de_passe@localhost:5432/student_management"

# Clé JWT secrète (générez une chaîne aléatoire sécurisée)
# Exemple : openssl rand -base64 32
JWT_SECRET="votre_clé_secrète_de_minimum_32_caractères_aléatoires"

# URL de l'application (développement)
NEXT_PUBLIC_API_URL="http://localhost:3000"
```

### 4️⃣ Initialiser la base de données

Exécutez les migrations Prisma :

```bash
# Générer le client Prisma
npm run prisma:generate

# Créer les tables dans PostgreSQL
npm run prisma:migrate

# Optionnel : Voir la base de données dans Prisma Studio
npm run prisma:studio
```

### 5️⃣ Lancer l'application

```bash
npm run dev
```

Ouvrez votre navigateur et allez sur `http://localhost:3000`

## 📝 Utilisation De Base

### Créer un compte administrateur

1. Allez sur `http://localhost:3000/signup`
2. Remplissez le formulaire avec vos informations
3. Cliquez sur "S'inscrire"

### Se connecter

1. Allez sur `http://localhost:3000/login`
2. Entrez vos identifiants
3. Cliquez sur "Se connecter"

### Ajouter un étudiant

1. Cliquez sur "Ajouter un étudiant"
2. Remplissez les informations
3. Cliquez sur "Enregistrer"

## 🔧 Commandes disponibles

| Commande | Description |
|----------|-------------|
| `npm run dev` | Lancer en mode développement |
| `npm run build` | Construire pour la production |
| `npm run start` | Lancer en mode production |
| `npm run lint` | Vérifier le code |
| `npm run prisma:generate` | Générer le client Prisma |
| `npm run prisma:migrate` | Exécuter les migrations |
| `npm run prisma:studio` | Ouvrir Prisma Studio |

## 🚀 Déploiement sur Vercel

### Préparation

1. Poussez votre code sur GitHub :

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/votreusername/student-management.git
git branch -M main
git push -u origin main
```

2. Créez un compte Vercel : https://vercel.com

### Déployer

1. Allez sur https://vercel.com/new
2. Connectez votre GitHub
3. Sélectionnez votre dépôt
4. Vercel détectera automatiquement Next.js
5. Configurez les variables d'environnement :

```
DATABASE_URL = votre_url_postgresql_cloud
JWT_SECRET = votre_clé_secrète_sécurisée
NEXT_PUBLIC_API_URL = https://votredomaine.vercel.app
```

### Choisir une base de données cloud

**J'RECOMMANDE : Supabase** (Simple, gratuit, PostgreSQL)

1. Allez sur https://supabase.com
2. Créez un nouveau projet
3. Copiez la chaîne de connexion PostgreSQL
4. Collez-la dans `DATABASE_URL` sur Vercel

## ❓ Résolution Des Problèmes

### ❌ Error: Cannot find module 'next'
```bash
# Réinstallez les dépendances
rm -rf node_modules package-lock.json
npm install
```

### ❌ Error: ECONNREFUSED (Base de données)
```bash
# Vérifiez que PostgreSQL est lancé
# Windows : Services → PostgreSQL
# Mac : brew services start postgresql
# Linux : sudo service postgresql start

# Vérifiez DATABASE_URL dans .env.local
```

### ❌ Error: Port 3000 already in use
```bash
# Trouvez le processus et tuez-le
# Windows (PowerShell) :
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process -Force

# Mac/Linux :
lsof -ti:3000 | xargs kill -9
```

### ❌ Les migrations n'ont pas fonctionné
```bash
# Réinitialiser (attention : supprime les données)
npx prisma migrate reset

# Ou créer une nouvelle migration
npm run prisma:migrate
```

## 📚 Ressources Utiles

- **Documentation Next.js** : https://nextjs.org/docs
- **Documentation Prisma** : https://www.prisma.io/docs
- **Documentation Tailwind** : https://tailwindcss.com/docs
- **PostgreSQL Documentation** : https://www.postgresql.org/docs
- **Guide Vercel** : https://vercel.com/docs

## 💡 Tips & Tricks

### Générer une clé JWT sécurisée

**Sur Windows (PowerShell) :**
```powershell
[Convert]::ToBase64String([System.Security.Cryptography.RNGCryptoServiceProvider]::new().GetBytes(32))
```

**Sur Mac/Linux :**
```bash
openssl rand -base64 32
```

### Visualiser la base de données

```bash
npm run prisma:studio
```

Cela ouvrira une interface web pour explorer et modifier les données.

### Déboguer l'API

Utilisez des outils comme:
- **Postman** : https://www.postman.com
- **REST Client** extension VS Code
- **curl** en ligne de commande

## 🎯 Prochaines Étapes

1. ✅ Installer et configurer
2. ✅ Tester localement
3. ✅ Déployer sur Vercel
4. ⏳ Personnaliser le design
5. ⏳ Ajouter plus de fonctionnalités

## 🤝 Besoin d'aide?

- Consultez le README.md
- Vérifiez les logs dans la console (Ctrl+Shift+K)
- Recherchez l'erreur sur Google
- Posez une question sur Stack Overflow

---

**Prêt à démarrer? Lancez `npm run dev` et profitez! 🚀**
