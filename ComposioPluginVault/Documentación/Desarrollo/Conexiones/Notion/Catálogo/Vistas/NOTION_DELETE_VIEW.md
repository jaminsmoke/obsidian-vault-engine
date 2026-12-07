---
tags:
  - composio
  - notion-tool
slug: "NOTION_DELETE_VIEW"
toolkit: "notion"
nombre: "Delete Notion view"
familia: "Vistas"
tipo: "escritura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - actions
  - button
bloque_incompatible:
  - chart
  - timeline
estado: "parcial"
aliases:
  - "Delete Notion view"
---

# Delete Notion view

Tool `NOTION_DELETE_VIEW` · escritura · Vistas.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Sin verificar contra el workspace: la ficha está creada desde el esquema, falta ejecutarla.

## Formulario

```composio
type: form
tool: NOTION_DELETE_VIEW
label: "Delete Notion view"
description: "Delete a Notion view."
submit: Ejecutar
result: notice
fields:
  - key: view_id
    label: "View Id"
    required: true
```
