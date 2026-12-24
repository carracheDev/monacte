# MonActe

MonActe est une démonstration fictive d’un parcours de démarche en ligne. Elle n’est affiliée à aucun organisme public et ne délivre aucun acte, certificat ni document officiel.

## Prérequis

- Node.js 22 ou supérieur
- npm

## Lancer le projet

```bash
cd MonActe
npm install
npm run dev
```

Ouvrir ensuite `http://localhost:3000`.

## Fausse API locale

Les demandes sont gérées en TypeScript dans `src/lib/mockApi.ts`. Les données sont fictives, stockées dans le `localStorage` du navigateur et simulées avec un délai de réponse. Aucun serveur backend, compte, mot de passe, SMS, e-mail ou paiement n’est utilisé. Le bouton « Réinitialiser la démo » restaure les données de départ.

## Vérifications

```bash
npm run test
npm run lint
npm run build
```

## Déploiement

Déployer l’application Next.js sur un hébergeur compatible Node.js, par exemple Vercel. Il n’y a pas d’API séparée à déployer. Ne saisissez aucune donnée réelle et n’ajoutez aucun secret au code client.
# monacte
