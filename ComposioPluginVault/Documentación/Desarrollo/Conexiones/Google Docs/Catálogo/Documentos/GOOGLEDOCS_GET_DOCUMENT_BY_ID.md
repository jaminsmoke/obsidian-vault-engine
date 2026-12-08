---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_GET_DOCUMENT_BY_ID"
toolkit: "googledocs"
nombre: "Get document by id"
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
verificado: true
aliases:
  - "Get document by id"
---

# Get document by id

Tool `GOOGLEDOCS_GET_DOCUMENT_BY_ID` · lectura · Documentos.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra un documento de prueba el 7 de diciembre de 2026. Devolución directa de la API; los argumentos estructurados van en el formulario solo si son simples.

> [!note] Respuesta verificada
> "body":{"content":[{"endIndex":1,"sectionBreak":{"sectionStyle":{"columnSeparatorStyle":"NONE","contentDirection":"LEFT_TO_RIGHT","sectionType":"CONTI

## Formulario

```composio
type: form
tool: GOOGLEDOCS_GET_DOCUMENT_BY_ID
label: "Get document by id"
description: "Retrieves an existing Google Document by its ID; will error if the document is not found."
submit: Ejecutar
result: notice
fields:
  - key: id
    label: "Id"
    type: text
    required: true
  - key: includeTabsContent
    label: "Include Tabs Content"
    type: toggle
    default: "false"
```

## Ejemplo

```composio
type: button
tool: GOOGLEDOCS_GET_DOCUMENT_BY_ID
label: "Ejecutar"
args:
  id: "<document_id>"
```
