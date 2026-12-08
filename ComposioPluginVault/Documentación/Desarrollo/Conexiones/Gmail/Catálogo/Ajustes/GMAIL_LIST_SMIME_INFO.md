---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_LIST_SMIME_INFO"
toolkit: "gmail"
nombre: "List S/MIME configs"
familia: "Ajustes"
tipo: "lectura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - actions
  - button
  - list
  - table
bloque_incompatible:
  - chart
  - timeline
estado: "completado"
verificado: true
aliases:
  - "List S/MIME configs"
---

# List S/MIME configs

Tool `GMAIL_LIST_SMIME_INFO` · lectura · Ajustes.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Requiere una identidad Send As; vacío si la cuenta no usa S/MIME.

> [!note] Respuesta verificada
> Devuelve `{ "smimeInfo": [], "smime_enabled": false }`.

## Formulario

```composio
type: form
tool: GMAIL_LIST_SMIME_INFO
label: "List S/MIME configs"
description: "Lists S/MIME certificate configurations for a specified Gmail send-as alias."
submit: Ejecutar
result: notice
fields:
  - key: send_as_email
    label: "Alias de envío"
    required: true
```
