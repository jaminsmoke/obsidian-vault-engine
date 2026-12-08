---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_GET_DRAFT"
toolkit: "gmail"
nombre: "Get Draft"
familia: "Borradores"
tipo: "lectura"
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
  - "Get Draft"
---

# Get Draft

Tool `GMAIL_GET_DRAFT` · lectura · Borradores.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: El adjunto no se descarga aquí; se pide con `GMAIL_GET_ATTACHMENT`.

> [!note] Respuesta verificada
> Con `draft_id: RECURSO_EJEMPLO_01` devuelve el borrador con un PDF adjunto (`vida_laboral (3).pdf`) y su `attachmentId`.

## Formulario

```composio
type: form
tool: GMAIL_GET_DRAFT
label: "Get Draft"
description: "Retrieves a single Gmail draft by its ID."
submit: Ejecutar
result: notice
fields:
  - key: draft_id
    label: "ID del borrador"
    required: true
```
