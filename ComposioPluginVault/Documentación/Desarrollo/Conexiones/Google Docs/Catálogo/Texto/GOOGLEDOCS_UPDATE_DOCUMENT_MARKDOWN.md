---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_UPDATE_DOCUMENT_MARKDOWN"
toolkit: "googledocs"
nombre: "Update document markdown"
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
  - "Update document markdown"
---

# Update document markdown

Tool `GOOGLEDOCS_UPDATE_DOCUMENT_MARKDOWN` · escritura · Texto.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra un documento de prueba el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> "commentUpdateState":"NO_UPDATES_REQUESTED","display_url":"https://docs.google.com/document/d/1YtLrJrvUzObc7W0A71VgiARiKyb6-yAUOtSwYb7uFJc/edit","docu

## Formulario

```composio
type: form
tool: GOOGLEDOCS_UPDATE_DOCUMENT_MARKDOWN
label: "Update document markdown"
description: "Replaces the body content of a Google Docs tab with rendered Markdown; requires edit permissions."
submit: Ejecutar
result: notice
fields:
  - key: id
    label: "Id"
    type: text
    required: true
  - key: markdown
    label: "Markdown"
    type: textarea
    required: true
  - key: tab_id
    label: "Tab Id"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLEDOCS_UPDATE_DOCUMENT_MARKDOWN
label: "Ejecutar"
args:
  id: "<document_id>"
  markdown: "# Título\n\nTexto"
```
