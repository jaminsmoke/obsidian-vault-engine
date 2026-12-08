---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_CREATE_DOCUMENT_MARKDOWN"
toolkit: "googledocs"
nombre: "Create document markdown"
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
verificado: true
aliases:
  - "Create document markdown"
---

# Create document markdown

Tool `GOOGLEDOCS_CREATE_DOCUMENT_MARKDOWN` · escritura · Documentos.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra un documento de prueba el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> "default_tab_id":"t.0","display_url":"https://docs.google.com/document/d/RECURSO_EJEMPLO_18/edit","documentId":"RECURSO_EJEMPLO_19

## Formulario

```composio
type: form
tool: GOOGLEDOCS_CREATE_DOCUMENT_MARKDOWN
label: "Create document markdown"
description: "Creates a new Google Docs document, optionally initializing it with a title and content provided as Markdown text."
submit: Ejecutar
result: notice
fields:
  - key: title
    label: "Title"
    type: text
    required: true
  - key: markdown_text
    label: "Markdown Text"
    type: textarea
```

## Ejemplo

```composio
type: button
tool: GOOGLEDOCS_CREATE_DOCUMENT_MARKDOWN
label: "Ejecutar"
args:
  title: "Documento nuevo"
  markdown_text: "# Título\n\nTexto"
```
