---
tags:
  - composio
  - notion-tool
slug: "NOTION_RETRIEVE_VIEW"
toolkit: "notion"
nombre: "Retrieve Notion view"
familia: "Vistas"
tipo: "lectura"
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
  - "Retrieve Notion view"
---

# Retrieve Notion view

Tool `NOTION_RETRIEVE_VIEW` · lectura · Vistas.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra el workspace: la ficha está creada desde el esquema, falta ejecutarla.

## Formulario

```composio
type: form
tool: NOTION_RETRIEVE_VIEW
label: "Retrieve Notion view"
description: "Retrieve a Notion view and its configuration."
submit: Ejecutar
result: notice
fields:
  - key: view_id
    label: "View Id"
    required: true
```
