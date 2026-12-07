---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_CREATE_TAB"
toolkit: "googledocs"
nombre: "Create document tab"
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
  - "Create document tab"
---

# Create document tab

Tool `GOOGLEDOCS_CREATE_TAB` · escritura · Pestañas.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra un documento de prueba el 7 de diciembre de 2026. `tab_properties.title` da el nombre; el `tabId` vuelve en la respuesta o en `tabs[]` del documento. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> "commentUpdateState":"NO_UPDATES_REQUESTED","displayUrl":"https://docs.google.com/document/d/1YtLrJrvUzObc7W0A71VgiARiKyb6-yAUOtSwYb7uFJc/edit","docum

## Formulario

```composio
type: form
tool: GOOGLEDOCS_CREATE_TAB
label: "Create document tab"
description: "Creates a new tab in a Google Docs document."
submit: Ejecutar
result: notice
fields:
  - key: document_id
    label: "Document Id"
    type: text
    required: true
```

## Ejemplo

```composio
type: button
tool: GOOGLEDOCS_CREATE_TAB
label: "Ejecutar"
args:
  document_id: "<document_id>"
  tab_properties: {"title":"Pestaña nueva"}
```
