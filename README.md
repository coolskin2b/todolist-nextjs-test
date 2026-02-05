# Todo List - Next.js

Une application de liste de tâches moderne et performante construite avec Next.js 16, React 19 et TypeScript.

## ✨ Fonctionnalités

- ✅ **Gestion des tâches** - Ajouter, compléter et supprimer des tâches
- 🔍 **Filtrage intelligent** - Voir toutes les tâches, actives ou complétées
- 💾 **Persistance locale** - Stockage automatique dans localStorage
- 📊 **Statistiques en temps réel** - Compteur total, actifs et complétés
- 🎨 **Interface moderne** - Design épuré avec Tailwind CSS
- ♿ **Accessibilité** - Interface respectant les standards WCAG
- 🚀 **Performance optimisée** - Build statique avec Next.js

## 🛠️ Stack Technique

| Technologie | Version | Usage |
|-------------|----------|-------|
| **Next.js** | 16.1.6 | Framework React |
| **React** | 19.2.3 | Bibliothèque UI |
| **TypeScript** | 5.x | Typage statique |
| **Tailwind CSS** | 4.x | Styling |
| **ESLint** | 9.x | Qualité du code |

## 🚀 Installation

```bash
# Cloner le dépôt
git clone https://github.com/coolskin2b/todolist-nextjs-test.git
cd todolist-nextjs-test

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

L'application sera accessible sur [http://localhost:3000](http://localhost:3000)

## 📋 Scripts Disponibles

```bash
npm run dev      # Serveur de développement
npm run build    # Build de production
npm run start    # Serveur de production
npm run lint     # Vérification ESLint
```

## 🏗️ Structure du Projet

```
src/
├── app/              # Pages Next.js (App Router)
│   ├── page.tsx      # Page principale
│   └── layout.tsx    # Layout global
├── components/       # Composants React
│   ├── TodoList.tsx  # Liste des tâches
│   ├── TodoItem.tsx  # Élément de tâche
│   └── Stats.tsx     # Statistiques
├── hooks/           # Custom React Hooks
│   └── useTodos.ts   # Hook de gestion des tâches
├── lib/             # Utilitaires
│   └── storage.ts    # Gestion localStorage
└── types/           # Types TypeScript
    └── todo.ts       # Type Todo et filtres
```

## 🎯 Fonctionnement

### Hook personnalisé `useTodos`

Le cœur de l'application repose sur un hook personnalisé qui gère :

- **État local** des tâches et filtres
- **Chargement initial** depuis localStorage (initialisation paresseuse)
- **Sauvegarde automatique** à chaque modification
- **Filtrage** selon le type sélectionné (all/active/completed)
- **Statistiques** en temps réel

### Optimisations React

- ✅ Initialisation paresseuse de `useState` pour éviter les appels `setState` dans `useEffect`
- ✅ `useCallback` pour la stabilité des fonctions de manipulation
- ✅ Mémorisation des données filtrées et statistiques
- ✅ Compilation statique avec Next.js pour performance optimale

## 🔒 Persistance des Données

Les données sont stockées localement dans le navigateur via `localStorage` :

```typescript
// Clé de stockage
const STORAGE_KEY = 'todos-nextjs'

// Format de données
{
  id: string,           // UUID unique
  text: string,         // Description de la tâche
  completed: boolean,    // État de complétion
  createdAt: string      // ISO timestamp
}
```

## 🌟 Points Forts

1. **Performance** - Build statique, code optimisé, chargement rapide
2. **Expérience utilisateur** - Interface fluide, réactivité immédiate
3. **Code propre** - TypeScript strict, ESLint configuré
4. **Maintenabilité** - Structure modulaire, séparation des responsabilités
5. **Accessibilité** - Conforme WCAG, navigation au clavier supportée

## 📝 Notes Techniques

- **Framework** : Next.js App Router (React Server Components)
- **CSS** : Tailwind CSS v4 avec configuration inline
- **State Management** : React Hooks natifs (pas de Redux/Zustand)
- **Validation** : ESLint avec configuration Next.js
- **Typage** : TypeScript strict mode activé

## 🚢 Déploiement

Le projet est prêt pour le déploiement sur :

- **Vercel** (recommandé pour Next.js)
- **Netlify**
- **Render**
- **Tout hébergeur supportant Node.js 18+**

### Déploiement rapide sur Vercel

```bash
# Installer Vercel CLI
npm i -g vercel

# Déployer
vercel
```

## 📄 Licence

Ce projet est fourni à titre d'exemple éducatif.

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou une pull request.

---

**Développé avec ❤️ et Next.js**
