---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_CREATE_NAMED_RANGE"
toolkit: "googledocs"
nombre: "Create named range"
familia: "Rangos"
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
  - "Create named range"
---

# Create named range

Tool `GOOGLEDOCS_CREATE_NAMED_RANGE` · escritura · Rangos.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra un documento de prueba el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> "display_url":"https://docs.google.com/document/d/1YtLrJrvUzObc7W0A71VgiARiKyb6-yAUOtSwYb7uFJc/edit","namedRangeId":"kix.v9d99hfbnnpl"

## Formulario

```composio
type: form
tool: GOOGLEDOCS_CREATE_NAMED_RANGE
label: "Create named range"
description: "Tool to create a new named range in a Google Document."
submit: Ejecutar
result: notice
fields:
  - key: name
    label: "Name"
    type: text
    required: true
  - key: documentId
    label: "Document Id"
    type: text
    required: true
  - key: rangeEndIndex
    label: "Range End Index"
    type: number
    required: true
  - key: rangeStartIndex
    label: "Range Start Index"
    type: number
    required: true
  - key: tabId
    label: "Tab Id"
    type: text
  - key: rangeSegmentId
    label: "Range Segment Id"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLEDOCS_CREATE_NAMED_RANGE
label: "Ejecutar"
args:
  documentId: "<document_id>"
  name: "rango_prueba"
  rangeStartIndex: 1
  rangeEndIndex: 5
```
