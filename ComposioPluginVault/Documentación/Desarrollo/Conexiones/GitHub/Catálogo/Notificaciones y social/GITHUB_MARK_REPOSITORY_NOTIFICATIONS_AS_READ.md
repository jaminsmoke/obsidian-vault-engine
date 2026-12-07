---
tags:
  - composio
  - github-tool
slug: "GITHUB_MARK_REPOSITORY_NOTIFICATIONS_AS_READ"
nombre: "Marcar leídas las de un repositorio"
familia: "Notificaciones y social"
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
  - "Marcar leídas las de un repositorio"
---

# Marcar leídas las de un repositorio

Tool `GITHUB_MARK_REPOSITORY_NOTIFICATIONS_AS_READ` · escritura · Notificaciones y social.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_MARK_REPOSITORY_NOTIFICATIONS_AS_READ`
- **Familia**: Notificaciones y social
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Solo afecta a las notificaciones de ese repositorio; `last_read_at` deja intactas las actualizadas después de la fecha.

Marca como leídas las notificaciones de un repositorio concreto.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_MARK_REPOSITORY_NOTIFICATIONS_AS_READ
label: Marcar leídas las de un repositorio
description: Marca como leídas las notificaciones de un repositorio concreto.
submit: Marcar leídas
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "PersonalBar"
  - key: last_read_at
    label: "Hasta la fecha"
```

> [!warning] Escritura
> Vacía de la bandeja las notificaciones de ese repositorio. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
