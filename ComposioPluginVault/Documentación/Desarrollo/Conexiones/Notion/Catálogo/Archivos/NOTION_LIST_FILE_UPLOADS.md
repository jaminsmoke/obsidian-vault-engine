---
tags:
  - composio
  - notion-tool
slug: "NOTION_LIST_FILE_UPLOADS"
toolkit: "notion"
nombre: "List Notion file uploads"
familia: "Archivos"
tipo: "lectura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - actions
  - button
  - list
  - table
bloque_incompatible:
  - chart
  - timeline
estado: "completado"
verificado: true
aliases:
  - "List Notion file uploads"
---

# List Notion file uploads

Tool `NOTION_LIST_FILE_UPLOADS` · lectura · Archivos.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026.

> [!note] Respuesta verificada
> "file_upload":{},"has_more":false,"object":"list","results":[{"archived":false,"conte...

## Formulario

```composio
type: form
tool: NOTION_LIST_FILE_UPLOADS
label: "List Notion file uploads"
description: "Tool to retrieve file uploads for the current bot integration, sorted by most recent first. Use when you need to list all file uploads or paginate through file upload history."
submit: Ejecutar
result: notice
fields:
  - key: page_size
    label: "Page Size"
    type: number
  - key: start_cursor
    label: "Start Cursor"
    placeholder: "2ca8d5ed-53a6-81f7-b5a0-00b20e08ccf3"
```
