---
tags:
  - composio
  - github-tool
slug: "GITHUB_USERS_DELETE_ISSUE_TYPE_FOR_AUTHENTICATED_USER"
nombre: "Borrar tipo de issue propio"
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
  - "Borrar tipo de issue propio"
---
# Borrar tipo de issue propio

Tool `GITHUB_USERS_DELETE_ISSUE_TYPE_FOR_AUTHENTICATED_USER` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_USERS_DELETE_ISSUE_TYPE_FOR_AUTHENTICATED_USER`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Necesita el `issue_type_id` real; borrar `Bug` o `Feature` deja esos tipos sin usar.

Elimina un tipo de issue de los repositorios personales.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_USERS_DELETE_ISSUE_TYPE_FOR_AUTHENTICATED_USER
label: "Borrar tipo de issue propio"
description: "Elimina un tipo de issue de los repositorios personales."
submit: Ejecutar
result: notice
fields:
  - key: issue_type_id
    label: "Id del tipo"
    required: true
    placeholder: "IT_kwDOBM87Yc4PEjxJ"
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Borra el tipo de la cuenta. Los issues que lo usaban pierden esa clasificación.
