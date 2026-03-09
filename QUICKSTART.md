# ⚡ Quick Start - Démarrer en 5 minutes

**Vous êtes pressé? Suivez ce guide rapide!**

## 1️⃣ Installation (2 min)

```bash
# Installer les dépendances
npm install
```

**Ou sous Windows :** Double-cliquez sur `install.bat`

## 2️⃣ Configuration (1 min)

Créez/modifiez `.env.local` :

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/student_management"
JWT_SECRET="votre_clé_aléatoire_min_32_chars"
NEXT_PUBLIC_API_URL="http://localhost:3000"
```

## 3️⃣ Base de données (2 min)

```bash
# Générer Prisma
npm run prisma:generate

# Créer les tables
npm run prisma:migrate
```

## 4️⃣ Lancer (1 min)

```bash
npm run dev
```

Ouvrez **`http://localhost:3000`** ✨

---

## 🎯 Prochaines étapes

### Pour tester localement :
- Inscrivez-vous à `http://localhost:3000/signup`
- Ajoutez des étudiants via le dashboard
- Modifiez et supprimez pour tester

### Pour déployer :
Voir → [DEPLOYMENT.md](DEPLOYMENT.md)

### Pour personnaliser :
Voir → [CUSTOMIZATION.md](CUSTOMIZATION.md)

## 🆘 Problèmes courants

| Problème | Solution |
|----------|----------|
| `Cannot find module 'next'` | `npm install` |
| `ECONNREFUSED (database)` | Lancez PostgreSQL |
| `Port 3000 in use` | Changez le port : `npm run dev -- -p 3001` |

## 📚 Documentation complète

- [Démarrage détaillé](GETTING_STARTED.md)
- [Déploiement sur Vercel](DEPLOYMENT.md)
- [API Documentation](API_DOCUMENTATION.md)
- [Personnalisation](CUSTOMIZATION.md)
- [README](README.md)

---

**Voilà! Vous êtes prêt! 🚀**
