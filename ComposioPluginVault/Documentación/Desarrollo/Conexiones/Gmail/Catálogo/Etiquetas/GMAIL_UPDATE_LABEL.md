---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_UPDATE_LABEL"
toolkit: "gmail"
nombre: "Update Label"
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
  - "Update Label"
---

# Update Label

Tool `GMAIL_UPDATE_LABEL` · escritura · Etiquetas.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: No cambia el id de la etiqueta.

> [!note] Respuesta verificada
> Renombra `Label_11` a `_Composio 0.4.79 c upd` y devuelve el id con el nombre nuevo.

## Formulario

```composio
type: form
tool: GMAIL_UPDATE_LABEL
label: "Update Label"
description: "Updates an existing Gmail label's name, visibility settings, or color to help organize the mailbox."
submit: Ejecutar
result: notice
fields:
  - key: id
    label: "ID"
    required: true
```
