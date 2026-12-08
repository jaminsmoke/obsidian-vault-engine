---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_DELETE_LABEL"
toolkit: "gmail"
nombre: "Delete label from account (permanent)"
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
  - "Delete label from account (permanent)"
---

# Delete label from account (permanent)

Tool `GMAIL_DELETE_LABEL` · escritura · Etiquetas.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Irreversible; los mensajes conservan el resto de etiquetas.

> [!note] Respuesta verificada
> Borra la etiqueta de prueba y devuelve `{ "success": true }`.

## Formulario

```composio
type: form
tool: GMAIL_DELETE_LABEL
label: "Delete label from account (permanent)"
description: "Permanently DELETES a user-created Gmail label from the account (not from a message)."
submit: Ejecutar
result: notice
fields:
  - key: label_id
    label: "ID de la etiqueta"
    required: true
```
