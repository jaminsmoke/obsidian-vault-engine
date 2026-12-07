---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_SPONSORS_TIER"
nombre: "Crear un nivel de patrocinio"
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
  - "Crear un nivel de patrocinio"
---

# Crear un nivel de patrocinio

Tool `GITHUB_CREATE_SPONSORS_TIER` · escritura · Patrocinios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_SPONSORS_TIER`
- **Familia**: Patrocinios
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: la cuenta no tiene perfil de Sponsors. Es GraphQL y usa el **node ID** del patrocinado (`sponsorable_id`), no el login; el nivel se crea en **borrador** hasta publicarlo.

Crea un nivel de pago de GitHub Sponsors para un perfil.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_SPONSORS_TIER
label: Crear un nivel de patrocinio
description: Crea un nivel de pago de GitHub Sponsors para un perfil.
submit: Crear nivel
result: notice
fields:
  - key: sponsorable_id
    label: "Node ID del perfil"
    required: true
  - key: amount
    label: "Importe mensual en dólares"
    type: number
    required: true
    default: "5"
  - key: description
    label: "Descripción"
    type: textarea
    required: true
    default: "Apoyo mensual al proyecto"
```

> [!warning] Escritura
> El nivel nace en borrador y no es visible hasta publicarlo. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
