---
tags:
  - composio
  - notion-tool
slug: "NOTION_RETRIEVE_COMMENT"
toolkit: "notion"
nombre: "Retrieve Comment"
familia: "Comentarios"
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
estado: "completado"
aliases:
  - "Retrieve Comment"
---

# Retrieve Comment

Tool `NOTION_RETRIEVE_COMMENT` · lectura · Comentarios.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026.

> [!note] Respuesta verificada
> "created_by":{"id":"42d41ebe-623c-8120-a8a6-00277e4af604","object":"user"},"created_time":"2026-12-07T18:14:00.000Z","discussion_id":"42f41ebe-623c-81

## Formulario

```composio
type: form
tool: NOTION_RETRIEVE_COMMENT
label: "Retrieve Comment"
description: "Tool to retrieve a specific comment by its ID. Use when you have a comment ID and need to fetch its details."
submit: Ejecutar
result: notice
fields:
  - key: comment_id
    label: "Comment Id"
    required: true
    placeholder: "123e4567-e89b-12d3-a456-426614174000"
```
