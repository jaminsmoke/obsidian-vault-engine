---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_OUTSIDE_COLLABORATORS_FOR_AN_ORGANIZATION"
nombre: "Listar colaboradores externos"
familia: "Colaboradores e invitaciones"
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
  - "Listar colaboradores externos"
---

# Listar colaboradores externos

Tool `GITHUB_LIST_OUTSIDE_COLLABORATORS_FOR_AN_ORGANIZATION` · lectura · Colaboradores e invitaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_OUTSIDE_COLLABORATORS_FOR_AN_ORGANIZATION`
- **Familia**: Colaboradores e invitaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Necesita permiso de administración de la organización para ver la lista completa; `filter` permite quedarse con las cuentas sin 2FA.

Lista los colaboradores externos de una organización.

> [!note] Respuesta verificada
> En `SiberIA-Solutions` devuelve `{ "collaborators": [] }`: no hay colaboradores externos.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_LIST_OUTSIDE_COLLABORATORS_FOR_AN_ORGANIZATION
label: Listar colaboradores externos
description: Lista los colaboradores externos de una organización.
submit: Listar externos
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: filter
    label: "Filtro"
    type: select
    options:
      - "all"
      - "2fa_disabled"
      - "2fa_insecure"
    default: "all"
```
