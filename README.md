# MonActe

**Concept d’interface pour une démarche administrative en ligne**, réalisé comme projet de portfolio. L’application illustre le parcours d’un usager qui crée et suit une demande, ainsi que celui d’un agent qui la traite.

> **Démo fictive, sans affiliation à l’ANIP ni à l’État béninois. Aucune démarche réelle n’est effectuée et aucun acte ou document officiel n’est délivré. N’entrez aucune donnée réelle.**

**Démo en ligne :** [monacte.vercel.app](https://monacte.vercel.app/)

## Le projet

MonActe explore une expérience claire et responsive pour deux rôles : l’usager et l’agent. Les parcours et besoins présentés sont des **hypothèses de conception**; ils n’ont pas été validés par des tests utilisateurs et ne constituent pas un service public.

### Parcours usager

- Parcourir les démarches fictives et sélectionner un type d’acte.
- Compléter un formulaire prérempli avec des données d’exemple, modifiables et validées.
- Consulter une confirmation et suivre une demande par sa référence de démonstration.

### Espace agent

- Parcourir et filtrer les demandes de démonstration.
- Consulter le détail et l’historique d’une demande.
- Faire évoluer son statut et observer les compteurs et graphiques associés.

### Parcours rapide — environ 2 minutes

1. Depuis **Démarches**, créez une demande fictive et notez sa référence.
2. Ouvrez l’**Espace agent**, retrouvez la demande et modifiez son statut.
3. Revenez au **Suivi** pour constater l’évolution.
4. Utilisez **Réinitialiser la démo** pour restaurer les données initiales.

## Choix techniques

- **Next.js App Router**, **React** et **TypeScript**.
- **Tailwind CSS** pour les styles responsive.
- **React Hook Form** et **Zod** pour la saisie et la validation.
- **Recharts** pour les graphiques et **Lucide React** pour les icônes.
- Service asynchrone simulé en TypeScript; demandes de démonstration conservées dans le `localStorage` du navigateur.
- **Vitest** et **Testing Library** pour les tests; **ESLint** pour l’analyse statique.

L’application n’utilise **aucun backend**. Les données ne sont partagées qu’au sein du navigateur utilisé pour la démonstration.

## Démarrer en local

**Prérequis :** Node.js 22 ou supérieur et npm.

```bash
git clone https://github.com/carracheDev/monacte.git
cd monacte
npm install
npm run dev
```

Ouvrez ensuite [http://localhost:3000](http://localhost:3000).

### Vérifications

```bash
npm run test
npm run lint
npm run build
```

## Limites et sécurité de la démo

- Les noms, références, coordonnées et demandes sont fictifs.
- N’utilisez pas de données personnelles ou réelles.
- L’espace agent est accessible sans authentification : il ne convient pas à un usage réel.
- Il n’y a ni backend, ni paiement, ni envoi d’e-mail ou de SMS.
- Aucun acte, certificat ou document officiel n’est généré, téléchargeable ou imprimable.
- Le projet ne représente ni l’ANIP ni une administration publique.

## Auteur

**SODJINO J. Carrache** · [LinkedIn](URL_DE_VOTRE_PROFIL) · [Portfolio](URL_DE_VOTRE_PORTFOLIO)
