---
tags:
  - composio
  - github-tool
slug: "GITHUB_ADD_SUB_ISSUE"
nombre: "Añadir sub-issue (GraphQL)"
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
  - "Añadir sub-issue (GraphQL)"
---
# Añadir sub-issue (GraphQL)

Tool `GITHUB_ADD_SUB_ISSUE` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ADD_SUB_ISSUE`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Necesita los `node_id` de los dos issues, no sus números. Los valores por defecto son los del issues #1 y #2 de `hibernation-harness`.

Convierte un issue en sub-issue de otro usando los node_id de GraphQL.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ADD_SUB_ISSUE
label: "Añadir sub-issue (GraphQL)"
description: "Convierte un issue en sub-issue de otro usando los node_id de GraphQL."
submit: Ejecutar
result: notice
fields:
  - key: issue_id
    label: "Node id del padre"
    required: true
    default: I_kwDOWDqMks8AAAABkaAGlw
  - key: sub_issue_id
    label: "Node id del sub-issue"
    required: true
    default: I_kwDOWDqMks8AAAABkaAJKA
  - key: sub_issue_url
    label: "URL del sub-issue"
    placeholder: "https://github.com/jaminsmoke/hibernation-harness/issues/2"
  - key: replace_parent
    label: "Quitar el padre anterior"
    type: checkbox
    default: false
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
