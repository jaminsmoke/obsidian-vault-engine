---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_SPONSORSHIP"
nombre: "Patrocinar a alguien"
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
  - "Patrocinar a alguien"
---

# Patrocinar a alguien

Tool `GITHUB_CREATE_SPONSORSHIP` · escritura · Patrocinios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_SPONSORSHIP`
- **Familia**: Patrocinios
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y la cuenta no tiene patrocinios. Es una mutación GraphQL: hace falta el login del patrocinado y el importe en **dólares**; `is_recurring` decide si se cobra cada mes o una vez.

Inicia o reactiva un patrocinio mensual o único por GitHub Sponsors.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_SPONSORSHIP
label: Patrocinar a alguien
description: Inicia o reactiva un patrocinio mensual o único por GitHub Sponsors.
submit: Patrocinar
result: notice
fields:
  - key: sponsorable_login
    label: "Patrocinado (login)"
    required: true
    default: "jaminsmoke"
  - key: amount
    label: "Importe en dólares"
    type: number
    required: true
    default: "5"
  - key: is_recurring
    label: "Mensual"
    type: checkbox
    default: "true"
  - key: privacy_level
    label: "Privacidad"
    type: select
    options:
      - PRIVATE
      - PUBLIC
    default: "PRIVATE"
```

> [!danger] Escritura con cargo
> Compromete un pago real con la tarjeta de la cuenta; con `is_recurring` se repite cada mes hasta cancelarlo. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
