---
tags:
  - composio
  - github-tool
slug: "GITHUB_ORGS_CREATE_ISSUE_FIELD"
nombre: "Crear issue field de la organización"
familia: "Issues"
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
  - "Crear issue field de la organización"
---
# Crear issue field de la organización

Tool `GITHUB_ORGS_CREATE_ISSUE_FIELD` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ORGS_CREATE_ISSUE_FIELD`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Los issue fields están en vista previa y respondieron 404 en las organizaciones probadas. El formulario queda documentado sin ejecutar.

Crea un campo personalizado de issues para la organización, con tipo de dato y visibilidad.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ORGS_CREATE_ISSUE_FIELD
label: "Crear issue field de la organización"
description: "Crea un campo personalizado de issues para la organización, con tipo de dato y visibilidad."
submit: Ejecutar
result: notice
fields:
  - key: name
    label: "Nombre"
    required: true
    default: Impacto
  - key: data_type
    label: "Tipo de dato"
    type: select
    required: true
    default: single_select
    options:
      - "text"
      - "date"
      - "single_select"
      - "multi_select"
      - "number"
  - key: description
    label: "Descripción"
    placeholder: "Qué se ve afectado"
  - key: visibility
    label: "Visibilidad"
    type: select
    default: organization_members_only
    options:
      - "organization_members_only"
      - "all"
      - "restricted"
args:
  org: "SiberIA-Solutions"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
