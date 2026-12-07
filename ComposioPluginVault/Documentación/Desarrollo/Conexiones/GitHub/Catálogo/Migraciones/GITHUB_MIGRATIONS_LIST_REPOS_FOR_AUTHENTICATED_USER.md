---
tags:
  - composio
  - github-tool
slug: "GITHUB_MIGRATIONS_LIST_REPOS_FOR_AUTHENTICATED_USER"
nombre: "Repositorios de una migración del usuario"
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
  - "Repositorios de una migración del usuario"
---

# Repositorios de una migración del usuario

Tool `GITHUB_MIGRATIONS_LIST_REPOS_FOR_AUTHENTICATED_USER` · lectura · Migraciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_MIGRATIONS_LIST_REPOS_FOR_AUTHENTICATED_USER`
- **Familia**: Migraciones
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con el nombre del primer repositorio exportado
- **Limitaciones**: `migration_id` viaja como texto: con `1` numérico la tool responde 400 «Input should be a valid string on parameter `migration_id`». Con `"1"` la API devuelve 404 en `/user/migrations/1/repositories` porque esa migración no existe.

Lista los repositorios incluidos en una migración concreta de la cuenta autenticada.

Sin ejemplo: no existe la migración `1` y la API responde 404.

