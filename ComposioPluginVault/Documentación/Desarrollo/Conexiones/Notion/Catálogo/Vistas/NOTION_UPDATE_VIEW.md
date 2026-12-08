---
tags:
  - composio
  - notion-tool
slug: "NOTION_UPDATE_VIEW"
toolkit: "notion"
nombre: "Update Notion view"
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
verificado: true
aliases:
  - "Update Notion view"
---

# Update Notion view

Tool `NOTION_UPDATE_VIEW` · escritura · Vistas.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Verificada contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026.

> [!note] Respuesta verificada
> "configuration":{"type":"table"},"created_by":null,"created_time":"2026-12-07T18:16:20.727+00:00","data_source_id":"RECURSO_EJEMPLO_55

## Formulario

```composio
type: form
tool: NOTION_UPDATE_VIEW
label: "Update Notion view"
description: "Update a Notion view."
submit: Ejecutar
result: notice
fields:
  - key: view_id
    label: "View Id"
    required: true
  - key: name
    label: "Name"
```
