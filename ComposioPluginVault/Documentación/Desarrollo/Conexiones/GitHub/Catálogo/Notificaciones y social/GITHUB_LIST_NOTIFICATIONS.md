---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_NOTIFICATIONS"
nombre: "List notifications for authenticated user"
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
  - "Notificaciones (todas)"
---

# Notificaciones (todas)

Tool `GITHUB_LIST_NOTIFICATIONS` · lectura · Notificaciones y social.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_NOTIFICATIONS`
- **Familia**: Notificaciones y social
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table` con asunto, repositorio y motivo
- **Limitaciones**: La lista va en `notifications`. `subject.url` es la URL de la API, no la web; no se enlaza. `per_page` admite hasta 50.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

## Bandeja

```composio
type: table
tool: GITHUB_LIST_NOTIFICATIONS
path: notifications
label: Notificaciones
limit: 10
empty: Sin notificaciones.
refresh: manual
columns:
  - label: Asunto
    path: subject.title
  - label: Repo
    path: repository.full_name
  - label: Motivo
    path: reason
  - label: Actualizada
    path: updated_at
    format: relative
args:
  per_page: 10
```

## Solo no leídas y participantes

```composio
type: list
tool: GITHUB_LIST_NOTIFICATIONS
path: notifications
label: Menciones pendientes
item: "{{subject.title}}"
subtitle: "{{repository.full_name}} · {{reason}}"
limit: 5
empty: Sin notificaciones pendientes.
refresh: manual
args:
  all: false
  participating: true
  per_page: 5
```
