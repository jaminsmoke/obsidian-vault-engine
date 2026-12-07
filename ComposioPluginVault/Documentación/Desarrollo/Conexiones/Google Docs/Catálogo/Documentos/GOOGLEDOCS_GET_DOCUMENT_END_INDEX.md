---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_GET_DOCUMENT_END_INDEX"
toolkit: "googledocs"
nombre: "Get document end index"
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
  - "Get document end index"
---

# Get document end index

Tool `GOOGLEDOCS_GET_DOCUMENT_END_INDEX` · lectura · Documentos.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra un documento de prueba el 7 de diciembre de 2026. Devolución directa de la API; los argumentos estructurados van en el formulario solo si son simples.

> [!note] Respuesta verificada
> "display_url":"https://docs.google.com/document/d/1YtLrJrvUzObc7W0A71VgiARiKyb6-yAUOtSwYb7uFJc/edit","document_id":"1YtLrJrvUzObc7W0A71VgiARiKyb6-yAUO

## Formulario

```composio
type: form
tool: GOOGLEDOCS_GET_DOCUMENT_END_INDEX
label: "Get document end index"
description: "Retrieves the end index and paragraph structure of a Google Document or specific segment."
submit: Ejecutar
result: notice
fields:
  - key: document_id
    label: "Document Id"
    type: text
    required: true
  - key: tab_id
    label: "Tab Id"
    type: text
  - key: segment_id
    label: "Segment Id"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLEDOCS_GET_DOCUMENT_END_INDEX
label: "Ejecutar"
args:
  document_id: "<document_id>"
```
