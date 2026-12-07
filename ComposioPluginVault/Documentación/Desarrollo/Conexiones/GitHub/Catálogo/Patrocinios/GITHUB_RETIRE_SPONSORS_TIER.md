---
tags:
  - composio
  - github-tool
slug: "GITHUB_RETIRE_SPONSORS_TIER"
nombre: "Retirar un nivel de patrocinio"
familia: "Patrocinios"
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
  - "Retirar un nivel de patrocinio"
---

# Retirar un nivel de patrocinio

Tool `GITHUB_RETIRE_SPONSORS_TIER` · escritura · Patrocinios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_RETIRE_SPONSORS_TIER`
- **Familia**: Patrocinios
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: la cuenta no tiene niveles. Retirar impide **nuevos** patrocinios en ese nivel, pero los patrocinadores actuales siguen igual; no se puede volver a publicar.

Retira un nivel publicado para que no admita nuevos patrocinadores.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_RETIRE_SPONSORS_TIER
label: Retirar un nivel de patrocinio
description: Retira un nivel publicado para que no admita nuevos patrocinadores.
submit: Retirar nivel
result: notice
fields:
  - key: tier_id
    label: "Node ID del nivel"
    required: true
```

> [!warning] Escritura
> El nivel deja de aceptar altas nuevas y la decisión es irreversible; los patrocinios existentes continúan. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
