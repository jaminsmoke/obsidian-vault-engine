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
estado: "completado"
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
- **Limitaciones**: Verificada contra un documento de prueba el 7 de diciembre de 2026. Devolución directa de la API; los argumentos estructurados van en el formulario solo si son simples.

> [!note] Respuesta verificada
> "display_url":"https://docs.google.com/document/d/1YtLrJrvUzObc7W0A71VgiARiKyb6-yAUOtSwYb7uFJc/edit","download_url":{"mimetype":"application/pdf","nam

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

## Ejemplo

```composio
type: button
tool: GOOGLEDOCS_EXPORT_DOCUMENT_AS_PDF
label: "Ejecutar"
args:
  file_id: "<document_id>"
```
