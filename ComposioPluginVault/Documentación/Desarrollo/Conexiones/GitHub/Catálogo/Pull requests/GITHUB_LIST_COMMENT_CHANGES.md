---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_COMMENT_CHANGES"
nombre: "List comment changes"
familia: "Pull requests"
tipo: "lectura"
bloque_recomendado:
  - table
bloque_compatible:
  - table
  - list
  - value
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
  - timeline
estado: "completado"
aliases:
  - "Cambios de comentarios de una organización"
---

# Cambios de comentarios de una organización

Tool `GITHUB_LIST_COMMENT_CHANGES` · lectura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_COMMENT_CHANGES`
- **Familia**: Revisión
- **Bloques compatibles**: `table`, `list`, `value`, `button`, `actions`, `form`
- **Recomendado**: `table` con evento, actor y fecha
- **Limitaciones**: Solo lee. Es un informe de auditoría por organización, no un listado de comentarios de un PR concreto; la respuesta agrupa los eventos en `comment_events`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: table
tool: GITHUB_LIST_COMMENT_CHANGES
path: comment_events
label: Cambios de comentarios
limit: 20
empty: Sin cambios de comentarios.
refresh: manual
columns:
  - label: Evento
    path: event
  - label: Actor
    path: actor.login
  - label: Fecha
    path: created_at
    format: relative
args:
  org: SiberIA-Solutions
  per_page: 20
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_LIST_COMMENT_CHANGES
label: Cambios de comentarios
submit: Consultar
fields:
- key: per_page
  label: Resultados
  type: number
  default: 20
args:
  org: SiberIA-Solutions
```
