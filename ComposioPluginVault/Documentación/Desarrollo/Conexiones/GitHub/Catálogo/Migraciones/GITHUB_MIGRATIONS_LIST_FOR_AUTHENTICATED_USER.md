---
tags:
  - composio
  - github-tool
slug: "GITHUB_MIGRATIONS_LIST_FOR_AUTHENTICATED_USER"
nombre: "Listar mis migraciones"
familia: "Migraciones"
tipo: "lectura"
bloque_recomendado:
  - form
bloque_compatible:
  - form
  - actions
  - button
  - value
bloque_incompatible:
  - fields
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Listar mis migraciones"
---

# Listar mis migraciones

Tool `GITHUB_MIGRATIONS_LIST_FOR_AUTHENTICATED_USER` · lectura · Migraciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_MIGRATIONS_LIST_FOR_AUTHENTICATED_USER`
- **Familia**: Migraciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Solo migraciones de la cuenta autenticada; las de organización necesitan otra tool y `admin:org`.

Lista las migraciones lanzadas por la cuenta autenticada.

> [!note] Respuesta verificada
> Devuelve `{ "details": [] }`: la cuenta no ha lanzado ninguna migración.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_MIGRATIONS_LIST_FOR_AUTHENTICATED_USER
label: Listar mis migraciones
description: Lista las migraciones lanzadas por la cuenta autenticada.
submit: Listar migraciones
result: notice
fields:
  - key: per_page
    label: "Resultados por página"
    type: number
    default: "30"
```
