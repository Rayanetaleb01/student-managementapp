<!-- Application de Gestion d'Étudiants - Instructions Copilot -->

# Application Web de Gestion d'Étudiants

## 🎯 À propos du projet

Application full-stack moderne pour gérer les informations des étudiants. Construite avec **Next.js**, **Node.js**, **PostgreSQL** et **Tailwind CSS**.

## 📦 Stack technologique

- **Frontend** : Next.js 14, React 18, TypeScript, Tailwind CSS
- **Backend** : Next.js API Routes, Node.js
- **Base de données** : PostgreSQL avec Prisma ORM
- **Authentification** : JWT avec bcryptjs
- **HTTP Client** : Axios
- **UI Components** : React Icons

## 🗂️ Structure du projet

```
src/
├── components/          # Composants React réutilisables
├── pages/              # Pages Next.js et API routes
├── lib/                # Utilitaires (auth, validation, Prisma, API client)
├── prisma/             # Configuration base de données
├── styles/             # Fichiers CSS et configuration Tailwind
└── public/             # Ressources statiques
```

## 🚀 Commandes essentielles

- `npm run dev` - Développement (localhost:3000)
- `npm run build` - Build pour production
- `npm run lint` - ESLint
- `npm run prisma:migrate` - Migrations base de données
- `npm run prisma:studio` - Interface Prisma

## 🔑 Variables d'environnement

Créez `.env.local` :
```
DATABASE_URL=postgresql://user:password@localhost:5432/student_management
JWT_SECRET=your-secret-key-min-32-chars
NEXT_PUBLIC_API_URL=http://localhost:3000
```

## 📝 Points clés

- **Authentification** : JWT avec tokens 7j
- **Sécurité** : Validation côté client/serveur, mots de passe hashés
- **API** : Routes protégées par middleware JWT
- **DB** : Modèles User et Student avec relations

## 🔄 Workflow typique

1. L'utilisateur se connecte/inscrit
2. Reçoit un token JWT stocké en cookie
3. Accède au dashboard et gère les étudiants
4. Les tokens sont validés à chaque requête API

## 📖 Pour modifier/améliorer

- Ajouter des modèles DB → Éditer `prisma/schema.prisma`
- Ajouter des pages → Créer dans `pages/`
- Ajouter des composants → Créer dans `components/`
- Ajouter des API routes → Créer dans `pages/api/`

## ⚠️ Notes importantes

- Utilisez `npm run prisma:generate` après modifications du schema
- Exécutez `npm run prisma:migrate` pour créer les tables
- Testez localement avant de déployer sur Vercel
- Ne committez jamais `.env.local` (utilisez `.env.example`)

## 🌐 Déploiement

Vercel détecte automatiquement Next.js. Configurez les variables d'environnement dans le dashboard Vercel, puis pushez votre code sur GitHub pour un déploiement automatique.

Consultez `GETTING_STARTED.md` et `README.md` pour plus de détails.
