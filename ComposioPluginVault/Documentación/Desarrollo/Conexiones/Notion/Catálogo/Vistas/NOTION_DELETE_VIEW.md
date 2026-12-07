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
estado: "completado"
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
- **Limitaciones**: Verificada contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026.

> [!note] Respuesta verificada
> "id":"42f41ebe-623c-81c7-8b85-000cf4fab0d2","object":"view","parent":{"database_id":"42f41ebe-623c-81e9-9f41-e8220f2ddd52","type":"database_id"},"type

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
