---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_EXPORT_DOCUMENT_AS_PDF"
toolkit: "googledocs"
nombre: "Export google doc as pdf"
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
  - "Export google doc as pdf"
---

# Export google doc as pdf

Tool `GOOGLEDOCS_EXPORT_DOCUMENT_AS_PDF` · lectura · Documentos.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra el documento conectado: la ficha sale del esquema, falta ejecutarla. Devolución directa de la API; los argumentos estructurados van en el formulario solo si son simples.

## Formulario

```composio
type: form
tool: GOOGLEDOCS_EXPORT_DOCUMENT_AS_PDF
label: "Export google doc as pdf"
description: "Tool to export a Google Docs file as PDF using the Google Drive API."
submit: Ejecutar
result: notice
fields:
  - key: file_id
    label: "File Id"
    type: text
    required: true
  - key: filename
    label: "Filename"
    type: text
```
