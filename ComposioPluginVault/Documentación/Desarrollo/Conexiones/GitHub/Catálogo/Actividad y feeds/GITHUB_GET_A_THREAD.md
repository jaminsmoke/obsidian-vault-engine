---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_A_THREAD"
nombre: "Get a thread"
familia: "Actividad y feeds"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - value
  - fields
  - button
  - actions
  - form
bloque_incompatible:
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Hilo de notificaciones"
---

# Hilo de notificaciones

Tool `GITHUB_GET_A_THREAD` · lectura · Actividad y feeds.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_A_THREAD`
- **Familia**: Actividad y feeds
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` con asunto, repositorio y motivo
- **Limitaciones**: `thread_id` es obligatorio y se obtiene de `notifications[].id`. Si el hilo no existe o no tienes acceso, la tool devuelve error.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

## Resumen

```composio
type: fields
tool: GITHUB_GET_A_THREAD
label: Hilo
refresh: manual
props:
  - path: id
    label: ID
  - path: reason
    label: Motivo
  - path: subject.title
    label: Asunto
  - path: repository.full_name
    label: Repositorio
  - path: updated_at
    label: Actualizado
    format: date
args:
  thread_id: 27864427787
```

## Asunto

```composio
type: value
tool: GITHUB_GET_A_THREAD
path: subject.title
label: Asunto
refresh: manual
args:
  thread_id: 27864427787
```
