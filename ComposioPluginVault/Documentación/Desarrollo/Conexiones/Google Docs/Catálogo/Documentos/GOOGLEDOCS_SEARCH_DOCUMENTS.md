---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_SEARCH_DOCUMENTS"
toolkit: "googledocs"
nombre: "Search documents"
familia: "Documentos"
tipo: "lectura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - actions
  - button
  - list
  - table
bloque_incompatible:
  - chart
  - timeline
estado: "completado"
verificado: true
aliases:
  - "Search documents"
---

# Search documents

Tool `GOOGLEDOCS_SEARCH_DOCUMENTS` · lectura · Documentos.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra un documento de prueba el 7 de diciembre de 2026. Devolución directa de la API; los argumentos estructurados van en el formulario solo si son simples.

> [!note] Respuesta verificada
> "composio_execution_message":"Showing minimal response with only essential fields (id, name, modifiedTime, webViewLink). Use response_detail='full' fo

## Formulario

```composio
type: form
tool: GOOGLEDOCS_SEARCH_DOCUMENTS
label: "Search documents"
description: "Search for Google Documents using various filters including name, content, date ranges, and more."
submit: Ejecutar
result: notice
fields:
  - key: query
    label: "Query"
    type: text
  - key: order_by
    label: "Order By"
    type: text
    default: "modifiedTime desc"
  - key: page_token
    label: "Page Token"
    type: text
  - key: max_results
    label: "Max Results"
    type: number
    default: "10"
  - key: starred_only
    label: "Starred Only"
    type: toggle
    default: "false"
  - key: created_after
    label: "Created After"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLEDOCS_SEARCH_DOCUMENTS
label: "Ejecutar"
args:
  query: "Prueba"
```
