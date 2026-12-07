---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_REPLACE_ALL_TEXT"
toolkit: "googledocs"
nombre: "Replace all text in document"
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
  - "Replace all text in document"
---

# Replace all text in document

Tool `GOOGLEDOCS_REPLACE_ALL_TEXT` · escritura · Texto.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra un documento de prueba el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> "display_url":"https://docs.google.com/document/d/1YtLrJrvUzObc7W0A71VgiARiKyb6-yAUOtSwYb7uFJc/edit","document_id":"1YtLrJrvUzObc7W0A71VgiARiKyb6-yAUO

## Formulario

```composio
type: form
tool: GOOGLEDOCS_REPLACE_ALL_TEXT
label: "Replace all text in document"
description: "Replaces occurrences of text in a Google Document, either across the document or in selected tabs."
submit: Ejecutar
result: notice
fields:
  - key: find_text
    label: "Find Text"
    type: textarea
    required: true
  - key: document_id
    label: "Document Id"
    type: text
    required: true
  - key: replace_text
    label: "Replace Text"
    type: textarea
    required: true
  - key: match_case
    label: "Match Case"
    type: toggle
    default: "false"
  - key: search_by_regex
    label: "Search By Regex"
    type: toggle
    default: "false"
```

## Ejemplo

```composio
type: button
tool: GOOGLEDOCS_REPLACE_ALL_TEXT
label: "Ejecutar"
args:
  document_id: "<document_id>"
  find_text: "Hola"
  replace_text: "Adiós"
```
