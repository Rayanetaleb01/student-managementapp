# 🎨 Guide De Personnalisation

Ce guide vous aide à personnaliser l'application selon vos besoins.

## 🎨 Personnaliser les couleurs

### Modifier la palette de couleurs

Éditez `tailwind.config.js` :

```javascript
theme: {
  extend: {
    colors: {
      primary: '#3B82F6',      // Bleu
      secondary: '#1F2937',    // Gris foncé
      accent: '#10B981',       // Vert
      danger: '#EF4444',       // Rouge
      warning: '#F59E0B',      // Jaune
    },
  },
},
```

### Ajouter vos propres couleurs

```javascript
colors: {
  // ... existantes
  'brand-purple': '#9333EA',
  'brand-pink': '#EC4899',
}
```

Puis dans le CSS :
```html
<div class="bg-brand-purple text-white">...</div>
```

## 🖼️ Ajouter un logo

### 1. Placez votre logo

Mettez le fichier dans `public/logo.png` (ou autre format)

### 2. Utilisez dans le composant Header

Éditez `components/Header.tsx` :

```tsx
<Link href="/dashboard" className="flex items-center gap-2">
  <img src="/logo.png" alt="Logo" className="h-8 w-auto" />
  <span className="font-bold">Gestion des Étudiants</span>
</Link>
```

## 📄 Modifier les pages

### Changer le titre de l'application

Éditez `pages/_app.tsx` :

```tsx
<title>Mon Application Personnalisée</title>
```

### Ajouter une nouvelle page

1. Créez `pages/settings.tsx`
2. Ajoutez le contenu
3. Accédez via `/settings`

```tsx
export default function Settings() {
  return (
    <div className="container mx-auto">
      <h1>Paramètres</h1>
    </div>
  );
}
```

## 🧩 Modifier les composants

### Changer le logo du Header

Éditez `components/Header.tsx` à la ligne :
```tsx
<h1 className="text-2xl font-bold text-blue-600">
  YOUR_CUSTOM_EMOJI Titre Personnalisé
</h1>
```

### Ajouter un pied de page

Créez `components/Footer.tsx` :

```tsx
export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto text-center">
        <p>&copy; 2024 Mon Entreprise</p>
      </div>
    </footer>
  );
}
```

Puis importez dans `pages/dashboard.tsx` :
```tsx
import Footer from '@/components/Footer';

export default function Dashboard() {
  return (
    <>
      {/* ... contenu ... */}
      <Footer />
    </>
  );
}
```

## 🎪 Personnaliser la base de données

### Ajouter un nouveau champ

1. Éditez `prisma/schema.prisma` :

```prisma
model Student {
  // ... champs existants ...
  
  // Nouveau champ
  notes: String? @db.Text  // Optionnel, pour du texte long
  graduationYear: Int?     // Année de graduation
}
```

2. Créez une migration :

```bash
npm run prisma:migrate -- --name add_notes_field
```

3. Mettez à jour le formulaire `components/StudentForm.tsx` :

```tsx
<div>
  <label htmlFor="notes" className="label">Notes</label>
  <textarea
    id="notes"
    name="notes"
    value={formData.notes}
    onChange={handleChange}
    className="input-field"
    rows="4"
  />
</div>
```

4. Mettez à jour l'API `pages/api/students/index.ts` :

```ts
const student = await prisma.student.create({
  data: {
    // ... données existantes ...
    notes: data.notes || null,
    graduationYear: data.graduationYear ? parseInt(data.graduationYear) : null,
  },
});
```

## 🔐 Personnaliser les règles de validation

Éditez `lib/validation.ts` :

```typescript
// Ajouter une validation personnalisée
export const isValidStudentData = (data: any) => {
  const errors: { [key: string]: string } = {};

  // Validation personnalisée
  if (data.gpa && (data.gpa < 0 || data.gpa > 4)) {
    errors.gpa = 'Le GPA doit être entre 0 et 4';
  }

  if (data.graduationYear && data.graduationYear < new Date().getFullYear()) {
    errors.graduationYear = 'L\'année ne peut pas être dans le passé';
  }

  return { isValid: Object.keys(errors).length === 0, errors };
};
```

## 🎨 Modifier les styles

### Ajouter des styles personnalisés

Éditez `styles/globals.css` :

```css
/* Avant les directives @tailwind */
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap');

body {
  font-family: 'Poppins', sans-serif !important;
}

/* Après @tailwind utilities */
.btn-custom {
  @apply px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:shadow-lg transition-shadow;
}
```

## 📧 Ajouter des notifications par email

### 1. Installer dependances

```bash
npm install nodemailer
npm install --save-dev @types/nodemailer
```

### 2. Ajouter le service email

Créez `lib/email.ts` :

```typescript
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_user,
    pass: process.env.EMAIL_PASS,
  },
});

export const sendEmail = async (to: string, subject: string, html: string) => {
  await transporter.sendMail({ from: process.env.EMAIL_USER, to, subject, html });
};
```

### 3. Utiliser dans l'API

```typescript
import { sendEmail } from '@/lib/email';

await sendEmail(
  student.email,
  'Inscription confirmée',
  '<h1>Bienvenue!</h1>'
);
```

## 🌙 Ajouter un mode sombre

### 1. Configurer Tailwind

Éditez `tailwind.config.js` :

```javascript
module.exports = {
  darkMode: 'class',  // Ajouter cette ligne
  // ...
};
```

### 2. Ajouter le toggle dans Header

```tsx
const [darkMode, setDarkMode] = useState(false);

useEffect(() => {
  if (darkMode) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
}, [darkMode]);

return (
  <button onClick={() => setDarkMode(!darkMode)}>
    {darkMode ? '☀️' : '🌙'}
  </button>
);
```

### 3. Utiliser dans les composants

```tsx
<div className="bg-white dark:bg-gray-900 text-black dark:text-white">
  Contenu
</div>
```

## 🔔 Ajouter des notifications toast

### 1. Installer react-toastify

```bash
npm install react-toastify
```

### 2. Configurer dans `pages/_app.tsx`

```tsx
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Component {...pageProps} />
      <ToastContainer />
    </>
  );
}
```

### 3. Utiliser dans les formulaires

```tsx
import { toast } from 'react-toastify';

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  try {
    await api.post('/api/students', formData);
    toast.success('Étudiant créé avec succès!');
  } catch (error) {
    toast.error('Erreur lors de la création');
  }
};
```

## 🌍 Changer la langue

### 1. Créer un fichier de traductions

Créez `lib/translations.ts` :

```typescript
export const translations = {
  en: {
    addStudent: 'Add Student',
    delete: 'Delete',
    edit: 'Edit',
  },
  fr: {
    addStudent: 'Ajouter un étudiant',
    delete: 'Supprimer',
    edit: 'Modifier',
  },
};
```

### 2. Utiliser dans les composants

```tsx
import { translations } from '@/lib/translations';

const lang = 'fr'; // ou 'en'

<button>{translations[lang].addStudent}</button>
```

## 📱 Tester le design responsive

### Breakpoints Tailwind

- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

### Exemple responsive

```tsx
<div className="
  w-full              // Mobile: 100%
  md:w-1/2            // Tablet: 50%
  lg:w-1/3            // Desktop: 33%
  flex-col
  md:flex-row         // Direction change sur mobile
">
  Contenu
</div>
```

## 🧪 Tester localement

```bash
# Build production
npm run build

# Tester la build
npm run start

# Vérifier les erreurs
npm run lint
```

## 📦 Construire pour la production

```bash
# Build optimisé
npm run build

# Vérifier la taille
npm ls

# Analyser
npx next build --analyze
```

---

**Amusez-vous à personnaliser! 🎨**
