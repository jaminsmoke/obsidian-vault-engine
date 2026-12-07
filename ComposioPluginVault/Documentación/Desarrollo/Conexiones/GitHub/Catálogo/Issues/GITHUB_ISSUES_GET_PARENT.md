---
tags:
  - composio
  - github-tool
slug: "GITHUB_ISSUES_GET_PARENT"
nombre: "Ver el padre de un sub-issue (variante)"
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
  - "Ver el padre de un sub-issue (variante)"
---

# Ver el padre de un sub-issue (variante)

Tool `GITHUB_ISSUES_GET_PARENT` · lectura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ISSUES_GET_PARENT`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Misma condición que su pareja: el issue tiene que ser sub-issue. La diferencia es la forma de la respuesta, aquí sin envolver en `parent_issue`.

Devuelve el issue padre de un sub-issue, con el objeto del issue en la raíz.

> [!note] Respuesta verificada
> En el mismo issue hijo devuelve el issue padre directamente: `number: 1`, `title: "Issue padre"`, `state: "open"`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ISSUES_GET_PARENT
label: Ver el padre de un sub-issue (variante)
description: Devuelve el issue padre de un sub-issue, con el objeto del issue en la raíz.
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
