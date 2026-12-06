---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_NOTIFICATIONS_FOR_THE_AUTHENTICATED_USER"
nombre: "List notifications for the authenticated user (Deprecated)"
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
  - "Notificaciones"
---

# Notificaciones

Tool `GITHUB_LIST_NOTIFICATIONS_FOR_THE_AUTHENTICATED_USER` · lectura · Notificaciones y social.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_NOTIFICATIONS_FOR_THE_AUTHENTICATED_USER`
- **Familia**: Actividad
- **Bloques compatibles**: `table`, `list`, `button`, `actions`
- **Recomendado**: `table` sin enlace
- **Limitaciones**: `subject.url` es la URL de la API, no la web, por eso no se enlaza. La lista va en `notifications`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.


```composio
type: table
tool: GITHUB_LIST_NOTIFICATIONS_FOR_THE_AUTHENTICATED_USER
path: notifications
label: Notificaciones
limit: 10
empty: Sin notificaciones.
refresh: manual
columns:
  - label: Asunto
    path: subject.title
  - label: Tipo
    path: subject.type
  - label: Motivo
    path: reason
  - label: Repo
    path: repository.full_name
  - label: Actualizada
    path: updated_at
    format: date
args:
  per_page: 10
```

El enlace `subject.url` es la URL de la API, no la web; por eso la tabla no enlaza.

## Ejemplo compatible

Acción alternativa para la misma tool.

```composio
type: actions
label: Acción compatible
description: Ejecuta la tool desde un botón.
buttons:
  - label: Ejecutar
    tool: GITHUB_LIST_NOTIFICATIONS_FOR_THE_AUTHENTICATED_USER
    result: notice
```
