---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_PATCH_LABEL"
toolkit: "gmail"
nombre: "Patch Label"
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
  - "Patch Label"
---

# Patch Label

Tool `GMAIL_PATCH_LABEL` · escritura · Etiquetas.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Necesita `userId` además de `id`.

> [!note] Respuesta verificada
> Cambia solo el nombre de `Label_11` y deja el resto igual.

## Formulario

```composio
type: form
tool: GMAIL_PATCH_LABEL
label: "Patch Label"
description: "Patches the specified user-created label."
submit: Ejecutar
result: notice
fields:
  - key: userId
    label: "Usuario"
    default: "me"
    required: true
  - key: id
    label: "ID"
    required: true
```
