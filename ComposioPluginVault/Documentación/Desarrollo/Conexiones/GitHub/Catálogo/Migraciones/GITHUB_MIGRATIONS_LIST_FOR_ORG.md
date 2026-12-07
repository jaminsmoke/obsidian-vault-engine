---
tags:
  - composio
  - github-tool
slug: "GITHUB_MIGRATIONS_LIST_FOR_ORG"
nombre: "Migraciones de una organización"
familia: "Migraciones"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - fields
  - value
  - button
  - actions
  - form
bloque_incompatible:
  - list
  - table
  - chart
  - timeline
estado: "parcial"
aliases:
  - "Migraciones de una organización"
---

# Migraciones de una organización

Tool `GITHUB_MIGRATIONS_LIST_FOR_ORG` · lectura · Migraciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_MIGRATIONS_LIST_FOR_ORG`
- **Familia**: Migraciones
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con el estado de la primera migración de la organización
- **Limitaciones**: Responde 403 «Authorization failed. Please visit …/exporting-migration-data-from-githubcom» en `/orgs/SiberIA-Solutions/migrations`. El token no tiene `admin:org` y las migraciones de organización tampoco están disponibles en el plan actual.

Lista las migraciones de datos de una organización, con filtro `exclude` para omitir las ya completadas.

Sin ejemplo: la organización no puede consultar migraciones con el token actual.

