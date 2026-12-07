---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_INSERT_PAGE_BREAK"
toolkit: "googledocs"
nombre: "Insert page break"
familia: "Estilo"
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
  - "Insert page break"
---

# Insert page break

Tool `GOOGLEDOCS_INSERT_PAGE_BREAK` · escritura · Estilo.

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
tool: GOOGLEDOCS_INSERT_PAGE_BREAK
label: "Insert page break"
description: "Tool to insert a page break into a Google Document."
submit: Ejecutar
result: notice
fields:
  - key: documentId
    label: "Document Id"
    type: text
    required: true
  - key: insertPageBreak
    label: "Insert Page Break"
    type: text
    required: true
```

## Ejemplo

```composio
type: button
tool: GOOGLEDOCS_INSERT_PAGE_BREAK
label: "Ejecutar"
args:
  documentId: "<document_id>"
  insertPageBreak: {"location":{"index":1}}
```
