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
- **Base de données :** Oracle Database (19c ou plus)
- **Temps réel :** WebSocket (STOMP)
- **Sécurité :** Spring Security, JWT, BCrypt
- **Déploiement :** Docker, Docker Compose

## Préparer Oracle

Oracle est une base externe au projet Docker Compose. Créez une PDB et exécutez les scripts depuis un client Oracle :

1. Connectez-vous avec un compte administrateur à la PDB et exécutez `database/oracle/01_utilisateur.sql` après avoir remplacé le mot de passe d’exemple.
2. Connectez-vous comme `files_attente`, puis exécutez `database/oracle/schema.sql`.
3. En développement uniquement, exécutez `database/oracle/donnees_demo.sql` pour charger les services et comptes de démonstration.

Si la base a déjà été créée avec l’ancien schéma, exécutez `database/oracle/migrate_etat_length.sql` comme `files_attente` avant de redémarrer le backend. Ne relancez pas `schema.sql` sur une base existante.

## Démarrer avec Docker

Prérequis : Docker Desktop avec le moteur Linux, Docker Compose et une instance Oracle accessible depuis les conteneurs. Depuis la racine, configurez les variables puis démarrez l’application :

```powershell
$env:DB_URL = "jdbc:oracle:thin:@//host.docker.internal:1521/FREEPDB1"
$env:DB_USER = "files_attente"
$env:DB_PASSWORD = "<mot-de-passe-du-schema>"
$env:FILES_JWT_SECRET = "<secret-aleatoire-d-au-moins-32-caracteres>"
docker compose up -d --build
```

L’adresse `host.docker.internal` convient à Docker Desktop lorsque Oracle tourne sur la machine hôte ; adaptez `DB_URL` si Oracle est hébergé ailleurs. Pour lancer le backend directement sur la machine plutôt que dans Docker, utilisez généralement `localhost` dans l’URL JDBC.

Le frontend est accessible sur <http://localhost> et le backend sur <http://localhost:8080>. Compose ne crée ni ne modifie la base Oracle : le schéma doit être installé avant le démarrage du backend.

Identifiants locaux de démonstration :

| Rôle | Identifiant | Mot de passe |
|---|---|---|
| Administrateur | `admin` | `Demo1234!` |
| Agent de guichet | `guichet1` | `Demo1234!` |

Pour vérifier l’application après le démarrage :

```powershell
python scripts/smoke_test.py
```

Le test crée un ticket, ouvre le guichet 1, appelle le ticket et commence son traitement. Les identifiants de démonstration sont réservés au développement local. Avant tout déploiement, configurez des secrets forts ainsi que `CORS_ALLOWED_ORIGINS` et `WEBSOCKET_ALLOWED_ORIGINS` avec les origines exactes du frontend.

Pour arrêter les conteneurs :

```powershell
docker compose down
```

