---
tags:
  - composio
  - github-tool
slug: "GITHUB_MARK_NOTIFICATIONS_AS_READ"
nombre: "Marcar notificaciones como leídas"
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
  - "Marcar notificaciones como leídas"
---

# Marcar notificaciones como leídas

Tool `GITHUB_MARK_NOTIFICATIONS_AS_READ` · escritura · Notificaciones y social.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_MARK_NOTIFICATIONS_AS_READ`
- **Familia**: Notificaciones y social
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Con `read` desmarcado se marcan como **no leídas**. `last_read_at` acepta una fecha ISO-8601 y afecta solo a lo actualizado hasta ese momento.

Marca todas las notificaciones como leídas o no leídas.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_MARK_NOTIFICATIONS_AS_READ
label: Marcar notificaciones como leídas
description: Marca todas las notificaciones como leídas o no leídas.
submit: Marcar leídas
result: notice
fields:
  - key: read
    label: "Marcar como leídas"
    type: checkbox
    required: true
    default: "true"
  - key: last_read_at
    label: "Hasta la fecha"
```

> [!warning] Escritura
> Cambia el estado de lectura de toda la bandeja; con la fecha se limita el alcance. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
