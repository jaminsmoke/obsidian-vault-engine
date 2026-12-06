---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_SPONSORABLES"
nombre: "List Sponsorable Users and Organizations"
familia: "Patrocinios"
tipo: "lectura"
estado: "parcial"
aliases:
  - "Patrocinables"
---

# Patrocinables

Tool `GITHUB_LIST_SPONSORABLES` · lectura · Patrocinios.

Parte de [[GitHub]].

## Ficha

- **Estado**: parcial, pendiente de un token con `read:org`
- **Limitación**: La consulta GraphQL respondió que el token actual no tiene el scope `read:org`, necesario para leer `login`, `name`, `id`, `avatarUrl`, `url` y `description` de los patrocinables. Con los scopes actuales (`repo`, `user`, `notifications`, etc.) no se puede construir un ejemplo reproducible.
- **Alternativa**: Añadir `read:org` al token de GitHub y volver a probar. Mientras tanto, la ficha queda sin bloque de ejemplo.

## Pendiente

La tool existe y acepta `first`, `after`, `last`, `before`, `ecosystem`, `only_dependencies` y ordenación. Se cerrará cuando el token tenga el scope necesario y devuelva una lista real.
