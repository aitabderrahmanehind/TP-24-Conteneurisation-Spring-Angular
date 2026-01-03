# 🏠 Smart Home System (Spring + Angular + Docker)

## 📌 Description
Une application complète de gestion d'appareils connectés (IoT), conteneurisée avec Docker.

- **Backend** : Spring Boot 3 (API REST, Spring Data JPA, PostgreSQL)
- **Frontend** : Angular 16 (PrimeNG, Tailwind CSS)
- **Infrastructure** : Docker Compose

## 🚀 Fonctionnalités
- Gestion des appareils (Ajout, Modification, Suppression)
- Contrôle d'état (ON/OFF) via l'interface
- Catégorisation des équipements
- Stockage des images en base de données

## 🛠️ Stack Technique
- **Java 17** & **Spring Boot**
- **Angular 16**
- **PostgreSQL**
- **Docker** & **Docker Compose**

## 🐳 Installation et Démarrage

1. Assurez-vous d'avoir Docker Desktop installé et lancé.
2. À la racine du projet, lancez :
   ```bash
   docker-compose up --build
   ```
3. Accédez à l'application :
   - Frontend : `http://localhost:4200`
   - Backend API : `http://localhost:8085`

## 📸 Aperçus

**Interface Principale :**
![Dashboard](dashboard_view.png)

**Architecture Docker :**
![Architecture](docker_architecture.png)
