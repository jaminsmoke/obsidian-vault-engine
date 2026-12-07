---
tags:
  - composio
  - github-tool
slug: "GITHUB_MARK_A_THREAD_AS_DONE"
nombre: "Marcar un hilo como terminado"
familia: "Actividad y feeds"
tipo: "escritura"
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
  - "Marcar un hilo como terminado"
---

# Marcar un hilo como terminado

Tool `GITHUB_MARK_A_THREAD_AS_DONE` · escritura · Actividad y feeds.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_MARK_A_THREAD_AS_DONE`
- **Familia**: Actividad y feeds
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `thread_id` es el id numérico de la notificación, no el número de issue o PR. Archivar un hilo lo saca de la bandeja; se puede volver a abrir desde Notificaciones.

Archiva un hilo de notificaciones marcándolo como terminado y leído.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_MARK_A_THREAD_AS_DONE
label: Marcar un hilo como terminado
description: Archiva un hilo de notificaciones marcándolo como terminado y leído.
submit: Marcar como terminado
result: notice
fields:
  - key: thread_id
    label: "ID del hilo"
    type: number
    required: true
```

> [!warning] Escritura
> Archiva la notificación de la cuenta autenticada; no afecta al issue ni al PR. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
