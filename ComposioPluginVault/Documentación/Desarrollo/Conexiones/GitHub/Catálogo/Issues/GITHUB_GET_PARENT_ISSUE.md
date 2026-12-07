---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_PARENT_ISSUE"
nombre: "Ver el issue padre de un sub-issue"
familia: "Issues"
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
  - "Ver el issue padre de un sub-issue"
---

# Ver el issue padre de un sub-issue

Tool `GITHUB_GET_PARENT_ISSUE` · lectura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_PARENT_ISSUE`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Solo responde con datos si el issue es sub-issue de otro; en un issue suelto la API contesta 404 «No parent issue found».

Devuelve el issue padre cuando el issue indicado es un sub-issue.

> [!note] Respuesta verificada
> En un issue hijo del repositorio de prueba devuelve `parent_issue` con `number: 1`, `title: "Issue padre"` y `author_association: "OWNER"`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_GET_PARENT_ISSUE
label: Ver el issue padre de un sub-issue
description: Devuelve el issue padre cuando el issue indicado es un sub-issue.
submit: Ver padre
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "obsidian-composio-tools"
  - key: issue_number
    label: "Número del issue"
    type: number
    required: true
    default: 1
```
