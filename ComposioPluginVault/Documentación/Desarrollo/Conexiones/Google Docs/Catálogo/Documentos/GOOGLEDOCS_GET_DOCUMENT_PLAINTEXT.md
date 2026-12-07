---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_GET_DOCUMENT_PLAINTEXT"
toolkit: "googledocs"
nombre: "Get document plain text"
familia: "Documentos"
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
estado: "parcial"
aliases:
  - "Get document plain text"
---

# Get document plain text

Tool `GOOGLEDOCS_GET_DOCUMENT_PLAINTEXT` · lectura · Documentos.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra el documento conectado: la ficha sale del esquema, falta ejecutarla. Devolución directa de la API; los argumentos estructurados van en el formulario solo si son simples.

## Formulario

```composio
type: form
tool: GOOGLEDOCS_GET_DOCUMENT_PLAINTEXT
label: "Get document plain text"
description: "Retrieve a Google Doc by ID and return a best-effort plain-text rendering."
submit: Ejecutar
result: notice
fields:
  - key: document_id
    label: "Document Id"
    type: text
    required: true
  - key: include_tables
    label: "Include Tables"
    type: toggle
    default: "true"
  - key: include_footers
    label: "Include Footers"
    type: toggle
    default: "false"
  - key: include_headers
    label: "Include Headers"
    type: toggle
    default: "false"
  - key: include_footnotes
    label: "Include Footnotes"
    type: toggle
    default: "false"
  - key: table_row_delimiter
    label: "Table Row Delimiter"
    type: text
    default: "\n"
```
