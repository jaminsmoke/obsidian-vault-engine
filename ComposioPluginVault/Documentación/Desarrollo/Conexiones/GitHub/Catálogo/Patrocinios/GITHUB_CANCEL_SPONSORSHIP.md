---
tags:
  - composio
  - github-tool
slug: "GITHUB_CANCEL_SPONSORSHIP"
nombre: "Cancelar un patrocinio"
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
  - "Cancelar un patrocinio"
---

# Cancelar un patrocinio

Tool `GITHUB_CANCEL_SPONSORSHIP` · escritura · Patrocinios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CANCEL_SPONSORSHIP`
- **Familia**: Patrocinios
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: la cuenta no tiene patrocinios. Hay que identificar al patrocinador **y** al patrocinado por node ID o por login; el esquema no marca ninguno obligatorio, pero sin esa pareja la mutación no resuelve.

Cancela un patrocinio activo por GraphQL.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CANCEL_SPONSORSHIP
label: Cancelar un patrocinio
description: Cancela un patrocinio activo por GraphQL.
submit: Cancelar patrocinio
result: notice
fields:
  - key: sponsorable_login
    label: "Patrocinado (login)"
    required: true
    default: "jaminsmoke"
  - key: sponsor_login
    label: "Patrocinador (login)"
  - key: sponsorable_id
    label: "Node ID del patrocinado"
  - key: sponsor_id
    label: "Node ID del patrocinador"
```

> [!warning] Escritura
> Termina el patrocinio de inmediato y deja de cobrarse; el historial se conserva. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
