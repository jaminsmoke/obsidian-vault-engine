---
tags:
  - composio
  - notion-tool
slug: "NOTION_APPEND_MEDIA_BLOCKS"
toolkit: "notion"
nombre: "Append media blocks (image, video, audio, files)"
familia: "Bloques"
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
  - "Append media blocks (image, video, audio, files)"
---

# Append media blocks (image, video, audio, files)

Tool `NOTION_APPEND_MEDIA_BLOCKS` · escritura · Bloques.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Sin verificar contra el workspace: la ficha está creada desde el esquema, falta ejecutarla. Argumentos que el formulario no cubre por ser estructurados: `children`.

## Formulario

```composio
type: form
tool: NOTION_APPEND_MEDIA_BLOCKS
label: "Append media blocks (image, video, audio, files)"
description: "Append media blocks (image, video, audio, file, pdf, embed, bookmark) to a Notion page. Use for: - Images and screenshots (image) - YouTube/Vimeo videos or direct video URLs (video) - Audio files and podcasts (audio) ..."
submit: Ejecutar
result: notice
fields:
  - key: block_id
    label: "Block Id"
    required: true
    placeholder: "b55c9c91-384d-452b-81db-d1ef79372b75"
  - key: after
    label: "After"
```
