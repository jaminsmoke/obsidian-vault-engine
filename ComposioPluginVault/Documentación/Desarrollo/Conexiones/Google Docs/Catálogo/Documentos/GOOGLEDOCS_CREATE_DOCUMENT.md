---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_CREATE_DOCUMENT"
toolkit: "googledocs"
nombre: "Create a document"
familia: "Documentos"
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
  - "Create a document"
---

# Create a document

Tool `GOOGLEDOCS_CREATE_DOCUMENT` · escritura · Documentos.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra un documento de prueba el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> "display_url":"https://docs.google.com/document/d/1d9TJNo1NgolqHJ0T7MGBj-3OqufFGEFLtRRy0bCUfjo/edit","documentId":"1d9TJNo1NgolqHJ0T7MGBj-3OqufFGEFLtR

## Formulario

```composio
type: form
tool: GOOGLEDOCS_CREATE_DOCUMENT
label: "Create a document"
description: "Creates a new Google Docs document using the provided title as filename and inserts the initial text at the beginning if non-empty, returning the document's ID and metadata (excluding body content)."
submit: Ejecutar
result: notice
fields:
  - key: title
    label: "Title"
    type: text
    required: true
  - key: text
    label: "Text"
    type: textarea
```

## Ejemplo

```composio
type: button
tool: GOOGLEDOCS_CREATE_DOCUMENT
label: "Ejecutar"
args:
  title: "Documento nuevo"
  text: "Hola"
```
