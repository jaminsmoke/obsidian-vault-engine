---
tags:
  - composio
  - github-tool
slug: "GITHUB_UNSTAR_REPOSITORY"
nombre: "Quitar la estrella de un repositorio"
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
  - "Quitar la estrella de un repositorio"
---

# Quitar la estrella de un repositorio

Tool `GITHUB_UNSTAR_REPOSITORY` · escritura · Notificaciones y social.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UNSTAR_REPOSITORY`
- **Familia**: Notificaciones y social
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Solo quita la estrella de la cuenta autenticada; el repositorio debe estar destacado por ella.

Elimina la estrella de la cuenta autenticada en un repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UNSTAR_REPOSITORY
label: Quitar la estrella de un repositorio
description: Elimina la estrella de la cuenta autenticada en un repositorio.
submit: Quitar estrella
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "obsidian-composio-tools"
```

> [!warning] Escritura
> Retira el repositorio de tus destacados; es reversible volviendo a darla. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
