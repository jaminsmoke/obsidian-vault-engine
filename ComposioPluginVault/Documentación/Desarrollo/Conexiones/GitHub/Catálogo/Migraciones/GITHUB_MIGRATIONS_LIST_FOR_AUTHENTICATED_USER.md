---
tags:
  - composio
  - github-tool
slug: "GITHUB_MIGRATIONS_LIST_FOR_AUTHENTICATED_USER"
nombre: "Migraciones del usuario autenticado"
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
  - "Migraciones del usuario autenticado"
---

# Migraciones del usuario autenticado

Tool `GITHUB_MIGRATIONS_LIST_FOR_AUTHENTICATED_USER` · lectura · Migraciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_MIGRATIONS_LIST_FOR_AUTHENTICATED_USER`
- **Familia**: Migraciones
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con el estado de la primera migración
- **Limitaciones**: Devuelve `details: []`: la cuenta `jaminsmoke` no ha lanzado ninguna migración de usuario.

Lista las migraciones de datos iniciadas por la cuenta autenticada, con su estado y los repositorios incluidos.

Sin ejemplo: la cuenta no tiene migraciones y la lista llega vacía.

