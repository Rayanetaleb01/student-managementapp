# 📚 Architecture Et Documentation API

## 🏗️ Architecture Générale

```
┌─────────────────────────────────────────────────────────────────┐
│                        NEXT.JS FRONTEND                         │
│  (React Components, Pages, Tailwind CSS, Client-side Auth)      │
└────────────────────┬────────────────────────────────────────────┘
                     │ HTTP/HTTPS
                     │ (JWT Token)
┌────────────────────▼────────────────────────────────────────────┐
│                   NEXT.JS API ROUTES                            │
│  (Backend - /api/auth/*, /api/students/*)                      │
│  └─ Validation & Business Logic                                │
│  └─ JWT Authentication Middleware                              │
└────────────────────┬────────────────────────────────────────────┘
                     │ Prisma ORM
                     │
┌────────────────────▼────────────────────────────────────────────┐
│                    PostgreSQL Database                          │
│  (Users, Students tables with relationships)                   │
└─────────────────────────────────────────────────────────────────┘
```

## 📊 Modèles de Données

### User (Administrateur/Professeur)

```typescript
{
  id: string            // ID unique (cuid)
  email: string         // Email unique
  password: string      // Mot de passe hashé (bcryptjs)
  name: string          // Nom complet
  createdAt: DateTime   // Date de création
  updatedAt: DateTime   // Date de modification
  
  // Relations
  students: Student[]   // Liste des étudiants créés
}
```

### Student (Étudiant)

```typescript
{
  id: string            // ID unique (cuid)
  firstName: string     // Prénom
  lastName: string      // Nom
  email: string         // Email unique
  phone: string?        // Téléphone (optionnel)
  address: string?      // Adresse (optionnelle)
  dateOfBirth: DateTime? // Date de naissance (optionnelle)
  enrollmentDate: DateTime // Date d'inscription (auto)
  status: string        // "active" | "inactive" | "graduated"
  studentId: string?    // Numéro d'étudiant (optionnel)
  major: string?        // Spécialité (optionnelle)
  gpa: float?          // Moyenne générale (optionnelle)
  
  // Relations
  userId: string        // ID de l'administrateur propri
  user: User            // Relation vers User
  
  createdAt: DateTime
  updatedAt: DateTime
}
```

## 🔌 Endpoints API

### 📌 Authentification

#### Inscription

**POST** `/api/auth/signup`

Créer un nouvel utilisateur (administrateur/professeur)

```json
// Request
{
  "name": "Jean Dupont",
  "email": "jean@example.com",
  "password": "securePassword123",
  "confirmPassword": "securePassword123"
}

// Response 201
{
  "message": "Utilisateur créé avec succès",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "cjld2cjxh0000qzrmn831i7rn",
    "email": "jean@example.com",
    "name": "Jean Dupont"
  }
}

// Response 400
{
  "error": "Cet email est déjà utilisé"
}
```

#### Connexion

**POST** `/api/auth/login`

Connecter un utilisateur existant

```json
// Request
{
  "email": "jean@example.com",
  "password": "securePassword123"
}

// Response 200
{
  "message": "Connexion réussie",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "cjld2cjxh0000qzrmn831i7rn",
    "email": "jean@example.com",
    "name": "Jean Dupont"
  }
}

// Response 401
{
  "error": "Email ou mot de passe incorrect"
}
```

### 📌 Gestion des Étudiants

#### Récupérer tous les étudiants

**GET** `/api/students`

**En-têtes requis :**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

```json
// Response 200
{
  "message": "Étudiants récupérés avec succès",
  "data": [
    {
      "id": "cjld2cjxh0001qzrmn831i7rn",
      "firstName": "Marie",
      "lastName": "Martin",
      "email": "marie@example.com",
      "phone": "+33 1 23 45 67 89",
      "address": "123 Rue de la Paix, Paris",
      "dateOfBirth": "2000-05-15T00:00:00Z",
      "enrollmentDate": "2024-01-15T10:30:00Z",
      "status": "active",
      "studentId": "STU20240001",
      "major": "Informatique",
      "gpa": 3.85,
      "userId": "cjld2cjxh0000qzrmn831i7rn",
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ]
}

// Response 401
{
  "error": "Non authentifié"
}
```

#### Créer un étudiant

**POST** `/api/students`

**En-têtes requis :**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json
```

```json
// Request
{
  "firstName": "Marie",
  "lastName": "Martin",
  "email": "marie@example.com",
  "phone": "+33 1 23 45 67 89",
  "address": "123 Rue de la Paix, Paris",
  "dateOfBirth": "2000-05-15",
  "studentId": "STU20240001",
  "major": "Informatique",
  "gpa": 3.85,
  "status": "active"
}

// Response 201
{
  "message": "Étudiant créé avec succès",
  "data": {
    "id": "cjld2cjxh0001qzrmn831i7rn",
    "firstName": "Marie",
    "lastName": "Martin",
    "email": "marie@example.com",
    // ... autres champs
  }
}

// Response 400
{
  "error": "{\"firstName\": \"Le prénom doit contenir au moins 2 caractères\"}"
}
```

#### Récupérer un étudiant spécifique

**GET** `/api/students/:id`

**En-têtes requis :**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

```json
// Response 200 (Même structure qu'une seule ressource)

// Response 404
{
  "error": "Étudiant non trouvé"
}
```

#### Modifier un étudiant

**PUT** `/api/students/:id`

**En-têtes requis :**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json
```

```json
// Request (les champs optionnels)
{
  "firstName": "Marie",
  "lastName": "Martin",
  "gpa": 3.90,
  "status": "inactive"
}

// Response 200
{
  "message": "Étudiant mis à jour avec succès",
  "data": { /* étudiant modifié */ }
}
```

#### Supprimer un étudiant

**DELETE** `/api/students/:id`

**En-têtes requis :**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

```json
// Response 200
{
  "message": "Étudiant supprimé avec succès"
}

// Response 404
{
  "error": "Étudiant non trouvé"
}
```

## 🔐 Authentification & Sécurité

### Flux d'authentification

```
1. Utilisateur se connecte/inscrit
   └─ POST /api/auth/login ou /api/auth/signup

2. Backend retourne un JWT token
   └─ Token valide pendant 7 jours

3. Client stocke le token en cookie
   └─ Utilise js-cookie

4. Pour chaque requête protégée
   └─ Ajoute le header: Authorization: Bearer <token>

5. Backend vérifie le token
   └─ Si valide → Procède
   └─ Si invalide → Retourne 401
```

### Token JWT Structure

```javascript
Header: {
  "alg": "HS256",
  "typ": "JWT"
}

Payload: {
  "userId": "cjld2cjxh0000qzrmn831i7rn",
  "iat": 1704067800,  // Timestamp de création
  "exp": 1704672600   // Timestamp d'expiration (7 jours)
}

Signature: HMAC-SHA256(secret)
```

## 📝 Validation des données

### Règles de validation

| Champ | Règle | Exemple |
|-------|-------|---------|
| email | Format email valide | `user@example.com` |
| password | Minimum 6 caractères | `abcdef123` |
| firstName | Minimum 2 caractères | `Jean` |
| lastName | Minimum 2 caractères | `Dupont` |
| phone | Au minimum 10 chiffres | `+33 1 23 45 67 89` |
| gpa | Entre 0 et 4 | `3.85` |
| dateOfBirth | Format date ISO | `2000-05-15` |

## 🚀 Performance & Optimisation

### Bonnes pratiques utilisées

- ✅ **Pagination** : Possible à ajouter pour les listes longues
- ✅ **Caching** : Utiliser `next/cache`pour le SSG
- ✅ **Compression** : GZip automatique sur Vercel
- ✅ **Lazy loading** : Images avec `next/image`
- ✅ **Code splitting** : Automatique avec Next.js

### Pour ajouter la pagination

```typescript
// Dans pages/api/students/index.ts
const page = parseInt(req.query.page as string) || 1;
const skip = (page - 1) * 10;

const students = await prisma.student.findMany({
  where: { userId },
  skip,
  take: 10,
  orderBy: { createdAt: 'desc' }
});
```

## 🔄 Workflow de développement

### Ajouter une nouvelle fonctionnalité

1. **Modifier le schéma Prisma**
```bash
# Éditer prisma/schema.prisma
npm run prisma:generate
npm run prisma:migrate -- --name add_feature
```

2. **Créer une API route**
```typescript
// pages/api/feature/route.ts
export default async function handler(req, res) {
  const token = extractToken(req.headers.authorization);
  const userId = verifyToken(token)?.userId;
  
  if (!userId) return res.status(401).json({ error: 'Non authentifié' });
  // ...
}
```

3. **Créer un composant React**
```typescript
// components/FeatureForm.tsx
export default function FeatureForm() {
  // ...
}
```

4. **Ajouter une page**
```typescript
// pages/feature.tsx
export default function FeaturePage() {
  // ...
}
```

5. **Tester et déployer**
```bash
npm run dev          # Test local
git add .
git commit -m "Add feature"
git push             # Déploie automatiquement sur Vercel
```

## 📚 Ressources supplémentaires

- [Prisma](https://www.prisma.io/docs)
- [Next.js API Routes](https://nextjs.org/docs/api-routes)
- [JWT.io](https://jwt.io)
- [PostgreSQL](https://www.postgresql.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)

---

**Cette architecture est scalable et peut être étendue facilement!**
