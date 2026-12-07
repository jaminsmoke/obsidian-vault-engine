---
tags:
  - composio
  - github-tool
slug: "GITHUB_CAMPAIGNS_LIST_ORG_CAMPAIGNS"
nombre: "Listar campañas de seguridad"
familia: "Campañas de seguridad"
tipo: "lectura"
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
  - "Listar campañas de seguridad"
---

# Listar campañas de seguridad

Tool `GITHUB_CAMPAIGNS_LIST_ORG_CAMPAIGNS` · lectura · Campañas de seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CAMPAIGNS_LIST_ORG_CAMPAIGNS`
- **Familia**: Campañas de seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Requiere administración de la organización; `sort`, `state` y `direction` ordenan y filtran la lista.

Lista las campañas de seguridad de una organización.

> [!note] Respuesta verificada
> En `SiberIA-Solutions` devuelve `{ "details": [] }`: la organización no tiene campañas.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CAMPAIGNS_LIST_ORG_CAMPAIGNS
label: Listar campañas de seguridad
description: Lista las campañas de seguridad de una organización.
submit: Listar campañas
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: state
    label: "Estado"
    type: select
    options:
      - "open"
      - "closed"
```
