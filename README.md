# file-attente-intelligente
Application web intelligente de gestion des files d’attente sur place pour les communes et bureaux d’état civil : tickets numériques, appel par guichet, estimation du temps d’attente, notifications et tableau de bord.



## Problème

Dans les communes et bureaux d'état civil, les citoyens attendent longtemps sans savoir quand ils seront servis, et l'administration n'a aucune statistique sur l'affluence.

## Fonctionnalités

- Prise de ticket numérique (borne, QR code, web, mobile)
- Une file par service, avec gestion des priorités
- Appel des tickets par les agents de guichet
- Écran d'affichage en temps réel
- Notifications par e-mail et push (SMS en évolution)
- Estimation du temps d'attente
- Tableau de bord pour les responsables
- Administration des utilisateurs, services et guichets

## Acteurs

Citoyen, agent d'accueil, agent de guichet, responsable, administrateur.

## Design patterns

**Strategy** :  Politiques de file (FIFO, priorité) 
**Observer** : Notifications et écran d'affichage 
**State** : Cycle de vie du ticket 
**Factory Method** : Création des tickets et des notifications 
**Command** : Actions de l'agent (appeler, transférer, annuler) 

## Technologies

- **Backend :** Spring Boot (Java)
- **Frontend :** React, Vite, Tailwind CSS
- **Base de données :** PostgreSQL
- **Temps réel :** WebSocket (STOMP)
- **Sécurité :** Spring Security, JWT, BCrypt
- **Déploiement :** Docker, Docker Compose

## Démarrer avec Docker

Prérequis : Docker Desktop avec le moteur Linux et Docker Compose. Depuis la racine :

```powershell
docker compose up -d --build
```

Le frontend est accessible sur <http://localhost>, le backend sur <http://localhost:8080> et PostgreSQL sur le port `5432`. Le schéma et les comptes de démonstration sont initialisés automatiquement dans une nouvelle base ; le service `migrate` met aussi à niveau les colonnes d'état d'une base déjà créée. Les données persistent dans le volume `pgdata`.

Identifiants locaux de démonstration :

| Rôle | Identifiant | Mot de passe |
|---|---|---|
| Administrateur | `admin` | `admin123` |
| Agent de guichet | `guichet1` | `guichet123` |

Pour vérifier l'application après le démarrage :

```powershell
python scripts/smoke_test.py
```

Le test crée un ticket, ouvre le guichet 1, appelle le ticket et commence son traitement. Les identifiants et secrets fournis par défaut sont réservés au développement local. Avant tout déploiement, définissez `DB_PASSWORD` et `FILES_JWT_SECRET` avec des valeurs fortes et configurez `CORS_ALLOWED_ORIGINS` et `WEBSOCKET_ALLOWED_ORIGINS` avec les origines exactes du frontend.

Pour arrêter les conteneurs sans supprimer les données :

```powershell
docker compose down
```

