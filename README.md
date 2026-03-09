# 📚 Application de Gestion d'Étudiants

Une application web complète pour gérer les informations des étudiants, construite avec **Next.js**, **Node.js**, **PostgreSQL** et **Tailwind CSS**.

## ✨ Fonctionnalités

- ✅ **Authentification sécurisée** - Inscription et connexion avec JWT
- ✅ **Gestion d'étudiants** - Ajouter, modifier, supprimer et consulter les étudiants
- ✅ **Recherche** - Chercher les étudiants par nom, email ou numéro d'étudiant
- ✅ **Design responsive** - Compatible avec tous les appareils
- ✅ **Interface moderne** - Utilise Tailwind CSS et React Icons
- ✅ **Base de données PostgreSQL** - Avec Prisma ORM
- ✅ **API REST** - Routes API sécurisées avec authentification JWT

## 🚀 Démarrage rapide

### Prérequis

- **Node.js** >= 16.x
- **npm** ou **yarn**
- **PostgreSQL** >= 12

### Installation

1. **Clonez le projet ou téléchargez les fichiers**

```bash
cd student-management-app
```

2. **Installez les dépendances**

```bash
npm install
```

3. **Configurez les variables d'environnement**

Créez un fichier `.env.local` à la racine du projet :

```env
# Base de données PostgreSQL
DATABASE_URL="postgresql://user:password@localhost:5432/student_management?schema=public"

# JWT Secret (utiliser une chaîne aléatoire entre 32 et 64 caractères)
JWT_SECRET="your-secret-key-change-this-in-production-with-a-long-random-string"

# URL de l'API
NEXT_PUBLIC_API_URL="http://localhost:3000"
```

4. **Configurez la base de données**

```bash
# Générer le client Prisma
npm run prisma:generate

# Créer les tables dans la base de données
npm run prisma:migrate
```

5. **Lancez l'application en développement**

```bash
npm run dev
```

L'application sera disponible sur `http://localhost:3000`

## 📖 Utilisation

### Créer un compte

1. Allez sur la page d'inscription : `http://localhost:3000/signup`
2. Entrez vos informations (nom, email, mot de passe)
3. Cliquez sur "S'inscrire"

### Se connecter

1. Allez sur la page de connexion : `http://localhost:3000/login`
2. Entrez votre email et mot de passe
3. Cliquez sur "Se connecter"

### Gérer les étudiants

Une fois connecté, vous pouvez :
- **Ajouter** un nouvel étudiant en cliquant sur "Ajouter un étudiant"
- **Consulter** les détails d'un étudiant
- **Modifier** les informations d'un étudiant
- **Supprimer** un étudiant

## 🏗️ Structure du projet

```
student-management-app/
├── components/              # Composants React réutilisables
│   ├── Header.tsx          # En-tête de l'application
│   ├── StudentForm.tsx     # Formulaire d'ajout/modification
│   ├── StudentTable.tsx    # Tableau de liste des étudiants
│   └── StudentDetail.tsx   # Modal de détails d'étudiant
├── pages/                   # Pages Next.js
│   ├── api/                # Routes API
│   │   ├── auth/           # Authentification
│   │   │   ├── login.ts    # Endpoint de connexion
│   │   │   └── signup.ts   # Endpoint d'inscription
│   │   └── students/       # Gestion des étudiants
│   │       ├── index.ts    # Lister/Créer des étudiants
│   │       └── [id].ts     # Récupérer/Modifier/Supprimer
│   ├── _app.tsx            # Configuration globale
│   ├── _document.tsx       # Structure HTML
│   ├── index.tsx           # Page d'accueil
│   ├── login.tsx           # Page de connexion
│   ├── signup.tsx          # Page d'inscription
│   └── dashboard.tsx       # Tableau de bord principal
├── lib/                     # Utilitaires
│   ├── auth.ts             # Gestion JWT
│   ├── api-client.ts       # Client HTTP
│   ├── prisma.ts           # Configuration Prisma
│   └── validation.ts       # Validations
├── prisma/                 # Configuration Prisma
│   └── schema.prisma       # Schéma de la base de données
├── styles/                 # Fichiers CSS
│   └── globals.css         # Styles globaux avec Tailwind
├── public/                 # Fichiers statiques
├── package.json            # Dépendances npm
├── next.config.js          # Configuration Next.js
├── tsconfig.json           # Configuration TypeScript
├── tailwind.config.js      # Configuration Tailwind CSS
└── .env.local              # Variables d'environnement (à créer)
```

## 🔑 Variablesles d'environnement

| Variable | Description | Exemple |
|----------|-------------|---------|
| `DATABASE_URL` | URL de connexion PostgreSQL | `postgresql://user:pass@localhost:5432/db` |
| `JWT_SECRET` | Clé secrète JWT | Chaîne aléatoire de 32+ caractères |
| `NEXT_PUBLIC_API_URL` | URL de base de l'API | `http://localhost:3000` |

## 📚 Documentation des API

### Authentification

#### POST `/api/auth/signup`
Créer un nouvel utilisateur

**Requête:**
```json
{
  "name": "Jean Dupont",
  "email": "jean@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**Réponse (201):**
```json
{
  "message": "Utilisateur créé avec succès",
  "token": "jwt-token-here",
  "user": {
    "id": "user-id",
    "email": "jean@example.com",
    "name": "Jean Dupont"
  }
}
```

#### POST `/api/auth/login`
Connecter un utilisateur

**Requête:**
```json
{
  "email": "jean@example.com",
  "password": "password123"
}
```

**Réponse (200):**
```json
{
  "message": "Connexion réussie",
  "token": "jwt-token-here",
  "user": {
    "id": "user-id",
    "email": "jean@example.com",
    "name": "Jean Dupont"
  }
}
```

### Gestion des étudiants

#### GET `/api/students`
Récupérer la liste des étudiants

**En-têtes requis:**
```
Authorization: Bearer jwt-token-here
```

**Réponse (200):**
```json
{
  "message": "Étudiants récupérés avec succès",
  "data": [
    {
      "id": "student-id",
      "firstName": "Marie",
      "lastName": "Martin",
      "email": "marie@example.com",
      "phone": "+33 1 23 45 67 89",
      "status": "active",
      ...
    }
  ]
}
```

#### POST `/api/students`
Créer un nouvel étudiant

**En-têtes requis:**
```
Authorization: Bearer jwt-token-here
```

**Requête:**
```json
{
  "firstName": "Marie",
  "lastName": "Martin",
  "email": "marie@example.com",
  "phone": "+33 1 23 45 67 89",
  "address": "123 Rue de la Paix",
  "dateOfBirth": "2000-05-15",
  "studentId": "STU20240001",
  "major": "Informatique",
  "gpa": 3.85,
  "status": "active"
}
```

#### PUT `/api/students/[id]`
Modifier un étudiant

#### DELETE `/api/students/[id]`
Supprimer un étudiant

## 🚀 Déploiement sur Vercel

### Étapes de déploiement

1. **Préparez votre code**
   - Poussez votre code sur GitHub/GitLab
   - Assurez-vous que tout est en place

2. **Créez un compte Vercel**
   - Allez sur [vercel.com](https://vercel.com)
   - Connectez-vous avec votre compte GitHub

3. **Déployez l'application**
   - Cliquez sur "New Project"
   - Sélectionnez votre dépôt
   - Vercel détectera automatiquement Next.js

4. **Configurez les variables d'environnement**
   - Dans l'espace "Environment Variables"
   - Ajoutez `DATABASE_URL` (utilisez un service PostgreSQL cloud comme Supabase)
   - Ajoutez `JWT_SECRET` (clé secrète sûre)
   - Laissez `NEXT_PUBLIC_API_URL` sur l'URL Vercel par défaut

5. **Configurez la base de données**
   - Utilisez [Supabase](https://supabase.com) ou [Railway](https://railway.app)
   - Obtenez votre `DATABASE_URL`
   - Exécutez les migrations : `npm run prisma:migrate`

6. **Déployez**
   - Vercel déploiera automatiquement lors des commits

### Services PostgreSQL recommandés

- **Supabase** - PostgreSQL gratuit avec 500 MB
- **Railway** - PostgreSQL avec essai gratuit
- **Render** - PostgreSQL répliqué gratuitement
- **Neon** - PostgreSQL sans serveur gratuit

## 🔒 Sécurité

- ✅ Mots de passe hashés avec bcryptjs
- ✅ Authentification par JWT
- ✅ Validation des entrées côté client et serveur
- ✅ Variables d'environnement sensibles (jamais committer)
- ✅ CORS configuré

## 📝 Exemple de mot de passe fort

Pour la variable `JWT_SECRET`, générez une chaîne aléatoire :

```bash
# Sur Linux/Mac
openssl rand -base64 32

# Sur Windows (PowerShell)
[Convert]::ToBase64String([System.Random]::new().NextBytes(32))
```

## 🐛 Dépannage

### Erreur : "ECONNREFUSED" sur la base de données
- Vérifiez que PostgreSQL est en cours d'exécution
- Vérifiez les identifiants dans `DATABASE_URL`

### Erreur : "Module not found"
```bash
npm install
npm run prisma:generate
```

### Erreur : "CORS"
- Vérifiez que `NEXT_PUBLIC_API_URL` correspond à votre domaine
- Vérifiez les en-têtes CORS dans les API routes

## 📞 Contact & Support

Pour des questions, consultez :
- Documentation Next.js : https://nextjs.org/docs
- Documentation Prisma : https://www.prisma.io/docs
- Documentation Tailwind : https://tailwindcss.com/docs

## 📄 Licence

Ce projet est sous licence MIT. Vous êtes libre de l'utiliser, le modifier et le distribuer.

## 👨‍💻 Développé avec

- **Next.js 14** - Framework React
- **TypeScript** - Typage statique
- **Prisma** - ORM pour PostgreSQL
- **Tailwind CSS** - Framework CSS
- **JWT** - Authentification

---

**Bonne chance avec votre application! 🚀**
