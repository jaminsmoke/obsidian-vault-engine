---
tags:
  - composio
  - github-tool
slug: "GITHUB_MIGRATIONS_LIST_REPOS_FOR_ORG"
nombre: "Repositorios de una migración de organización"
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
  - "Repositorios de una migración de organización"
---

# Repositorios de una migración de organización

Tool `GITHUB_MIGRATIONS_LIST_REPOS_FOR_ORG` · lectura · Migraciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_MIGRATIONS_LIST_REPOS_FOR_ORG`
- **Familia**: Migraciones
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con el nombre del primer repositorio exportado
- **Limitaciones**: Responde 403 en `/orgs/SiberIA-Solutions/migrations/1/repositories` con el mismo aviso de autorización. Igual que su pareja de usuario, `migration_id` debe enviarse como texto.

Lista los repositorios que forman parte de una migración de organización.

Sin ejemplo: sin autorización para migraciones de organización no hay lista que mostrar.

