# GRC CR - Architecture MVC

Ce projet est un squelette fullstack en architecture MVC.

## Backend - Spring Boot

```text
backend/src/main/java/com/grc/cr/
  config/        Configuration technique: securite, Keycloak, datasource
  controller/    Controllers REST
  dto/           Objets de transfert reserves aux futurs contrats API
  entity/        Entites JPA
  repository/    Interfaces Spring Data JPA sans requetes personnalisees
  service/       Services vides, reserves a la logique metier future
    impl/        Implementations futures des services
```

## Frontend - Angular

```text
frontend/src/app/
  core/          Auth, guards, interceptors, services transverses
  shared/        Components et models partages
  features/      Modules fonctionnels Angular
```

## Contraintes

- Pas de logique metier
- Pas de requetes SQL
- Pas de methodes de service
- Pas de validation
- Pas de design UI
