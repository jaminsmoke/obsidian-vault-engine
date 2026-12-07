---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_CREATE_PARAGRAPH_BULLETS"
toolkit: "googledocs"
nombre: "Create paragraph bullets"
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
  - "Create paragraph bullets"
---

# Create paragraph bullets

Tool `GOOGLEDOCS_CREATE_PARAGRAPH_BULLETS` · escritura · Estilo.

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
tool: GOOGLEDOCS_CREATE_PARAGRAPH_BULLETS
label: "Create paragraph bullets"
description: "Tool to add bullets to paragraphs within a specified range in a Google Document."
submit: Ejecutar
result: notice
fields:
  - key: document_id
    label: "Document Id"
    type: text
    required: true
  - key: tabId
    label: "Tab Id"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLEDOCS_CREATE_PARAGRAPH_BULLETS
label: "Ejecutar"
args:
  document_id: "<document_id>"
  createParagraphBullets: {"range":{"startIndex":1,"endIndex":3},"bulletPreset":"BULLET_DISC_CIRCLE_SQUARE"}
```
