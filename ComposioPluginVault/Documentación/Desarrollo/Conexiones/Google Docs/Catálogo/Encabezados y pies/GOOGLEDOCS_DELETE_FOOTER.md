---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_DELETE_FOOTER"
toolkit: "googledocs"
nombre: "Delete footer"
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
aliases:
  - "Delete footer"
---

# Delete footer

Tool `GOOGLEDOCS_DELETE_FOOTER` · escritura · Encabezados y pies.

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
tool: GOOGLEDOCS_DELETE_FOOTER
label: "Delete footer"
description: "Tool to delete a footer from a Google Document."
submit: Ejecutar
result: notice
fields:
  - key: footer_id
    label: "Footer Id"
    type: text
    required: true
  - key: document_id
    label: "Document Id"
    type: text
    required: true
  - key: tab_id
    label: "Tab Id"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLEDOCS_DELETE_FOOTER
label: "Ejecutar"
args:
  document_id: "<document_id>"
  footer_id: "<footer_id>"
```
