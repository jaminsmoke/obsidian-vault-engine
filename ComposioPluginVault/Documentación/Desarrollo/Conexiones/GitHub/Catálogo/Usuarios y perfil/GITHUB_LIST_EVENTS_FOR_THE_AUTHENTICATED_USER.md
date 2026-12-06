---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_EVENTS_FOR_THE_AUTHENTICATED_USER"
nombre: "Actividad de la cuenta"
familia: "Usuarios y perfil"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - list
  - table
  - timeline
  - value
  - fields
  - button
  - actions
bloque_incompatible:
  - chart
estado: "completado"
aliases:
  - "Eventos de la cuenta"
---
# Actividad de la cuenta

Tool `GITHUB_LIST_EVENTS_FOR_THE_AUTHENTICATED_USER` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_EVENTS_FOR_THE_AUTHENTICATED_USER`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `list`, `table`, `timeline`, `value`, `fields`, `button`, `actions`
- **Recomendado**: `fields`
- **Datos verificados**: 30 eventos; el primero es `ReleaseEvent` en `jaminsmoke/obsidian-composio-tools` (2026-12-06).

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Feed de actividad del usuario autenticado, con tipo de evento, repositorio y fecha.

```composio
type: timeline
tool: GITHUB_LIST_EVENTS_FOR_THE_AUTHENTICATED_USER
label: "Actividad reciente"
path: "events"
limit: 10
item: "{{type}}"
subtitle: "{{repo.name}}"
datePath: "created_at"
refresh: open
args:
  username: "jaminsmoke"
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: list
tool: GITHUB_LIST_EVENTS_FOR_THE_AUTHENTICATED_USER
label: "Eventos en lista"
path: "events"
limit: 15
item: "{{type}} · {{repo.name}}"
refresh: open
args:
  username: "jaminsmoke"
```
