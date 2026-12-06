---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REPO_NOTIFICATIONS_FOR_AUTH_USER"
nombre: "List repository notifications for the authenticated user"
familia: "Notificaciones y social"
tipo: "lectura"
bloque_recomendado:
  - table
bloque_compatible:
  - value
  - list
  - table
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
  - timeline
estado: "completado"
aliases:
  - "Notificaciones del repositorio"
---

# Notificaciones del repositorio

Tool `GITHUB_LIST_REPO_NOTIFICATIONS_FOR_AUTH_USER` · lectura · Notificaciones y social.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REPO_NOTIFICATIONS_FOR_AUTH_USER`
- **Familia**: Notificaciones y social
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table` con asunto, motivo y fecha
- **Limitaciones**: `owner` y `repo` son obligatorios. La lista va en `notifications`; puede venir vacía.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

## Bandeja del repositorio

```composio
type: table
tool: GITHUB_LIST_REPO_NOTIFICATIONS_FOR_AUTH_USER
path: notifications
label: Notificaciones del repositorio
limit: 10
empty: Sin notificaciones en este repositorio.
refresh: manual
columns:
  - label: Asunto
    path: subject.title
  - label: Motivo
    path: reason
  - label: Actualizada
    path: updated_at
    format: relative
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  per_page: 10
```
