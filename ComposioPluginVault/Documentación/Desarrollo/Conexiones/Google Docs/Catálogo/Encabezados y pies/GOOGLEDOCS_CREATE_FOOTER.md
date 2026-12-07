---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_CREATE_FOOTER"
toolkit: "googledocs"
nombre: "Create footer"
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
  - "Create footer"
---

# Create footer

Tool `GOOGLEDOCS_CREATE_FOOTER` · escritura · Encabezados y pies.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra un documento de prueba el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> "display_url":"https://docs.google.com/document/d/1YtLrJrvUzObc7W0A71VgiARiKyb6-yAUOtSwYb7uFJc/edit","footer_id":"kix.z50tlu5zp90r"

## Formulario

```composio
type: form
tool: GOOGLEDOCS_CREATE_FOOTER
label: "Create footer"
description: "Creates a footer in a Google document for the specified type and optional section."
submit: Ejecutar
result: notice
fields:
  - key: type
    label: "Type"
    type: select
    options:
      - DEFAULT
    required: true
  - key: document_id
    label: "Document Id"
    type: text
    required: true
```

## Ejemplo

```composio
type: button
tool: GOOGLEDOCS_CREATE_FOOTER
label: "Ejecutar"
args:
  document_id: "<document_id>"
  type: "DEFAULT"
```
