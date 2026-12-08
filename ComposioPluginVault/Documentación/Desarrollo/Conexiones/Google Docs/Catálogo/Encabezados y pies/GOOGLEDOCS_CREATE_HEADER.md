---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_CREATE_HEADER"
toolkit: "googledocs"
nombre: "Create header"
familia: "Encabezados y pies"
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
verificado: true
aliases:
  - "Create header"
---

# Create header

Tool `GOOGLEDOCS_CREATE_HEADER` · escritura · Encabezados y pies.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra un documento de prueba el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> "commentUpdateState":"NO_UPDATES_REQUESTED","composio_execution_message":null,"display_url":"https://docs.google.com/document/d/RECURSO_EJEMPLO_23

## Formulario

```composio
type: form
tool: GOOGLEDOCS_CREATE_HEADER
label: "Create header"
description: "Creates a header in a Google Document, optionally for a specified section, and can add text."
submit: Ejecutar
result: notice
fields:
  - key: documentId
    label: "Document Id"
    type: text
    required: true
  - key: text
    label: "Text"
    type: textarea
  - key: type
    label: "Type"
    type: select
    options:
      - HEADER_FOOTER_TYPE_UNSPECIFIED
      - DEFAULT
    default: "DEFAULT"
```

## Ejemplo

```composio
type: button
tool: GOOGLEDOCS_CREATE_HEADER
label: "Ejecutar"
args:
  documentId: "<document_id>"
  type: "DEFAULT"
```
