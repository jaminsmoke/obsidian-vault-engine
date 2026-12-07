---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_UPDATE_DOCUMENT_SECTION_MARKDOWN"
toolkit: "googledocs"
nombre: "Update document section markdown"
familia: "Texto"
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
  - "Update document section markdown"
---

# Update document section markdown

Tool `GOOGLEDOCS_UPDATE_DOCUMENT_SECTION_MARKDOWN` · escritura · Texto.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra un documento de prueba el 7 de diciembre de 2026. El rango es obligatorio y exclusivo: `start_index`/`end_index` en índices UTF-16 del documento. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> "commentUpdateState":"NO_UPDATES_REQUESTED","display_url":"https://docs.google.com/document/d/1YtLrJrvUzObc7W0A71VgiARiKyb6-yAUOtSwYb7uFJc/edit","docu

## Formulario

```composio
type: form
tool: GOOGLEDOCS_UPDATE_DOCUMENT_SECTION_MARKDOWN
label: "Update document section markdown"
description: "Insert or replace a section of a Google Docs document with rendered Markdown, using start and optional end indices, or append when no start index is provided."
submit: Ejecutar
result: notice
fields:
  - key: document_id
    label: "Document Id"
    type: text
    required: true
  - key: markdown_text
    label: "Markdown Text"
    type: textarea
    required: true
  - key: tab_id
    label: "Tab Id"
    type: text
  - key: end_index
    label: "End Index"
    type: number
  - key: start_index
    label: "Start Index"
    type: number
```

## Ejemplo

```composio
type: button
tool: GOOGLEDOCS_UPDATE_DOCUMENT_SECTION_MARKDOWN
label: "Ejecutar"
args:
  document_id: "<document_id>"
  start_index: 1
  end_index: 10
  markdown_text: "## Sección\n\nTexto"
```
