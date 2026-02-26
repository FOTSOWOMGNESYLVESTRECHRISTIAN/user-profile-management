# Faroty – User Profile Management

Application Next.js de gestion de profil utilisateur avec thème violet `#8352A5`.

## Structure du projet

```
user-profile-management/
├── app/
│   ├── layout.tsx              ← Layout racine (Header + Footer + Providers)
│   ├── page.tsx                ← Redirect vers /dashboard
│   ├── dashboard/
│   │   └── page.tsx            ← Tableau de bord
│   └── settings/
│       └── page.tsx            ← Page paramètres (5 onglets)
│
├── components/
│   ├── index.ts                ← Exports centralisés
│   ├── layout/
│   │   ├── header.tsx          ← Header fixe avec nav + avatar
│   │   └── footer.tsx          ← Footer sombre avec liens
│   ├── settings/
│   │   ├── profile-tab.tsx     ← Onglet Profil
│   │   ├── security-tab.tsx    ← Onglet Sécurité
│   │   ├── payment-tab.tsx     ← Onglet Paiement (Mobile Money)
│   │   ├── notifications-tab.tsx ← Onglet Notifications (7 options)
│   │   └── users-tab.tsx       ← Onglet Utilisateurs (invitations)
│   └── ui/
│       ├── button.tsx          ← Bouton multi-variantes
│       ├── input.tsx           ← Input avec icônes et états
│       ├── card.tsx            ← Card + CardHeader + SectionDivider
│       ├── badge.tsx           ← Badge coloré
│       ├── toggle.tsx          ← Toggle switch
│       ├── loading-spinner.tsx ← Spinner de chargement
│       ├── logo.tsx            ← Logo Faroty (à remplacer avec ton SVG)
│       └── toast.tsx           ← Système de toasts (sans dépendance)
│
├── hooks/
│   └── use-auth.tsx            ← Hook AuthProvider + mock user
│
├── styles/
│   └── globals.css             ← Variables CSS + Tailwind
│
└── tailwind.config.js          ← Config Tailwind thème violet
```

## Installation

```bash
# Copier les fichiers dans ton projet
# Puis installer les dépendances manquantes :
npm install lucide-react

# Lancer
npm run dev
```

## Personnalisation

### Logo
Dans `components/ui/logo.tsx`, remplace le `<path>` SVG placeholder
par le vrai chemin SVG de ton logo.

### Couleur principale
La couleur `#8352A5` est définie dans :
- `tailwind.config.js` → `colors.primary.DEFAULT`
- `styles/globals.css` → `--primary`

### Données utilisateur
Dans `hooks/use-auth.tsx`, remplace `MOCK_USER` par ton appel API réel.

## Fonctionnalités

| Onglet          | Fonctionnalités                                              |
|-----------------|--------------------------------------------------------------|
| Profil          | Avatar, nom, email, téléphone, pays, ville, bio (500 chars) |
| Sécurité        | Vérif email/phone, mot de passe, PIN 6 chiffres, KYC, suppression |
| Paiement        | Orange Money / MTN MoMo, ajout/suppression/principal        |
| Notifications   | 7 toggles : email, SMS (20 FCFA), activité, système         |
| Utilisateurs    | Invitation par email, rôles Admin/Modérateur, statut        |