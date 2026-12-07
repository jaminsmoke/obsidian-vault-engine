---
tags:
  - composio
  - github-tool
slug: "GITHUB_USERS_DELETE_ISSUE_FIELD_FOR_AUTHENTICATED_USER"
nombre: "Borrar issue field propio"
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
  - "Borrar issue field propio"
---
# Borrar issue field propio

Tool `GITHUB_USERS_DELETE_ISSUE_FIELD_FOR_AUTHENTICATED_USER` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_USERS_DELETE_ISSUE_FIELD_FOR_AUTHENTICATED_USER`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Necesita el `issue_field_id` real; el tipo del argumento es numérico en esta variante.

Elimina un campo personalizado de issues de la cuenta autenticada.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_USERS_DELETE_ISSUE_FIELD_FOR_AUTHENTICATED_USER
label: "Borrar issue field propio"
description: "Elimina un campo personalizado de issues de la cuenta autenticada."
submit: Ejecutar
result: notice
fields:
  - key: issue_field_id
    label: "Id del campo"
    type: number
    required: true
    placeholder: "1234567890"
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Borra el campo propio y sus valores.
