---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_REMOVE_LABEL"
toolkit: "gmail"
nombre: "Remove label (Deprecated)"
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
  - "Remove label (Deprecated)"
---

# Remove label (Deprecated)

Tool `GMAIL_REMOVE_LABEL` · escritura · Etiquetas.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Borra la etiqueta entera, no la quita de un mensaje; para eso usa `ADD_LABEL_TO_EMAIL` con `remove_label_ids`.

> [!note] Respuesta verificada
> Borra `Label_10` y devuelve `{ "success": true }`.

## Formulario

```composio
type: form
tool: GMAIL_REMOVE_LABEL
label: "Remove label (Deprecated)"
description: "Permanently deletes an existing user-created Gmail label by ID and removes it from messages and threads where it is applied."
submit: Ejecutar
result: notice
fields:
  - key: label_id
    label: "ID de la etiqueta"
    required: true
```
