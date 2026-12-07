---
tags:
  - composio
  - github-tool
slug: "GITHUB_MARK_A_THREAD_AS_READ"
nombre: "Marcar un hilo como leído"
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
  - "Marcar un hilo como leído"
---

# Marcar un hilo como leído

Tool `GITHUB_MARK_A_THREAD_AS_READ` · escritura · Actividad y feeds.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_MARK_A_THREAD_AS_READ`
- **Familia**: Actividad y feeds
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Solo cambia el estado de lectura de la notificación; el hilo sigue en la bandeja.

Marca como leída una notificación concreta de la cuenta autenticada.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_MARK_A_THREAD_AS_READ
label: Marcar un hilo como leído
description: Marca como leída una notificación concreta de la cuenta autenticada.
submit: Marcar como leído
result: notice
fields:
  - key: thread_id
    label: "ID del hilo"
    type: number
    required: true
```

> [!warning] Escritura
> Cambia el estado de la notificación en la cuenta autenticada. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
