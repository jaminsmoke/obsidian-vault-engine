---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_REPLACE_IMAGE"
toolkit: "googledocs"
nombre: "Replace image in document"
familia: "Imágenes"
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
  - "Replace image in document"
---

# Replace image in document

Tool `GOOGLEDOCS_REPLACE_IMAGE` · escritura · Imágenes.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra un documento de prueba el 7 de diciembre de 2026. `imageObjectId` sale de `inlineObjects` tras insertar la imagen; `imageReplaceMethod` admite `CENTER_CROP`. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> "display_url":"https://docs.google.com/document/d/1YtLrJrvUzObc7W0A71VgiARiKyb6-yAUOtSwYb7uFJc/edit","document_id":"1YtLrJrvUzObc7W0A71VgiARiKyb6-yAUO

## Formulario

```composio
type: form
tool: GOOGLEDOCS_REPLACE_IMAGE
label: "Replace image in document"
description: "Tool to replace a specific image in a document with a new image from a URI."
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
tool: GOOGLEDOCS_REPLACE_IMAGE
label: "Ejecutar"
args:
  document_id: "<document_id>"
  replace_image: {"imageObjectId":"<image_object_id>","uri":"https://placehold.co/200x100.png","imageReplaceMethod":"CENTER_CROP"}
```
