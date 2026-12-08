---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_CREATE_LABEL"
toolkit: "gmail"
nombre: "Create label"
familia: "Etiquetas"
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
  - "Create label"
---

# Create label

Tool `GMAIL_CREATE_LABEL` · escritura · Etiquetas.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: El nombre debe ser único en la cuenta.

> [!note] Respuesta verificada
> Crea `_Composio 0.4.79` y devuelve `{ id: "Label_9", name, labelListVisibility: "labelShow" }`.

## Formulario

```composio
type: form
tool: GMAIL_CREATE_LABEL
label: "Create label"
description: "Creates a Gmail label and returns its label ID."
submit: Ejecutar
result: notice
fields:
  - key: label_name
    label: "Nombre de la etiqueta"
    required: true
```
