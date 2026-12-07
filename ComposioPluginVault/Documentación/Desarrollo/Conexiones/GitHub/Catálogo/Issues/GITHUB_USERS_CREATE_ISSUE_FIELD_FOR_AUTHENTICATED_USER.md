---
tags:
  - composio
  - github-tool
slug: "GITHUB_USERS_CREATE_ISSUE_FIELD_FOR_AUTHENTICATED_USER"
nombre: "Crear issue field propio"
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
  - "Crear issue field propio"
---
# Crear issue field propio

Tool `GITHUB_USERS_CREATE_ISSUE_FIELD_FOR_AUTHENTICATED_USER` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_USERS_CREATE_ISSUE_FIELD_FOR_AUTHENTICATED_USER`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. La variante de usuario respondió vacía en la lectura; crear campos exige que la función esté disponible para la cuenta.

Crea un campo personalizado de issues para la cuenta autenticada.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_USERS_CREATE_ISSUE_FIELD_FOR_AUTHENTICATED_USER
label: "Crear issue field propio"
description: "Crea un campo personalizado de issues para la cuenta autenticada."
submit: Ejecutar
result: notice
fields:
  - key: name
    label: "Nombre"
    required: true
    default: Severidad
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
    placeholder: "Cuánto duele"
  - key: visibility
    label: "Visibilidad"
    type: select
    default: restricted
    options:
      - "restricted"
      - "all"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
