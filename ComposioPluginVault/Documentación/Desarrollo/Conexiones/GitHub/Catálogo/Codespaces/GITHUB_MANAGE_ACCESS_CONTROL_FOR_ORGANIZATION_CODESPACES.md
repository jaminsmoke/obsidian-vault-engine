---
tags:
  - composio
  - github-tool
slug: "GITHUB_MANAGE_ACCESS_CONTROL_FOR_ORGANIZATION_CODESPACES"
nombre: "Definir quién usa Codespaces"
familia: "Codespaces"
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
  - "Definir quién usa Codespaces"
---

# Definir quién usa Codespaces

Tool `GITHUB_MANAGE_ACCESS_CONTROL_FOR_ORGANIZATION_CODESPACES` · escritura · Codespaces.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_MANAGE_ACCESS_CONTROL_FOR_ORGANIZATION_CODESPACES`
- **Familia**: Codespaces
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`. La política es de toda la organización; `selected_usernames` va en `args` y solo aplica con `selected_members`.

Define la política de acceso a Codespaces de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_MANAGE_ACCESS_CONTROL_FOR_ORGANIZATION_CODESPACES
label: Definir quién usa Codespaces
description: Define la política de acceso a Codespaces de la organización.
submit: Guardar política
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: visibility
    label: "Política"
    type: select
    options:
      - disabled
      - selected_members
      - all_members
      - all_members_and_outside_collaborators
    required: true
    default: "selected_members"
args:
  selected_usernames:
    - jaminsmoke
```

> [!warning] Escritura
> `disabled` corta Codespaces a toda la organización; `all_members` lo abre a todos y cambia a quién se factura. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
