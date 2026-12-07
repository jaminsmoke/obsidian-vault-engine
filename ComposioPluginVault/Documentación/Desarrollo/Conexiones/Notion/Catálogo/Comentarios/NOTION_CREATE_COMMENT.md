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
estado: "parcial"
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
- **Limitaciones**: Sin verificar contra el workspace: la ficha está creada desde el esquema, falta ejecutarla. Argumentos que el formulario no cubre por ser estructurados: `comment`.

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
