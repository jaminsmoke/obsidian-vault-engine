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
- **Bloques compatibles**: `actions`, `button`
- **Recomendado**: `actions` porque el argumento principal es una lista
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

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos. No se ejecutó durante la documentación.
