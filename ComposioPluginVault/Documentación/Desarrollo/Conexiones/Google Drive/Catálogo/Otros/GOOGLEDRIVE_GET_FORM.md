---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_GET_FORM"
toolkit: "googledrive"
nombre: "Get google form"
familia: "Otros"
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
estado: "parcial"
aliases:
  - "Get google form"
---

# Get google form

Tool `GOOGLEDRIVE_GET_FORM` · lectura · Otros.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_GET_FORM
label: "Get google form"
description: "Retrieve a Google Form's definition, questions, settings, and publishing state by ID."
submit: Ejecutar
result: notice
fields:
  - key: form_id
    label: "Form Id"
    type: text
    required: true
```
