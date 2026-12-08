---
tags:
  - composio
  - notion-tool
slug: "NOTION_CREATE_COMMENT"
toolkit: "notion"
nombre: "Create comment"
familia: "Comentarios"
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
  - "Create comment"
---

# Create comment

Tool `NOTION_CREATE_COMMENT` · escritura · Comentarios.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Verificada contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026. Argumentos que el formulario no cubre por ser estructurados: `comment`.

> [!note] Respuesta verificada
> "created_by":{"id":"RECURSO_EJEMPLO_44","object":"user"},"created_time":"2026-12-07T18:14:00.000Z","discussion_id":"42f41ebe-623c-81

## Formulario

```composio
type: form
tool: NOTION_CREATE_COMMENT
label: "Create comment"
description: "Adds a comment to a Notion page (via `parent_page_id`) OR to an existing discussion thread (via `discussion_id`); cannot create new discussion threads on specific blocks (inline comments)."
submit: Ejecutar
result: notice
fields:
  - key: discussion_id
    label: "Discussion Id"
    placeholder: "yyyyyyyy-yyyy-yyyy-yyyy-yyyyyyyyyyyy"
  - key: parent_page_id
    label: "Parent Page Id"
    placeholder: "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
```
