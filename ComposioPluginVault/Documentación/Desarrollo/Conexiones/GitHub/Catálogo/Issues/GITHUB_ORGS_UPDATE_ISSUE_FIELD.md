---
tags:
  - composio
  - github-tool
slug: "GITHUB_ORGS_UPDATE_ISSUE_FIELD"
nombre: "Actualizar issue field de la organización"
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
  - "Actualizar issue field de la organización"
---
# Actualizar issue field de la organización

Tool `GITHUB_ORGS_UPDATE_ISSUE_FIELD` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ORGS_UPDATE_ISSUE_FIELD`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Necesita el `issue_field_id`; la API de issue fields devolvió 404 en las organizaciones probadas.

Cambia nombre, descripción u opciones de un campo personalizado de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ORGS_UPDATE_ISSUE_FIELD
label: "Actualizar issue field de la organización"
description: "Cambia nombre, descripción u opciones de un campo personalizado de la organización."
submit: Ejecutar
result: notice
fields:
  - key: issue_field_id
    label: "Id del campo"
    required: true
    placeholder: "IF_kwDO..."
  - key: name
    label: "Nombre"
    placeholder: "Impacto"
  - key: description
    label: "Descripción"
    placeholder: "Qué se ve afectado"
  - key: visibility
    label: "Visibilidad"
    type: select
    options:
      - "organization_members_only"
      - "all"
      - "restricted"
args:
  org: "SiberIA-Solutions"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
