# 🌐 Portfolio — Celestin Soumaoro

Portfolio personnel moderne développé avec **Next.js 14**, **TypeScript**, **Tailwind CSS** et **Decap CMS**.

## ✨ Fonctionnalités

- ⚡ **Next.js 14** avec App Router
- 🎨 **Design moderne** — Mode sombre/clair, animations fluides
- 📱 **Responsive** — Mobile, tablette, desktop
- 🗂️ **Decap CMS** — Interface d'administration sans base de données
- 🔍 **SEO optimisé** — Métadonnées, Open Graph, Sitemap, robots.txt
- 📬 **Formulaire de contact** fonctionnel
- 📁 **Contenu en Markdown** — Géré via GitHub

---

## 🚀 Démarrage rapide

### Prérequis

- Node.js 18+
- npm ou yarn
- Compte GitHub
- Compte Vercel (gratuit)

### Installation locale

```bash
# 1. Cloner le dépôt
git clone https://github.com/YOUR_USERNAME/portfolio.git
cd portfolio

# 2. Installer les dépendances
npm install

# 3. Copier les variables d'environnement
cp .env.example .env.local
# Remplir les valeurs dans .env.local

# 4. Lancer le serveur de développement
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000) dans le navigateur.

---

## 📁 Structure du projet

```
celestin-portfolio/
├── src/
│   ├── app/                    # Pages et routes Next.js
│   │   ├── layout.tsx          # Layout principal (métadonnées, thème)
│   │   ├── page.tsx            # Page d'accueil
│   │   ├── globals.css         # Styles globaux
│   │   ├── sitemap.ts          # Sitemap automatique
│   │   ├── robots.ts           # Robots.txt
│   │   └── api/contact/        # API formulaire de contact
│   ├── components/
│   │   ├── layout/             # Navbar, Footer
│   │   ├── sections/           # Hero, About, Skills, Projects, etc.
│   │   └── ui/                 # ThemeProvider
│   ├── lib/
│   │   ├── data.ts             # Données par défaut
│   │   └── content.ts          # Lecture des fichiers Markdown
│   └── types/                  # Interfaces TypeScript
├── content/
│   ├── projects/               # Projets en Markdown
│   └── certifications/         # Certifications en Markdown
├── public/
│   ├── admin/                  # Decap CMS
│   │   ├── index.html
│   │   └── config.yml
│   └── images/                 # Images statiques
└── ...
```

---

## 🎛️ Configurer le CMS (Decap CMS)

### 1. Créer le dépôt GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main
```

### 2. Créer une GitHub OAuth App

1. Aller sur **GitHub → Settings → Developer settings → OAuth Apps → New OAuth App**
2. Remplir :
   - **Application name** : Portfolio CMS
   - **Homepage URL** : `https://celestinsoumaoro.vercel.app`
   - **Authorization callback URL** : `https://api.netlify.com/auth/done`
3. Copier le **Client ID** et générer un **Client Secret**

### 3. Déployer sur Vercel

```bash
# Installer la CLI Vercel
npm i -g vercel

# Déployer
vercel

# Ou connecter directement sur vercel.com → Import Project
```

### 4. Configurer Netlify pour l'authentification GitHub du CMS

> Decap CMS utilise Netlify comme serveur OAuth, même si votre site est sur Vercel.

1. Créer un compte sur [netlify.com](https://netlify.com) (gratuit)
2. **Site Settings → Access & Security → OAuth**
3. Ajouter GitHub avec vos Client ID et Client Secret de l'étape 2
4. L'URL de callback sera automatiquement gérée

### 5. Mettre à jour `public/admin/config.yml`

```yaml
backend:
  name: github
  repo: YOUR_GITHUB_USERNAME/portfolio   # ← Votre repo
  branch: main
  base_url: https://celestinsoumaoro.vercel.app   # ← Votre domaine
```

### 6. Accéder à l'administration

Aller sur `https://votre-site.vercel.app/admin/`

---

## 📬 Configurer l'envoi d'emails

Pour recevoir les messages du formulaire de contact, utiliser [Resend](https://resend.com) (100 emails/jour gratuits) :

1. Créer un compte sur [resend.com](https://resend.com)
2. Obtenir une API key
3. Décommenter le code dans `src/app/api/contact/route.ts`
4. Ajouter dans Vercel → Settings → Environment Variables :
   ```
   RESEND_API_KEY=re_xxxxxxxxxxxxxxxx
   CONTACT_EMAIL=celestin.soumaoro@email.com
   ```

---

## 🎨 Personnalisation

### Modifier les informations personnelles

Éditer `src/lib/data.ts` → objet `siteConfig` :

```typescript
export const siteConfig: SiteConfig = {
  name: 'Celestin Soumaoro',
  email: 'votre@email.com',
  github: 'https://github.com/votre-username',
  linkedin: 'https://linkedin.com/in/votre-username',
  // ...
}
```

### Ajouter un projet manuellement

Créer un fichier `content/projects/mon-projet.md` :

```markdown
---
title: "Mon Projet"
description: "Description courte"
category: "network"
technologies: ["Cisco", "Linux"]
date: "2024-07"
githubUrl: "https://github.com/..."
featured: false
---

Description longue en Markdown...
```

---

## 🛠️ Scripts disponibles

```bash
npm run dev      # Démarrer en développement
npm run build    # Construire pour production
npm run start    # Lancer en production
npm run lint     # Vérifier le code
```

---

## 📄 Licence

MIT — Libre d'utilisation et de modification.

---

**Celestin Soumaoro** — Étudiant en Informatique | Réseaux & IT | Conakry, Guinée
