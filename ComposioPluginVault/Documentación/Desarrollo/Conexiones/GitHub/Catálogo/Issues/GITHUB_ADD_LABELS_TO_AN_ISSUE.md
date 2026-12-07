---
tags:
  - composio
  - github-tool
slug: "GITHUB_ADD_LABELS_TO_AN_ISSUE"
nombre: "Add labels to an issue"
familia: "Issues"
tipo: "escritura"
bloque_recomendado:
  - actions
bloque_compatible:
  - value
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Añadir etiquetas a una issue"
---

# Añadir etiquetas a una issue

Tool `GITHUB_ADD_LABELS_TO_AN_ISSUE` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ADD_LABELS_TO_AN_ISSUE`
- **Familia**: Issues
- **Bloques compatibles**: `actions`, `button`, `form`
- **Recomendado**: `actions` porque el argumento principal es una lista; `form` cuando quieres elegir el issue
- **Confirmación**: los botones y el formulario piden confirmación y exigen **Permitir acciones de escritura**
- **Limitaciones**: No se ejecutó durante la documentación. Los valores de la lista se cambian en el bloque.

```composio
type: actions
label: Añadir etiquetas a una issue
description: Añade una o varias etiquetas a una issue.
buttons:
- label: Ejecutar
  tool: GITHUB_ADD_LABELS_TO_AN_ISSUE
  result: notice
  confirm: true
  args:
    owner: jaminsmoke
    repo: obsidian-composio-tools
    issue_number: 1
    labels:
      - bug
```

## Con formulario

El número de issue se escribe en el formulario; la lista de etiquetas va en `args`, porque un campo de formulario envía texto y no un array.

```composio
type: form
tool: GITHUB_ADD_LABELS_TO_AN_ISSUE
label: Añadir etiquetas
description: Elige el issue; las etiquetas van en args.
submit: Ejecutar
result: notice
fields:
  - key: issue_number
    label: Número de issue
    type: number
    default: 1
    required: true
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  labels:
    - bug
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos. No se ejecutó durante la documentación.
