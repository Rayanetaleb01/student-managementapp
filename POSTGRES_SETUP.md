# Guide d'Installation de PostgreSQL pour le Projet

## Option 1: PostgreSQL Local (Recommandé pour le Développement)

### Windows - Installer PostgreSQL
1. Téléchargez PostgreSQL depuis: https://www.postgresql.org/download/windows/
2. Exécutez l'installateur
3. Acceptez les paramètres par défaut
4. **IMPORTANT**: Notez le mot de passe du superutilisateur `postgres`
5. Laissez le port par défaut `5432`

### Créer la Base de Données
1. Ouvrez pgAdmin (installé avec PostgreSQL) ou utilisez la commande psql
2. Créez une base de données nommée `student_management`:

```sql
CREATE DATABASE student_management;
```

### Mettre à Jour .env.local
Remplacez la ligne DATABASE_URL par:
```
DATABASE_URL="postgresql://postgres:VOTRE_MOT_DE_PASSE@localhost:5432/student_management?schema=public"
```

Remplacez `VOTRE_MOT_DE_PASSE` par le mot de passe que vous avez défini.

---

## Option 2: Cloud PostgreSQL (Gratuit et Facile)

### Utiliser Neon.tech (Recommandé - Gratuit)
1. Allez sur https://neon.tech
2. Inscrivez-vous (gratuit)
3. Créez un projet
4. Copiez la connection string `postgresql://...`
5. Collez-la dans .env.local comme DATABASE_URL

**Avantage**: Pas besoin d'installer PostgreSQL localement!

### Utiliser Supabase (Gratuit et Puissant)
1. Allez sur https://supabase.com
2. Créez un compte gratuit
3. Créez un projet
4. Allez dans Settings → Database → Connection string
5. Copiez-la et mettez-la dans .env.local

### Utiliser Railway (Gratuit avec crédit)
1. Allez sur https://railway.app
2. Connectez-vous avec GitHub
3. Créez un nouveau projet → PostgreSQL
4. Copiez la DATABASE_URL depuis l'onglet Connect

---

## Configuration Finale

Après avoir configuré PostgreSQL:

### 1. Vérifiez la Connexion
```bash
npm run prisma:studio
```
Si Prisma Studio ouvre correctement, la connexion fonctionne!

### 2. Optionnel: Créer les Tables depuis les Migrations
```bash
npm run prisma:migrate
```

### 3. Remplir la Base de Données avec les Données de Démo
```bash
npm run prisma:seed
```

Cela créera:
- ✅ Utilisateur démo: rayane@esisa.ma / rayane123
- ✅ 4 étudiants de démo

### 4. Tester l'Application
```bash
npm run dev
```
Ouvrez http://localhost:3000 et connectez-vous avec:
- **Email**: rayane@esisa.ma
- **Password**: rayane123

---

## Dépannage

### Erreur: "FATAL: role "postgres" does not exist"
→ PostgreSQL n'est pas installé ou le service n'est pas démarré

### Erreur: "connect ECONNREFUSED 127.0.0.1:5432"
→ PostgreSQL ne fonctionne pas. Vérifiez que le service PostgreSQL est en cours d'exécution (Services Windows)

### Erreur: "database "student_management" does not exist"
→ Créez la base de données avec la commande SQL ci-dessus

### La Commande npm run prisma:seed ne fonctionne pas
→ Assurez-vous que tsx est installé: `npm install -D tsx`

---

## Troubleshooting Rapide

**Sur Windows:**
1. Appuyez sur `Win + R`
2. Tapez `services.msc`
3. Recherchez "postgresql"
4. Assurez-vous que c'est "En cours d'exécution"

**Testez la connexion:**
```bash
psql -U postgres -d student_management -h localhost
```

Si cela fonctionne, vous verrez le prompt `student_management=#`

---

## Prochaines Étapes

1. ✅ Installez PostgreSQL (localement ou en cloud)
2. ✅ Créez la base de données `student_management`
3. ✅ Mettez à jour DATABASE_URL dans `.env.local`
4. ✅ Exécutez `npm run prisma:seed`
5. ✅ Testez avec `npm run dev` ➜ http://localhost:3000

L'application sera alors complètement fonctionnelle avec les données de démo!
