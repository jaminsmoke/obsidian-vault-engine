---
tags:
  - composio
  - github-tool
slug: "GITHUB_USERS_UPDATE_ISSUE_FIELD_FOR_AUTHENTICATED_USER"
nombre: "Actualizar issue field propio"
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
  - "Actualizar issue field propio"
---
# Actualizar issue field propio

Tool `GITHUB_USERS_UPDATE_ISSUE_FIELD_FOR_AUTHENTICATED_USER` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_USERS_UPDATE_ISSUE_FIELD_FOR_AUTHENTICATED_USER`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Necesita el `issue_field_id` de un campo propio existente.

Cambia nombre, descripción u opciones de un campo personalizado propio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_USERS_UPDATE_ISSUE_FIELD_FOR_AUTHENTICATED_USER
label: "Actualizar issue field propio"
description: "Cambia nombre, descripción u opciones de un campo personalizado propio."
submit: Ejecutar
result: notice
fields:
  - key: issue_field_id
    label: "Id del campo"
    required: true
    placeholder: "IF_kwDO..."
  - key: name
    label: "Nombre"
    placeholder: "Severidad"
  - key: description
    label: "Descripción"
  - key: visibility
    label: "Visibilidad"
    type: select
    options:
      - "restricted"
      - "all"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
