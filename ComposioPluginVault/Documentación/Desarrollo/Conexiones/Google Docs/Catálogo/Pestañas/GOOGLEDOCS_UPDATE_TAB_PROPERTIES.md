---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_UPDATE_TAB_PROPERTIES"
toolkit: "googledocs"
nombre: "Update tab properties"
familia: "Pestañas"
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
  - "Update tab properties"
---

# Update tab properties

Tool `GOOGLEDOCS_UPDATE_TAB_PROPERTIES` · escritura · Pestañas.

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
tool: GOOGLEDOCS_UPDATE_TAB_PROPERTIES
label: "Update tab properties"
description: "Updates properties of a document tab such as title, parent tab, index, and icon emoji."
submit: Ejecutar
result: notice
fields:
  - key: tab_id
    label: "Tab Id"
    type: text
    required: true
  - key: document_id
    label: "Document Id"
    type: text
    required: true
  - key: fields
    label: "Fields"
    type: text
    default: "*"
```

## Ejemplo

```composio
type: button
tool: GOOGLEDOCS_UPDATE_TAB_PROPERTIES
label: "Ejecutar"
args:
  document_id: "<document_id>"
  tab_id: "<tab_id>"
  tab_properties: {"title":"Pestaña renombrada"}
```
